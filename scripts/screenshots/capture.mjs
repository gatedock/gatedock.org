#!/usr/bin/env node
/**
 * Seed a local GateDock instance and capture the homepage gallery shots.
 *
 *   cd scripts/screenshots
 *   npm install
 *   npx playwright install chromium
 *   npm run capture
 *
 * Environment:
 *   GATEDOCK_URL     default http://localhost:8080
 *   CALC_URL         default https://gatedock.org/demo/calc/
 *   MOCK_HOST        default host.docker.internal
 *   OUT_DIR          default ../../assets/screenshots
 *
 * MOCK_HOST must be reachable from the GateDock process.
 * Use localhost when GateDock itself runs on the host.
 */

import { chromium } from "playwright";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE = (process.env.GATEDOCK_URL || "http://localhost:8080").replace(/\/$/, "");
const CALC_URL = process.env.CALC_URL || "https://gatedock.org/demo/calc/";
const MOCK_HOST = process.env.MOCK_HOST || "host.docker.internal";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const OUT_DIR = process.env.OUT_DIR || path.join(ROOT, "assets/screenshots");
const PASSWORD = "demo-pass-2027";
const VIEWPORT = { width: 1440, height: 900 };

const MOCK_APPS = [
  ["network", 9101],
  ["ipam", 9102],
  ["k8s", 9103],
  ["telephony", 9104],
  ["dns", 9105],
  ["lb", 9106],
];

class Client {
  constructor() {
    this.cookie = "";
  }

  async request(method, urlPath, body, ok = [200, 201]) {
    const headers = {};
    if (this.cookie) headers.Cookie = this.cookie;
    let payload;
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      payload = JSON.stringify(body);
    }
    const res = await fetch(BASE + urlPath, {
      method,
      headers,
      body: payload,
      redirect: "manual",
    });
    const setCookie = res.headers.getSetCookie?.() || [];
    if (setCookie.length) {
      this.cookie = setCookie.map((part) => part.split(";")[0]).join("; ");
    }
    const text = await res.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
    }
    if (!ok.includes(res.status)) {
      throw new Error(`${method} ${urlPath} -> ${res.status}: ${text.slice(0, 300)}`);
    }
    return { status: res.status, data };
  }

  login(username, password) {
    return this.request("POST", "/api/auth/login", { username, password });
  }
}

function list(value) {
  return Array.isArray(value) ? value : [];
}

async function waitFor(url, tries = 40) {
  for (let i = 0; i < tries; i += 1) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error(`timed out waiting for ${url}`);
}

async function startMockApps() {
  const alreadyUp = await Promise.all(
    MOCK_APPS.map(async ([, port]) => {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/.well-known/gatedock/metadata.json`);
        return res.ok;
      } catch {
        return false;
      }
    }),
  );
  if (alreadyUp.every(Boolean)) return null;

  const child = spawn("python3", [path.join(HERE, "mock-apps/serve.py")], {
    stdio: "inherit",
  });
  await Promise.all(
    MOCK_APPS.map(([, port]) =>
      waitFor(`http://127.0.0.1:${port}/.well-known/gatedock/metadata.json`),
    ),
  );
  return child;
}

async function seed() {
  const admin = new Client();
  await admin.login("admin", "admin");

  const usersSpec = [
    ["alice", "Alice Nguyen", "alice@examplecorp.com"],
    ["bob.chen", "Bob Chen", "bob.chen@examplecorp.com"],
    ["priya.n", "Priya Nair", "priya.n@examplecorp.com"],
    ["marcus.w", "Marcus Webb", "marcus.w@examplecorp.com"],
    ["sofia.r", "Sofia Reyes", "sofia.r@examplecorp.com"],
    ["james.ok", "James Okonkwo", "james.ok@examplecorp.com"],
    ["lena.p", "Lena Park", "lena.p@examplecorp.com"],
    ["diego.m", "Diego Morales", "diego.m@examplecorp.com"],
  ];
  const users = {};
  const existingUsers = Object.fromEntries(
    list((await admin.request("GET", "/apps/iam/api/users")).data).map((u) => [u.username, u]),
  );
  for (const [username, display, email] of usersSpec) {
    users[username] =
      existingUsers[username] ||
      (
        await admin.request("POST", "/apps/iam/api/users", {
          username,
          display_name: display,
          email,
          password: PASSWORD,
        })
      ).data;
  }

  const groupsSpec = [
    ["calculator-users", "People who can open the hosted calculator"],
    ["finance-team", "Finance analysts and reviewers"],
    ["it-ops", "IT operations and app administrators"],
  ];
  const groups = {};
  const existingGroups = Object.fromEntries(
    list((await admin.request("GET", "/apps/iam/api/groups")).data).map((g) => [g.name, g]),
  );
  for (const [name, description] of groupsSpec) {
    groups[name] =
      existingGroups[name] ||
      (await admin.request("POST", "/apps/iam/api/groups", { name, description })).data;
  }

  const rolesSpec = [
    ["finance-analyst", "Finance Analyst", "Read finance tools and run the calculator"],
    ["network-operator", "Network Operator", "Open the IT networking Docked Apps"],
  ];
  const roles = {};
  const existingRoles = Object.fromEntries(
    list((await admin.request("GET", "/apps/iam/api/roles")).data).map((r) => [r.slug || r.name, r]),
  );
  for (const [name, label, description] of rolesSpec) {
    roles[name] =
      existingRoles[name] ||
      (await admin.request("POST", "/apps/iam/api/roles", { name, label, description })).data;
  }

  const memberships = {
    "calculator-users": ["alice", "sofia.r", "lena.p", "bob.chen"],
    "finance-team": ["bob.chen", "priya.n", "lena.p"],
    "it-ops": ["marcus.w", "james.ok", "diego.m"],
  };
  for (const [groupName, members] of Object.entries(memberships)) {
    const gid = groups[groupName].id;
    const current = list((await admin.request("GET", `/apps/iam/api/groups/${gid}/members`)).data);
    const have = new Set(current.map((m) => m.id || m.user_id));
    for (const username of members) {
      if (!have.has(users[username].id)) {
        await admin.request("POST", `/apps/iam/api/groups/${gid}/members`, {
          user_id: users[username].id,
        });
      }
    }
  }

  const appsSpec = [
    ["calc", CALC_URL],
    ...MOCK_APPS.map(([id, port]) => [id, `http://${MOCK_HOST}:${port}`]),
  ];
  const existingApps = Object.fromEntries(
    list((await admin.request("GET", "/apps/inventory/api/apps")).data).map((a) => [a.id, a]),
  );
  for (const [id, base_url] of appsSpec) {
    if (!existingApps[id]) {
      await admin.request("POST", "/apps/inventory/api/apps", {
        id,
        base_url,
        metadata_url: "",
        enabled: true,
      });
    }
  }

  const allRoles = list((await admin.request("GET", "/apps/iam/api/roles")).data);
  const bySlug = Object.fromEntries(allRoles.map((r) => [r.slug || r.name, r]));

  async function grant(principal_type, principal_id, grantPath) {
    const existing = list(
      (await admin.request("GET", `/apps/iam/api/grants?principal_id=${encodeURIComponent(principal_id)}`))
        .data,
    );
    if (existing.some((g) => g.path === grantPath)) return;
    await admin.request("POST", "/apps/iam/api/grants", {
      principal_type,
      principal_id,
      path: grantPath,
    });
  }

  await grant("group", groups["finance-team"].id, "/Routes/calc/*");
  await grant("role", roles["finance-analyst"].id, "/Routes/calc/*");
  await grant("role", roles["finance-analyst"].id, "/Accounting/800101");
  await grant("role", roles["network-operator"].id, "/Routes/network/*");
  await grant("role", roles["network-operator"].id, "/Routes/ipam/*");
  await grant("role", roles["network-operator"].id, "/Routes/dns/*");
  await grant("role", roles["network-operator"].id, "/Routes/lb/*");
  await grant("role", roles["network-operator"].id, "/IPAM/Networks/*");
  await grant("role", roles["network-operator"].id, "/IPAM/Networks/VoIP");
  await grant("role", roles["network-operator"].id, "/Network/Sites/hq");
  await grant("group", groups["it-ops"].id, "/Routes/network/*");
  await grant("group", groups["it-ops"].id, "/Routes/ipam/*");
  await grant("group", groups["it-ops"].id, "/Routes/k8s/*");
  await grant("group", groups["it-ops"].id, "/Routes/telephony/*");
  await grant("group", groups["it-ops"].id, "/Routes/dns/*");
  await grant("group", groups["it-ops"].id, "/Routes/lb/*");
  await grant("group", groups["it-ops"].id, "/Routes/calc/*");
  await grant("group", groups["it-ops"].id, "/IPAM/Networks/*");
  await grant("group", groups["it-ops"].id, "/IPAM/Networks/VoIP");
  await grant("user", users["diego.m"].id, "/Routes/k8s/*");
  await grant("user", users["james.ok"].id, "/IPAM/Networks/*");
  await grant("user", users["james.ok"].id, "/IPAM/Networks/VoIP");

  async function assignGroupRole(groupId, roleId) {
    try {
      await admin.request("POST", `/apps/iam/api/groups/${groupId}/roles`, { role_id: roleId });
    } catch (err) {
      if (!String(err.message).includes(" -> 4")) throw err;
    }
  }
  async function assignUserRole(userId, roleId) {
    try {
      await admin.request("POST", `/apps/iam/api/users/${userId}/roles`, { role_id: roleId });
    } catch (err) {
      if (!String(err.message).includes(" -> 4")) throw err;
    }
  }

  await assignGroupRole(groups["it-ops"].id, "rol_system_app_admin");
  await assignGroupRole(groups["finance-team"].id, roles["finance-analyst"].id);
  await assignUserRole(users["james.ok"].id, roles["network-operator"].id);
  if (bySlug["calc:user"]) {
    await assignGroupRole(groups["calculator-users"].id, bySlug["calc:user"].id);
  }
  for (const slug of ["network:viewer", "ipam:viewer", "k8s:viewer", "telephony:viewer", "dns:viewer", "lb:viewer"]) {
    if (bySlug[slug]) {
      await assignGroupRole(groups["it-ops"].id, bySlug[slug].id);
    }
  }

  await admin.request("PUT", "/api/console/pins", [
    { app_id: "ipam", path: "/", label: "IP Addresses" },
    { app_id: "k8s", path: "/", label: "Kubernetes Clusters" },
    { app_id: "iam", path: "/", label: "Users & Permissions" },
  ]);

  // PolicySnapshot reloads on a short poll; wait so grants apply before browsing.
  await new Promise((resolve) => setTimeout(resolve, 4000));
}

async function login(page, username, password) {
  await page.goto(`${BASE}/login`, { waitUntil: "domcontentloaded" });
  await page.fill('input[name="username"], input[type="text"]', username);
  await page.fill('input[name="password"], input[type="password"]', password);
  await Promise.all([
    page.waitForURL((url) => !url.pathname.includes("/login"), { timeout: 15000 }).catch(() => {}),
    page.click('button[type="submit"]'),
  ]);
  await page.waitForTimeout(800);
}

async function browseAsUsers(browser) {
  const journeys = [
    ["alice", PASSWORD, ["/apps/calc/"]],
    ["bob.chen", PASSWORD, ["/apps/calc/"]],
    ["sofia.r", PASSWORD, ["/apps/calc/"]],
    ["lena.p", PASSWORD, ["/apps/calc/", "/apps/ipam/"]],
    ["priya.n", PASSWORD, ["/apps/calc/", "/apps/iam/", "/apps/inventory/", "/apps/ipam/"]],
    ["james.ok", PASSWORD, ["/apps/network/", "/apps/dns/", "/apps/audit/", "/apps/iam/"]],
    ["marcus.w", PASSWORD, ["/apps/inventory/", "/apps/iam/", "/apps/k8s/", "/apps/lb/"]],
    ["diego.m", PASSWORD, ["/apps/k8s/", "/apps/telephony/"]],
  ];
  for (const [username, password, paths] of journeys) {
    const context = await browser.newContext({ viewport: VIEWPORT });
    const page = await context.newPage();
    await login(page, username, password);
    for (const urlPath of paths) {
      await page.goto(BASE + urlPath, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(400);
    }
    await context.close();
  }
}

function convertToWebp(pngPath, webpPath) {
  const result = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      pngPath,
      "-vf",
      "scale=1600:1000:flags=lanczos",
      "-c:v",
      "libwebp",
      "-quality",
      "78",
      "-compression_level",
      "6",
      webpPath,
    ],
    { encoding: "utf8" },
  );
  if (result.status !== 0) {
    throw new Error(`ffmpeg failed for ${pngPath}: ${result.stderr || result.stdout}`);
  }
}

async function capture() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "gatedock-shots-"));
  const browser = await chromium.launch();
  await browseAsUsers(browser);

  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  await login(page, "admin", "admin");

  const shots = [];

  // Capture the audit log before other admin screens fill the recent rows.
  await page.goto(`${BASE}/apps/audit/`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1400);
  await page.locator("th").first().click({ button: "right" });
  await page.getByRole("menuitem", { name: "Columns", exact: true }).click();
  for (const column of ["Channel", "Console", "IP", "Principal Type"]) {
    const hide = page.getByRole("button", { name: `Hide column ${column}` });
    if (await hide.count()) await hide.click();
  }
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  const grid = page.locator(".gd-table-wrap");
  for (let i = 0; i < 24; i += 1) {
    if (await page.getByText("deny", { exact: true }).count()) break;
    await grid.evaluate((el) => {
      el.scrollTop += 220;
    });
    await page.waitForTimeout(150);
  }
  await grid.evaluate((el) => {
    const deny = Array.from(el.querySelectorAll("td, span")).find(
      (node) => (node.textContent || "").trim() === "deny",
    );
    if (!deny) return;
    const row = deny.closest("tr") || deny;
    const wrapBox = el.getBoundingClientRect();
    const rowBox = row.getBoundingClientRect();
    el.scrollTop += rowBox.bottom - wrapBox.bottom + 18;
  });
  await page.waitForTimeout(300);
  shots.push(["04-audit-log", path.join(tmp, "04-audit-log.png")]);
  await page.screenshot({ path: shots.at(-1)[1] });

  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1000);
  shots.push(["01-console-home", path.join(tmp, "01-console-home.png")]);
  await page.screenshot({ path: shots.at(-1)[1] });

  await page.goto(`${BASE}/apps/iam/`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);
  await page.selectOption('select[aria-label="Filter by type"]', "role");
  await page.waitForTimeout(400);
  const operatorRow = page.locator("tr", { hasText: "Network Operator" });
  await operatorRow.locator('input[type="checkbox"]').check();
  await page.getByRole("button", { name: "Manage Grants" }).click();
  await page.waitForTimeout(800);
  shots.push(["02-iam-admin", path.join(tmp, "02-iam-admin.png")]);
  await page.screenshot({ path: shots.at(-1)[1] });

  await page.goto(`${BASE}/apps/inventory/`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);
  await page.locator("th").first().click({ button: "right" });
  await page.getByRole("menuitem", { name: "Columns", exact: true }).click();
  for (const column of ["UI Mode", "Provides", "Requires", "Dependents", "Core"]) {
    const hide = page.getByRole("button", { name: `Hide column ${column}` });
    if (await hide.count()) await hide.click();
  }
  await page.keyboard.press("Escape");
  await page.getByRole("heading", { name: "Docked Apps" }).click();
  await page.waitForTimeout(400);
  shots.push(["03-app-inventory", path.join(tmp, "03-app-inventory.png")]);
  await page.screenshot({ path: shots.at(-1)[1] });

  await context.close();

  const ops = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
  });
  const opsPage = await ops.newPage();
  await login(opsPage, "marcus.w", PASSWORD);
  await opsPage.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await opsPage.waitForTimeout(800);
  await opsPage.getByRole("link", { name: "IP Addresses" }).first().click();
  await opsPage
    .frameLocator("iframe")
    .locator("h1", { hasText: "IP Addresses" })
    .waitFor({ timeout: 15000 });
  await opsPage.waitForTimeout(500);
  shots.push(["05-ip-addresses", path.join(tmp, "05-ip-addresses.png")]);
  await opsPage.screenshot({ path: shots.at(-1)[1] });
  await ops.close();
  await browser.close();

  const stale = path.join(OUT_DIR, "05-calculator.webp");
  if (fs.existsSync(stale)) fs.unlinkSync(stale);

  for (const [name, pngPath] of shots) {
    const webpPath = path.join(OUT_DIR, `${name}.webp`);
    convertToWebp(pngPath, webpPath);
    const size = fs.statSync(webpPath).size;
    console.log(`${name}.webp ${(size / 1024).toFixed(1)} KiB`);
    const artifacts = "/opt/cursor/artifacts";
    if (fs.existsSync(artifacts)) {
      fs.copyFileSync(pngPath, path.join(artifacts, `${name}.png`));
    }
  }
}

const mockServer = await startMockApps();
try {
  await seed();
  await capture();
} finally {
  if (mockServer) mockServer.kill("SIGTERM");
}
