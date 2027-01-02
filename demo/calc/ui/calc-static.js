var zo = { exports: {} }, nn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tr;
function b1() {
  if (tr) return nn;
  tr = 1;
  var d = Symbol.for("react.transitional.element"), A = Symbol.for("react.fragment");
  function _(m, p, G) {
    var ll = null;
    if (G !== void 0 && (ll = "" + G), p.key !== void 0 && (ll = "" + p.key), "key" in p) {
      G = {};
      for (var Dl in p)
        Dl !== "key" && (G[Dl] = p[Dl]);
    } else G = p;
    return p = G.ref, {
      $$typeof: d,
      type: m,
      key: ll,
      ref: p !== void 0 ? p : null,
      props: G
    };
  }
  return nn.Fragment = A, nn.jsx = _, nn.jsxs = _, nn;
}
var ur;
function T1() {
  return ur || (ur = 1, zo.exports = b1()), zo.exports;
}
var Z = T1(), _o = { exports: {} }, fn = {}, Oo = { exports: {} }, No = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ar;
function E1() {
  return ar || (ar = 1, (function(d) {
    function A(N, B) {
      var j = N.length;
      N.push(B);
      l: for (; 0 < j; ) {
        var sl = j - 1 >>> 1, fl = N[sl];
        if (0 < p(fl, B))
          N[sl] = B, N[j] = fl, j = sl;
        else break l;
      }
    }
    function _(N) {
      return N.length === 0 ? null : N[0];
    }
    function m(N) {
      if (N.length === 0) return null;
      var B = N[0], j = N.pop();
      if (j !== B) {
        N[0] = j;
        l: for (var sl = 0, fl = N.length, Ct = fl >>> 1; sl < Ct; ) {
          var It = 2 * (sl + 1) - 1, wu = N[It], v = It + 1, z = N[v];
          if (0 > p(wu, j))
            v < fl && 0 > p(z, wu) ? (N[sl] = z, N[v] = j, sl = v) : (N[sl] = wu, N[It] = j, sl = It);
          else if (v < fl && 0 > p(z, j))
            N[sl] = z, N[v] = j, sl = v;
          else break l;
        }
      }
      return B;
    }
    function p(N, B) {
      var j = N.sortIndex - B.sortIndex;
      return j !== 0 ? j : N.id - B.id;
    }
    if (d.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var G = performance;
      d.unstable_now = function() {
        return G.now();
      };
    } else {
      var ll = Date, Dl = ll.now();
      d.unstable_now = function() {
        return ll.now() - Dl;
      };
    }
    var F = [], Ml = [], q = 1, T = null, x = 3, Ul = !1, ut = !1, Wl = !1, dl = !1, gt = typeof setTimeout == "function" ? setTimeout : null, at = typeof clearTimeout == "function" ? clearTimeout : null, Ku = typeof setImmediate < "u" ? setImmediate : null;
    function xt(N) {
      for (var B = _(Ml); B !== null; ) {
        if (B.callback === null) m(Ml);
        else if (B.startTime <= N)
          m(Ml), B.sortIndex = B.expirationTime, A(F, B);
        else break;
        B = _(Ml);
      }
    }
    function Bt(N) {
      if (Wl = !1, xt(N), !ut)
        if (_(F) !== null)
          ut = !0, et || (et = !0, nt());
        else {
          var B = _(Ml);
          B !== null && Rl(Bt, B.startTime - N);
        }
    }
    var et = !1, J = -1, al = 5, jt = -1;
    function St() {
      return dl ? !0 : !(d.unstable_now() - jt < al);
    }
    function bt() {
      if (dl = !1, et) {
        var N = d.unstable_now();
        jt = N;
        var B = !0;
        try {
          l: {
            ut = !1, Wl && (Wl = !1, at(J), J = -1), Ul = !0;
            var j = x;
            try {
              t: {
                for (xt(N), T = _(F); T !== null && !(T.expirationTime > N && St()); ) {
                  var sl = T.callback;
                  if (typeof sl == "function") {
                    T.callback = null, x = T.priorityLevel;
                    var fl = sl(
                      T.expirationTime <= N
                    );
                    if (N = d.unstable_now(), typeof fl == "function") {
                      T.callback = fl, xt(N), B = !0;
                      break t;
                    }
                    T === _(F) && m(F), xt(N);
                  } else m(F);
                  T = _(F);
                }
                if (T !== null) B = !0;
                else {
                  var Ct = _(Ml);
                  Ct !== null && Rl(
                    Bt,
                    Ct.startTime - N
                  ), B = !1;
                }
              }
              break l;
            } finally {
              T = null, x = j, Ul = !1;
            }
            B = void 0;
          }
        } finally {
          B ? nt() : et = !1;
        }
      }
    }
    var nt;
    if (typeof Ku == "function")
      nt = function() {
        Ku(bt);
      };
    else if (typeof MessageChannel < "u") {
      var mu = new MessageChannel(), Ju = mu.port2;
      mu.port1.onmessage = bt, nt = function() {
        Ju.postMessage(null);
      };
    } else
      nt = function() {
        gt(bt, 0);
      };
    function Rl(N, B) {
      J = gt(function() {
        N(d.unstable_now());
      }, B);
    }
    d.unstable_IdlePriority = 5, d.unstable_ImmediatePriority = 1, d.unstable_LowPriority = 4, d.unstable_NormalPriority = 3, d.unstable_Profiling = null, d.unstable_UserBlockingPriority = 2, d.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, d.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : al = 0 < N ? Math.floor(1e3 / N) : 5;
    }, d.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, d.unstable_next = function(N) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = x;
      }
      var j = x;
      x = B;
      try {
        return N();
      } finally {
        x = j;
      }
    }, d.unstable_requestPaint = function() {
      dl = !0;
    }, d.unstable_runWithPriority = function(N, B) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var j = x;
      x = N;
      try {
        return B();
      } finally {
        x = j;
      }
    }, d.unstable_scheduleCallback = function(N, B, j) {
      var sl = d.unstable_now();
      switch (typeof j == "object" && j !== null ? (j = j.delay, j = typeof j == "number" && 0 < j ? sl + j : sl) : j = sl, N) {
        case 1:
          var fl = -1;
          break;
        case 2:
          fl = 250;
          break;
        case 5:
          fl = 1073741823;
          break;
        case 4:
          fl = 1e4;
          break;
        default:
          fl = 5e3;
      }
      return fl = j + fl, N = {
        id: q++,
        callback: B,
        priorityLevel: N,
        startTime: j,
        expirationTime: fl,
        sortIndex: -1
      }, j > sl ? (N.sortIndex = j, A(Ml, N), _(F) === null && N === _(Ml) && (Wl ? (at(J), J = -1) : Wl = !0, Rl(Bt, j - sl))) : (N.sortIndex = fl, A(F, N), ut || Ul || (ut = !0, et || (et = !0, nt()))), N;
    }, d.unstable_shouldYield = St, d.unstable_wrapCallback = function(N) {
      var B = x;
      return function() {
        var j = x;
        x = B;
        try {
          return N.apply(this, arguments);
        } finally {
          x = j;
        }
      };
    };
  })(No)), No;
}
var er;
function z1() {
  return er || (er = 1, Oo.exports = E1()), Oo.exports;
}
var Ao = { exports: {} }, Q = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nr;
function _1() {
  if (nr) return Q;
  nr = 1;
  var d = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), _ = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), p = Symbol.for("react.profiler"), G = Symbol.for("react.consumer"), ll = Symbol.for("react.context"), Dl = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), Ml = Symbol.for("react.memo"), q = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), x = Symbol.for("react.view_transition"), Ul = Symbol.iterator;
  function ut(v) {
    return v === null || typeof v != "object" ? null : (v = Ul && v[Ul] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var Wl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, dl = Object.assign, gt = {};
  function at(v, z, R) {
    this.props = v, this.context = z, this.refs = gt, this.updater = R || Wl;
  }
  at.prototype.isReactComponent = {}, at.prototype.setState = function(v, z) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, z, "setState");
  }, at.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function Ku() {
  }
  Ku.prototype = at.prototype;
  function xt(v, z, R) {
    this.props = v, this.context = z, this.refs = gt, this.updater = R || Wl;
  }
  var Bt = xt.prototype = new Ku();
  Bt.constructor = xt, dl(Bt, at.prototype), Bt.isPureReactComponent = !0;
  var et = Array.isArray;
  function J() {
  }
  var al = { H: null, A: null, T: null, S: null }, jt = Object.prototype.hasOwnProperty;
  function St(v, z, R) {
    var H = R.ref;
    return {
      $$typeof: d,
      type: v,
      key: z,
      ref: H !== void 0 ? H : null,
      props: R
    };
  }
  function bt(v, z) {
    return St(v.type, z, v.props);
  }
  function nt(v) {
    return typeof v == "object" && v !== null && v.$$typeof === d;
  }
  function mu(v) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(R) {
      return z[R];
    });
  }
  var Ju = /\/+/g;
  function Rl(v, z) {
    return typeof v == "object" && v !== null && v.key != null ? mu("" + v.key) : z.toString(36);
  }
  function N(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(J, J) : (v.status = "pending", v.then(
          function(z) {
            v.status === "pending" && (v.status = "fulfilled", v.value = z);
          },
          function(z) {
            v.status === "pending" && (v.status = "rejected", v.reason = z);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function B(v, z, R, H, P) {
    var tl = typeof v;
    (tl === "undefined" || tl === "boolean") && (v = null);
    var el = !1;
    if (v === null) el = !0;
    else
      switch (tl) {
        case "bigint":
        case "string":
        case "number":
          el = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case d:
            case A:
              el = !0;
              break;
            case q:
              return el = v._init, B(
                el(v._payload),
                z,
                R,
                H,
                P
              );
          }
      }
    if (el)
      return P = P(v), el = H === "" ? "." + Rl(v, 0) : H, et(P) ? (R = "", el != null && (R = el.replace(Ju, "$&/") + "/"), B(P, z, R, "", function(Pt) {
        return Pt;
      })) : P != null && (nt(P) && (P = bt(
        P,
        R + (P.key == null || v && v.key === P.key ? "" : ("" + P.key).replace(
          Ju,
          "$&/"
        ) + "/") + el
      )), z.push(P)), 1;
    el = 0;
    var C = H === "" ? "." : H + ":";
    if (et(v))
      for (var X = 0; X < v.length; X++)
        H = v[X], tl = C + Rl(H, X), el += B(
          H,
          z,
          R,
          tl,
          P
        );
    else if (X = ut(v), typeof X == "function")
      for (v = X.call(v), X = 0; !(H = v.next()).done; )
        H = H.value, tl = C + Rl(H, X++), el += B(
          H,
          z,
          R,
          tl,
          P
        );
    else if (tl === "object") {
      if (typeof v.then == "function")
        return B(
          N(v),
          z,
          R,
          H,
          P
        );
      throw z = String(v), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return el;
  }
  function j(v, z, R) {
    if (v == null) return v;
    var H = [], P = 0;
    return B(v, H, "", "", function(tl) {
      return z.call(R, tl, P++);
    }), H;
  }
  function sl(v) {
    if (v._status === -1) {
      var z = v._result, R = z();
      R.then(
        function(H) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = H, R.status === void 0 && (R.status = "fulfilled", R.value = H));
        },
        function(H) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = H, R.status === void 0 && (R.status = "rejected", R.reason = H));
        }
      ), v._status === -1 && (v._status = 0, v._result = R);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var fl = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function Ct(v) {
    var z = al.T, R = {};
    R.types = z !== null ? z.types : null, al.T = R;
    try {
      var H = v(), P = al.S;
      P !== null && P(R, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(J, fl);
    } catch (tl) {
      fl(tl);
    } finally {
      z !== null && R.types !== null && (z.types = R.types), al.T = z;
    }
  }
  function It(v) {
    var z = al.T;
    if (z !== null) {
      var R = z.types;
      R === null ? z.types = [v] : R.indexOf(v) === -1 && R.push(v);
    } else Ct(It.bind(null, v));
  }
  var wu = {
    map: j,
    forEach: function(v, z, R) {
      j(
        v,
        function() {
          z.apply(this, arguments);
        },
        R
      );
    },
    count: function(v) {
      var z = 0;
      return j(v, function() {
        z++;
      }), z;
    },
    toArray: function(v) {
      return j(v, function(z) {
        return z;
      }) || [];
    },
    only: function(v) {
      if (!nt(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return Q.Activity = T, Q.Children = wu, Q.Component = at, Q.Fragment = _, Q.Profiler = p, Q.PureComponent = xt, Q.StrictMode = m, Q.Suspense = F, Q.ViewTransition = x, Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = al, Q.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return al.H.useMemoCache(v);
    }
  }, Q.addTransitionType = It, Q.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, Q.cacheSignal = function() {
    return null;
  }, Q.cloneElement = function(v, z, R) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var H = dl({}, v.props), P = v.key;
    if (z != null)
      for (tl in z.key !== void 0 && (P = "" + z.key), z)
        !jt.call(z, tl) || tl === "key" || tl === "__self" || tl === "__source" || tl === "ref" && z.ref === void 0 || (H[tl] = z[tl]);
    var tl = arguments.length - 2;
    if (tl === 1) H.children = R;
    else if (1 < tl) {
      for (var el = Array(tl), C = 0; C < tl; C++)
        el[C] = arguments[C + 2];
      H.children = el;
    }
    return St(v.type, P, H);
  }, Q.createContext = function(v) {
    return v = {
      $$typeof: ll,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: G,
      _context: v
    }, v;
  }, Q.createElement = function(v, z, R) {
    var H, P = {}, tl = null;
    if (z != null)
      for (H in z.key !== void 0 && (tl = "" + z.key), z)
        jt.call(z, H) && H !== "key" && H !== "__self" && H !== "__source" && (P[H] = z[H]);
    var el = arguments.length - 2;
    if (el === 1) P.children = R;
    else if (1 < el) {
      for (var C = Array(el), X = 0; X < el; X++)
        C[X] = arguments[X + 2];
      P.children = C;
    }
    if (v && v.defaultProps)
      for (H in el = v.defaultProps, el)
        P[H] === void 0 && (P[H] = el[H]);
    return St(v, tl, P);
  }, Q.createRef = function() {
    return { current: null };
  }, Q.forwardRef = function(v) {
    return { $$typeof: Dl, render: v };
  }, Q.isValidElement = nt, Q.lazy = function(v) {
    return {
      $$typeof: q,
      _payload: { _status: -1, _result: v },
      _init: sl
    };
  }, Q.memo = function(v, z) {
    return {
      $$typeof: Ml,
      type: v,
      compare: z === void 0 ? null : z
    };
  }, Q.startTransition = Ct, Q.unstable_useCacheRefresh = function() {
    return al.H.useCacheRefresh();
  }, Q.use = function(v) {
    return al.H.use(v);
  }, Q.useActionState = function(v, z, R) {
    return al.H.useActionState(v, z, R);
  }, Q.useCallback = function(v, z) {
    return al.H.useCallback(v, z);
  }, Q.useContext = function(v) {
    return al.H.useContext(v);
  }, Q.useDebugValue = function() {
  }, Q.useDeferredValue = function(v, z) {
    return al.H.useDeferredValue(v, z);
  }, Q.useEffect = function(v, z) {
    return al.H.useEffect(v, z);
  }, Q.useEffectEvent = function(v) {
    return al.H.useEffectEvent(v);
  }, Q.useId = function() {
    return al.H.useId();
  }, Q.useImperativeHandle = function(v, z, R) {
    return al.H.useImperativeHandle(v, z, R);
  }, Q.useInsertionEffect = function(v, z) {
    return al.H.useInsertionEffect(v, z);
  }, Q.useLayoutEffect = function(v, z) {
    return al.H.useLayoutEffect(v, z);
  }, Q.useMemo = function(v, z) {
    return al.H.useMemo(v, z);
  }, Q.useOptimistic = function(v, z) {
    return al.H.useOptimistic(v, z);
  }, Q.useReducer = function(v, z, R) {
    return al.H.useReducer(v, z, R);
  }, Q.useRef = function(v) {
    return al.H.useRef(v);
  }, Q.useState = function(v) {
    return al.H.useState(v);
  }, Q.useSyncExternalStore = function(v, z, R) {
    return al.H.useSyncExternalStore(
      v,
      z,
      R
    );
  }, Q.useTransition = function() {
    return al.H.useTransition();
  }, Q.version = "19.3.1", Q;
}
var fr;
function Co() {
  return fr || (fr = 1, Ao.exports = _1()), Ao.exports;
}
var Do = { exports: {} }, Vl = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ir;
function O1() {
  if (ir) return Vl;
  ir = 1;
  var d = Co();
  function A(q) {
    var T = "https://react.dev/errors/" + q;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        T += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return "Minified React error #" + q + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _() {
  }
  var m = {
    d: {
      f: _,
      r: function() {
        throw Error(A(522));
      },
      D: _,
      C: _,
      L: _,
      m: _,
      X: _,
      S: _,
      M: _
    },
    p: 0,
    findDOMNode: null
  }, p = Symbol.for("react.portal"), G = Symbol.for("react.recoverable"), ll = Symbol.for("react.optimistic_key");
  function Dl(q, T, x) {
    var Ul = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: p,
      key: Ul == null ? null : Ul === ll ? ll : "" + Ul,
      children: q,
      containerInfo: T,
      implementation: x
    };
  }
  var F = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Ml(q, T) {
    if (q === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return Vl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = m, Vl.browser = function(q) {
    return { $$typeof: G, _reason: q };
  }, Vl.createPortal = function(q, T) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(A(299));
    return Dl(q, T, null, x);
  }, Vl.flushSync = function(q) {
    var T = F.T, x = m.p;
    try {
      if (F.T = null, m.p = 2, q) return q();
    } finally {
      F.T = T, m.p = x, m.d.f();
    }
  }, Vl.preconnect = function(q, T) {
    typeof q == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, m.d.C(q, T));
  }, Vl.prefetchDNS = function(q) {
    typeof q == "string" && m.d.D(q);
  }, Vl.preinit = function(q, T) {
    if (typeof q == "string" && T && typeof T.as == "string") {
      var x = T.as, Ul = Ml(x, T.crossOrigin), ut = typeof T.integrity == "string" ? T.integrity : void 0, Wl = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      x === "style" ? m.d.S(
        q,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: Ul,
          integrity: ut,
          fetchPriority: Wl
        }
      ) : x === "script" && m.d.X(q, {
        crossOrigin: Ul,
        integrity: ut,
        fetchPriority: Wl,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, Vl.preinitModule = function(q, T) {
    if (typeof q == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var x = Ml(
            T.as,
            T.crossOrigin
          );
          m.d.M(q, {
            crossOrigin: x,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && m.d.M(q);
  }, Vl.preload = function(q, T) {
    if (typeof q == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var x = T.as, Ul = Ml(x, T.crossOrigin);
      m.d.L(q, x, {
        crossOrigin: Ul,
        integrity: typeof T.integrity == "string" ? T.integrity : void 0,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0,
        type: typeof T.type == "string" ? T.type : void 0,
        fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
        referrerPolicy: typeof T.referrerPolicy == "string" ? T.referrerPolicy : void 0,
        imageSrcSet: typeof T.imageSrcSet == "string" ? T.imageSrcSet : void 0,
        imageSizes: typeof T.imageSizes == "string" ? T.imageSizes : void 0,
        media: typeof T.media == "string" ? T.media : void 0
      });
    }
  }, Vl.preloadModule = function(q, T) {
    if (typeof q == "string")
      if (T) {
        var x = Ml(T.as, T.crossOrigin);
        m.d.m(q, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: x,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else m.d.m(q);
  }, Vl.requestFormReset = function(q) {
    m.d.r(q);
  }, Vl.unstable_batchedUpdates = function(q, T) {
    return q(T);
  }, Vl.useFormState = function(q, T, x) {
    return F.H.useFormState(q, T, x);
  }, Vl.useFormStatus = function() {
    return F.H.useHostTransitionStatus();
  }, Vl.version = "19.3.1", Vl;
}
var cr;
function N1() {
  if (cr) return Do.exports;
  cr = 1;
  function d() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (A) {
        console.error(A);
      }
  }
  return d(), Do.exports = O1(), Do.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var or;
function A1() {
  if (or) return fn;
  or = 1;
  var d = z1(), A = Co(), _ = N1();
  function m(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function G(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function ll(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Dl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function F(l) {
    if (G(l) !== l)
      throw Error(m(188));
  }
  function Ml(l) {
    var t = l.alternate;
    if (!t) {
      if (t = G(l), t === null) throw Error(m(188));
      return t !== l ? null : l;
    }
    for (var u = l, a = t; ; ) {
      var e = u.return;
      if (e === null) break;
      var n = e.alternate;
      if (n === null) {
        if (a = e.return, a !== null) {
          u = a;
          continue;
        }
        break;
      }
      if (e.child === n.child) {
        for (n = e.child; n; ) {
          if (n === u) return F(e), l;
          if (n === a) return F(e), t;
          n = n.sibling;
        }
        throw Error(m(188));
      }
      if (u.return !== a.return) u = e, a = n;
      else {
        for (var f = !1, i = e.child; i; ) {
          if (i === u) {
            f = !0, u = e, a = n;
            break;
          }
          if (i === a) {
            f = !0, a = e, u = n;
            break;
          }
          i = i.sibling;
        }
        if (!f) {
          for (i = n.child; i; ) {
            if (i === u) {
              f = !0, u = n, a = e;
              break;
            }
            if (i === a) {
              f = !0, a = n, u = e;
              break;
            }
            i = i.sibling;
          }
          if (!f) throw Error(m(189));
        }
      }
      if (u.alternate !== a) throw Error(m(190));
    }
    if (u.tag !== 3) throw Error(m(188));
    return u.stateNode.current === u ? l : t;
  }
  function q(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = q(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function T(l, t, u, a, e, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, a, e, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && T(
        l.child,
        t,
        u,
        a,
        e,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function x(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Ul(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function ut(l) {
    var t = [null, null], u = x(l);
    return u === null || Wl(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function Wl(l, t, u, a) {
    for (; u !== null; ) {
      if (u === t) a.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (a.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && Wl(
        l,
        t,
        u.child,
        a
      ))
        return !0;
      u = u.sibling;
    }
    return !1;
  }
  function dl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(m(559));
    }
  }
  var gt = null, at = null;
  function Ku(l, t, u) {
    return l === u ? !0 : l === t ? (gt = l, !0) : !1;
  }
  function xt(l, t, u) {
    return l === u ? (at = l, !1) : l === t ? (at !== null && (gt = l), !0) : !1;
  }
  function Bt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function et(l, t, u) {
    for (var a = 0, e = l; e; e = u(e)) a++;
    e = 0;
    for (var n = t; n; n = u(n)) e++;
    for (; 0 < a - e; ) l = u(l), a--;
    for (; 0 < e - a; ) t = u(t), e--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = u(l), t = u(t);
    }
    return null;
  }
  var J = Object.assign, al = Symbol.for("react.element"), jt = Symbol.for("react.transitional.element"), St = Symbol.for("react.portal"), bt = Symbol.for("react.fragment"), nt = Symbol.for("react.strict_mode"), mu = Symbol.for("react.profiler"), Ju = Symbol.for("react.consumer"), Rl = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), B = Symbol.for("react.suspense"), j = Symbol.for("react.suspense_list"), sl = Symbol.for("react.memo"), fl = Symbol.for("react.lazy"), Ct = Symbol.for("react.activity"), It = Symbol.for("react.legacy_hidden"), wu = Symbol.for("react.memo_cache_sentinel"), v = Symbol.for("react.view_transition"), z = Symbol.for("react.recoverable"), R = Symbol.iterator;
  function H(l) {
    return l === null || typeof l != "object" ? null : (l = R && l[R] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var P = Symbol.for("react.client.reference");
  function tl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === P ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case bt:
        return "Fragment";
      case mu:
        return "Profiler";
      case nt:
        return "StrictMode";
      case B:
        return "Suspense";
      case j:
        return "SuspenseList";
      case Ct:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case St:
          return "Portal";
        case Rl:
          return l.displayName || "Context";
        case Ju:
          return (l._context.displayName || "Context") + ".Consumer";
        case N:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case sl:
          return t = l.displayName || null, t !== null ? t : tl(l.type) || "Memo";
        case fl:
          t = l._payload, l = l._init;
          try {
            return tl(l(t));
          } catch {
          }
      }
    return null;
  }
  var el = Array.isArray, C = A.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = _.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Pt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xf = [], Ta = -1;
  function Gt(l) {
    return { current: l };
  }
  function xl(l) {
    0 > Ta || (l.current = Xf[Ta], Xf[Ta] = null, Ta--);
  }
  function ml(l, t) {
    Ta++, Xf[Ta] = l.current, l.current = t;
  }
  var Xt = Gt(null), ye = Gt(null), hu = Gt(null), on = Gt(null);
  function vn(l, t) {
    switch (ml(hu, t), ml(ye, l), ml(Xt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? vs(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = vs(t), l = ys(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    xl(Xt), ml(Xt, l);
  }
  function Ea() {
    xl(Xt), xl(ye), xl(hu);
  }
  function Qf(l) {
    var t = l.memoizedState;
    t !== null && (ce._currentValue = t.memoizedState, ml(on, l)), t = Xt.current;
    var u = ys(t, l.type);
    t !== u && (ml(ye, l), ml(Xt, u));
  }
  function yn(l) {
    ye.current === l && (xl(Xt), xl(ye)), on.current === l && (xl(on), ce._currentValue = Pt);
  }
  var Zf, Ro;
  function gu(l) {
    if (Zf === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Zf = t && t[1] || "", Ro = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zf + l + Ro;
  }
  var Vf = !1;
  function Lf(l, t) {
    if (!l || Vf) return "";
    Vf = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (O) {
                  var y = O;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (O) {
                  y = O;
                }
                E = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new l();
                } finally {
                  E && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                y = O;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (O) {
            if (O && y && typeof O.stack == "string")
              return [O.stack, y.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var e = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      e && e.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), f = n[0], i = n[1];
      if (f && i) {
        var c = f.split(`
`), r = i.split(`
`);
        for (e = a = 0; a < c.length && !c[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; e < r.length && !r[e].includes(
          "DetermineComponentFrameRoot"
        ); )
          e++;
        if (a === c.length || e === r.length)
          for (a = c.length - 1, e = r.length - 1; 1 <= a && 0 <= e && c[a] !== r[e]; )
            e--;
        for (; 1 <= a && 0 <= e; a--, e--)
          if (c[a] !== r[e]) {
            if (a !== 1 || e !== 1)
              do
                if (a--, e--, 0 > e || c[a] !== r[e]) {
                  var S = `
` + c[a].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= a && 0 <= e);
            break;
          }
      }
    } finally {
      Vf = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? gu(u) : "";
  }
  function _r(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return gu(l.type);
      case 16:
        return gu("Lazy");
      case 13:
        return l.child !== t && t !== null ? gu("Suspense Fallback") : gu("Suspense");
      case 19:
        return gu("SuspenseList");
      case 0:
      case 15:
        return Lf(l.type, !1);
      case 11:
        return Lf(l.type.render, !1);
      case 1:
        return Lf(l.type, !0);
      case 31:
        return gu("Activity");
      case 30:
        return gu("ViewTransition");
      default:
        return "";
    }
  }
  function Ho(l) {
    try {
      var t = "", u = null;
      do
        t += _r(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Kf = Object.prototype.hasOwnProperty, Jf = d.unstable_scheduleCallback, wf = d.unstable_cancelCallback, Or = d.unstable_shouldYield, Nr = d.unstable_requestPaint, ft = d.unstable_now, Ar = d.unstable_getCurrentPriorityLevel, po = d.unstable_ImmediatePriority, qo = d.unstable_UserBlockingPriority, sn = d.unstable_NormalPriority, Dr = d.unstable_LowPriority, Yo = d.unstable_IdlePriority, Mr = d.log, Cr = d.unstable_setDisableYieldValue, se = null, it = null;
  function Su(l) {
    if (typeof Mr == "function" && Cr(l), it && typeof it.setStrictMode == "function")
      try {
        it.setStrictMode(se, l);
      } catch {
      }
  }
  var ct = Math.clz32 ? Math.clz32 : Hr, Ur = Math.log, Rr = Math.LN2;
  function Hr(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Ur(l) / Rr | 0) | 0;
  }
  var rn = 256, dn = 262144, mn = 4194304;
  function $u(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function hn(l, t, u) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var e = 0, n = l.suspendedLanes, f = l.pingedLanes;
    l = l.warmLanes;
    var i = a & 134217727;
    return i !== 0 ? (a = i & ~n, a !== 0 ? e = $u(a) : (f &= i, f !== 0 ? e = $u(f) : u || (u = i & ~l, u !== 0 && (e = $u(u))))) : (i = a & ~n, i !== 0 ? e = $u(i) : f !== 0 ? e = $u(f) : u || (u = a & ~l, u !== 0 && (e = $u(u)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : e;
  }
  function re(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function xo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var a = 31 - ct(u), e = 1 << a;
        t |= l[a], u &= ~e;
      }
    return t;
  }
  function pr(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Bo() {
    var l = mn;
    return mn <<= 1, (mn & 62914560) === 0 && (mn = 4194304), l;
  }
  function $f(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function de(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function qr(l, t, u, a, e, n) {
    var f = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var i = l.entanglements, c = l.expirationTimes, r = l.hiddenUpdates;
    for (u = f & ~u; 0 < u; ) {
      var S = 31 - ct(u), E = 1 << S;
      i[S] = 0, c[S] = -1;
      var y = r[S];
      if (y !== null)
        for (r[S] = null, S = 0; S < y.length; S++) {
          var g = y[S];
          g !== null && (g.lane &= -536870913);
        }
      u &= ~E;
    }
    a !== 0 && jo(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function jo(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - ct(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930;
  }
  function Go(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var a = 31 - ct(u), e = 1 << a;
      e & t | l[a] & t && (l[a] |= t), u &= ~e;
    }
  }
  function Xo(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : Wf(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function Wf(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function kf(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Qo() {
    var l = X.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : $s(l.type));
  }
  function Zo(l, t) {
    var u = X.p;
    try {
      return X.p = l, t();
    } finally {
      X.p = u;
    }
  }
  var lu = Math.random().toString(36).slice(2), Bl = "__reactFiber$" + lu, kl = "__reactProps$" + lu, za = "__reactContainer$" + lu, Vo = "__reactEvents$" + lu, Yr = "__reactListeners$" + lu, xr = "__reactHandles$" + lu, Lo = "__reactResources$" + lu, me = "__reactMarker$" + lu, gn = "__reactLoad$" + lu;
  function Sn(l) {
    delete l[Bl], delete l[kl], delete l[Yr], delete l[xr];
  }
  function Wu(l) {
    var t;
    if (t = l[Bl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[za] || u[Bl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = Ms(l); l !== null; ) {
            if (u = l[Bl]) return u;
            l = Ms(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function _a(l) {
    if (l = l[Bl] || l[za]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function he(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(m(33));
  }
  function Oa(l) {
    var t = l[Lo];
    return t || (t = l[Lo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Hl(l) {
    l[me] = !0;
  }
  function Ko(l) {
    l[gn] = void 0;
  }
  var Jo = /* @__PURE__ */ new Set(), wo = {};
  function ku(l, t) {
    Na(l, t), Na(l + "Capture", t);
  }
  function Na(l, t) {
    for (wo[l] = t, l = 0; l < t.length; l++)
      Jo.add(t[l]);
  }
  var Br = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), $o = {}, Wo = {};
  function jr(l) {
    return Kf.call(Wo, l) ? !0 : Kf.call($o, l) ? !1 : Br.test(l) ? Wo[l] = !0 : ($o[l] = !0, !1);
  }
  var ul = !1;
  function ko() {
    var l = ul;
    return ul = !1, l;
  }
  function bn(l, t, u) {
    if (jr(t))
      if (u === null) l.removeAttribute(t);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, u);
      }
  }
  function Tn(l, t, u) {
    if (u === null) l.removeAttribute(t);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, u);
    }
  }
  function tu(l, t, u, a) {
    if (a === null) l.removeAttribute(u);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(t, u, a);
    }
  }
  function ot(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Fo(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Gr(l, t, u) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var e = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return e.call(this);
        },
        set: function(f) {
          u = "" + f, n.call(this, f);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(f) {
          u = "" + f;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Ff(l) {
    if (!l._valueTracker) {
      var t = Fo(l) ? "checked" : "value";
      l._valueTracker = Gr(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Io(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), a = "";
    return l && (a = Fo(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1;
  }
  var Xr = /[\n"\\]/g;
  function Tt(l) {
    return l.replace(
      Xr,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function If(l, t, u, a, e, n, f, i) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + ot(t)) : l.value !== "" + ot(t) && (l.value = "" + ot(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? Pf(l, ot(l.value)) : Pf(l, ot(t)) : u != null ? Pf(l, ot(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + ot(i) : l.removeAttribute("name");
  }
  function Po(l, t, u, a, e, n, f, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ff(l);
        return;
      }
      u = u != null ? "" + ot(u) : "", t = t != null ? "" + ot(t) : u, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? e, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = i ? l.checked : !!a, l.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), Ff(l);
  }
  function Pf(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Aa(l, t, u, a) {
    if (l = l.options, t) {
      t = {};
      for (var e = 0; e < u.length; e++)
        t["$" + u[e]] = !0;
      for (u = 0; u < l.length; u++)
        e = t.hasOwnProperty("$" + l[u].value), l[u].selected !== e && (l[u].selected = e), e && a && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + ot(u), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === u) {
          l[e].selected = !0, a && (l[e].defaultSelected = !0);
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function l0(l, t, u) {
    if (t != null && (t = "" + ot(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + ot(u) : "";
  }
  function t0(l, t, u, a) {
    if (t == null) {
      if (a != null) {
        if (u != null) throw Error(m(92));
        if (el(a)) {
          if (1 < a.length) throw Error(m(93));
          a = a[0];
        }
        u = a;
      }
      u == null && (u = ""), t = u;
    }
    u = ot(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), Ff(l);
  }
  function Da(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Qr = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function u0(l, t, u) {
    var a = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || Qr.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function a0(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(m(62));
    if (l = l.style, u != null) {
      for (var a in u)
        !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ul = !0);
      for (var e in t)
        a = t[e], t.hasOwnProperty(e) && u[e] !== a && (u0(l, e, a), ul = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && u0(l, n, t[n]);
  }
  function li(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Zr = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Vr = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function En(l) {
    return Vr.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Qt() {
  }
  var ti = null;
  function ui(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ma = null, Ca = null;
  function e0(l) {
    var t = _a(l);
    if (t && (l = t.stateNode)) {
      var u = l[kl] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (If(
            l,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), t = u.name, u.type === "radio" && t != null) {
            for (u = l; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + Tt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < u.length; t++) {
              var a = u[t];
              if (a !== l && a.form === l.form) {
                var e = a[kl] || null;
                if (!e) throw Error(m(90));
                If(
                  a,
                  e.value,
                  e.defaultValue,
                  e.defaultValue,
                  e.checked,
                  e.defaultChecked,
                  e.type,
                  e.name
                );
              }
            }
            for (t = 0; t < u.length; t++)
              a = u[t], a.form === l.form && Io(a);
          }
          break l;
        case "textarea":
          l0(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && Aa(l, !!u.multiple, t, !1);
      }
    }
  }
  var ai = !1;
  function n0(l, t, u) {
    if (ai) return l(t, u);
    ai = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ai = !1, (Ma !== null || Ca !== null) && (zf(), Ma && (t = Ma, l = Ca, Ca = Ma = null, e0(t), l)))
        for (t = 0; t < l.length; t++) e0(l[t]);
    }
  }
  function ge(l, t) {
    var u = l.stateNode;
    if (u === null) return null;
    var a = u[kl] || null;
    if (a === null) return null;
    u = a[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (u && typeof u != "function")
      throw Error(
        m(231, t, typeof u)
      );
    return u;
  }
  var uu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ei = !1;
  if (uu)
    try {
      var Se = {};
      Object.defineProperty(Se, "passive", {
        get: function() {
          ei = !0;
        }
      }), window.addEventListener("test", Se, Se), window.removeEventListener("test", Se, Se);
    } catch {
      ei = !1;
    }
  var bu = null, ni = null, zn = null;
  function f0() {
    if (zn) return zn;
    var l, t = ni, u = t.length, a, e = "value" in bu ? bu.value : bu.textContent, n = e.length;
    for (l = 0; l < u && t[l] === e[l]; l++) ;
    var f = u - l;
    for (a = 1; a <= f && t[u - a] === e[n - a]; a++) ;
    return zn = e.slice(l, 1 < a ? 1 - a : void 0);
  }
  function _n(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function On() {
    return !0;
  }
  function i0() {
    return !1;
  }
  function Kl(l) {
    function t(u, a, e, n, f) {
      this._reactName = u, this._targetInst = e, this.type = a, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (u = l[i], this[i] = u ? u(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? On : i0, this.isPropagationStopped = i0, this;
    }
    return J(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = On);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = On);
      },
      persist: function() {
      },
      isPersistent: On
    }), t;
  }
  var Tu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nn = Kl(Tu), be = J({}, Tu, { view: 0, detail: 0 }), Lr = Kl(be), fi, ii, Te, An = J({}, be, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: oi,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Te && (Te && l.type === "mousemove" ? (fi = l.screenX - Te.screenX, ii = l.screenY - Te.screenY) : ii = fi = 0, Te = l), fi);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ii;
    }
  }), c0 = Kl(An), Kr = J({}, An, { dataTransfer: 0 }), Jr = Kl(Kr), wr = J({}, be, { relatedTarget: 0 }), ci = Kl(wr), $r = J({}, Tu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wr = Kl($r), kr = J({}, Tu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Fr = Kl(kr), Ir = J({}, Tu, { data: 0 }), o0 = Kl(Ir), Pr = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, ld = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, td = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ud(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = td[l]) ? !!t[l] : !1;
  }
  function oi() {
    return ud;
  }
  var ad = J({}, be, {
    key: function(l) {
      if (l.key) {
        var t = Pr[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = _n(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? ld[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: oi,
    charCode: function(l) {
      return l.type === "keypress" ? _n(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? _n(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), ed = Kl(ad), nd = J({}, An, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), v0 = Kl(nd), fd = J({}, Tu, { submitter: 0 }), id = Kl(fd), cd = J({}, be, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oi
  }), od = Kl(cd), vd = J({}, Tu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), yd = Kl(vd), sd = J({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), rd = Kl(sd), dd = J({}, Tu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), md = Kl(dd), hd = [9, 13, 27, 32], vi = uu && "CompositionEvent" in window, Ee = null;
  uu && "documentMode" in document && (Ee = document.documentMode);
  var gd = uu && "TextEvent" in window && !Ee, y0 = uu && (!vi || Ee && 8 < Ee && 11 >= Ee), s0 = " ", r0 = !1;
  function d0(l, t) {
    switch (l) {
      case "keyup":
        return hd.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function m0(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ua = !1;
  function Sd(l, t) {
    switch (l) {
      case "compositionend":
        return m0(t);
      case "keypress":
        return t.which !== 32 ? null : (r0 = !0, s0);
      case "textInput":
        return l = t.data, l === s0 && r0 ? null : l;
      default:
        return null;
    }
  }
  function bd(l, t) {
    if (Ua)
      return l === "compositionend" || !vi && d0(l, t) ? (l = f0(), zn = ni = bu = null, Ua = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return y0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Td = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function h0(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Td[l.type] : t === "textarea";
  }
  function g0(l, t, u, a) {
    Ma ? Ca ? Ca.push(a) : Ca = [a] : Ma = a, t = Mf(t, "onChange"), 0 < t.length && (u = new Nn(
      "onChange",
      "change",
      null,
      u,
      a
    ), l.push({ event: u, listeners: t }));
  }
  var ze = null, _e = null;
  function Ed(l) {
    es(l, 0);
  }
  function Dn(l) {
    var t = he(l);
    if (Io(t)) return l;
  }
  function S0(l, t) {
    if (l === "change") return t;
  }
  var b0 = !1;
  if (uu) {
    var yi;
    if (uu) {
      var si = "oninput" in document;
      if (!si) {
        var T0 = document.createElement("div");
        T0.setAttribute("oninput", "return;"), si = typeof T0.oninput == "function";
      }
      yi = si;
    } else yi = !1;
    b0 = yi && (!document.documentMode || 9 < document.documentMode);
  }
  function E0() {
    ze && (ze.detachEvent("onpropertychange", z0), _e = ze = null);
  }
  function z0(l) {
    if (l.propertyName === "value" && Dn(_e)) {
      var t = [];
      g0(
        t,
        _e,
        l,
        ui(l)
      ), n0(Ed, t);
    }
  }
  function zd(l, t, u) {
    l === "focusin" ? (E0(), ze = t, _e = u, ze.attachEvent("onpropertychange", z0)) : l === "focusout" && E0();
  }
  function _d(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Dn(_e);
  }
  function Od(l, t) {
    if (l === "click") return Dn(t);
  }
  function Nd(l, t) {
    if (l === "input" || l === "change")
      return Dn(t);
  }
  function Ad(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var vt = typeof Object.is == "function" ? Object.is : Ad;
  function Oe(l, t) {
    if (vt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), a = Object.keys(t);
    if (u.length !== a.length) return !1;
    for (a = 0; a < u.length; a++) {
      var e = u[a];
      if (!Kf.call(t, e) || !vt(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function ri(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function _0(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function O0(l, t) {
    var u = _0(l);
    l = 0;
    for (var a; u; ) {
      if (u.nodeType === 3) {
        if (a = l + u.textContent.length, l <= t && a >= t)
          return { node: u, offset: t - l };
        l = a;
      }
      l: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break l;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = _0(u);
    }
  }
  function N0(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? N0(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function A0(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = ri(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = ri(l.document);
    }
    return t;
  }
  function di(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Dd = uu && "documentMode" in document && 11 >= document.documentMode, Ra = null, mi = null, Ne = null, hi = !1;
  function D0(l, t, u) {
    var a = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    hi || Ra == null || Ra !== ri(a) || (a = Ra, "selectionStart" in a && di(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ne && Oe(Ne, a) || (Ne = a, a = Mf(mi, "onSelect"), 0 < a.length && (t = new Nn(
      "onSelect",
      "select",
      null,
      t,
      u
    ), l.push({ event: t, listeners: a }), t.target = Ra)));
  }
  function Fu(l, t) {
    var u = {};
    return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u;
  }
  var Ha = {
    animationend: Fu("Animation", "AnimationEnd"),
    animationiteration: Fu("Animation", "AnimationIteration"),
    animationstart: Fu("Animation", "AnimationStart"),
    transitionrun: Fu("Transition", "TransitionRun"),
    transitionstart: Fu("Transition", "TransitionStart"),
    transitioncancel: Fu("Transition", "TransitionCancel"),
    transitionend: Fu("Transition", "TransitionEnd")
  }, gi = {}, M0 = {};
  uu && (M0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ha.animationend.animation, delete Ha.animationiteration.animation, delete Ha.animationstart.animation), "TransitionEvent" in window || delete Ha.transitionend.transition);
  function Iu(l) {
    if (gi[l]) return gi[l];
    if (!Ha[l]) return l;
    var t = Ha[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in M0)
        return gi[l] = t[u];
    return l;
  }
  var C0 = Iu("animationend"), U0 = Iu("animationiteration"), R0 = Iu("animationstart"), Md = Iu("transitionrun"), Cd = Iu("transitionstart"), Ud = Iu("transitioncancel"), H0 = Iu("transitionend"), p0 = /* @__PURE__ */ new Map(), Si = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Si.push("scrollEnd");
  function Ut(l, t) {
    p0.set(l, t), ku(t, [l]);
  }
  var Rd = 0;
  function au(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = qt.identifierPrefix;
    var u = Rd++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function q0(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, u = Ia;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = l[u[a]];
        if (e != null) {
          if (e === "none") return "none";
          t = t == null ? e : t + (" " + e);
        }
      }
    return t ?? l.default;
  }
  function eu(l, t) {
    return l = q0(l), t = q0(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Mn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Et = [], pa = 0, bi = 0;
  function Cn() {
    for (var l = pa, t = bi = pa = 0; t < l; ) {
      var u = Et[t];
      Et[t++] = null;
      var a = Et[t];
      Et[t++] = null;
      var e = Et[t];
      Et[t++] = null;
      var n = Et[t];
      if (Et[t++] = null, a !== null && e !== null) {
        var f = a.pending;
        f === null ? e.next = e : (e.next = f.next, f.next = e), a.pending = e;
      }
      n !== 0 && Y0(u, e, n);
    }
  }
  function Un(l, t, u, a) {
    Et[pa++] = l, Et[pa++] = t, Et[pa++] = u, Et[pa++] = a, bi |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ti(l, t, u, a) {
    return Un(l, t, u, a), Rn(l);
  }
  function Pu(l, t) {
    return Un(l, null, null, t), Rn(l);
  }
  function Y0(l, t, u) {
    l.lanes |= u;
    var a = l.alternate;
    a !== null && (a.lanes |= u);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= u, a = n.alternate, a !== null && (a.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - ct(u), l = n.hiddenUpdates, a = l[e], a === null ? l[e] = [t] : a.push(t), t.lane = u | 536870912), n) : null;
  }
  function Rn(l) {
    if (50 < we)
      throw we = 0, Ef = null, Error(m(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var qa = {};
  function Hd(l, t, u, a) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Fl(l, t, u, a) {
    return new Hd(l, t, u, a);
  }
  function Ei(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function nu(l, t) {
    var u = l.alternate;
    return u === null ? (u = Fl(
      l.tag,
      t,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = t, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 1206910976, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, t = l.dependencies, u.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function x0(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Hn(l, t, u, a, e, n) {
    var f = 0;
    if (a = l, typeof a == "function") Ei(a) && (f = 1);
    else if (typeof a == "string")
      f = f1(
        l,
        u,
        Xt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Ct:
          return l = Fl(31, u, t, e), l.elementType = Ct, l.lanes = n, l;
        case bt:
          return la(u.children, e, n, t);
        case nt:
          f = 8, e |= 24;
          break;
        case mu:
          return l = Fl(12, u, t, e | 2), l.elementType = mu, l.lanes = n, l;
        case B:
          return l = Fl(13, u, t, e), l.elementType = B, l.lanes = n, l;
        case j:
          return l = Fl(19, u, t, e), l.elementType = j, l.lanes = n, l;
        case It:
        case v:
          return l = e | 32, l = Fl(30, u, t, l), l.elementType = v, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Rl:
                f = 10;
                break l;
              case Ju:
                f = 9;
                break l;
              case N:
                f = 11;
                break l;
              case sl:
                f = 14;
                break l;
              case fl:
                f = 16, a = null;
                break l;
            }
          f = 29, u = Error(
            m(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = Fl(f, u, t, e), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function la(l, t, u, a) {
    return l = Fl(7, l, a, t), l.lanes = u, l;
  }
  function zi(l, t, u) {
    return l = Fl(6, l, null, t), l.lanes = u, l;
  }
  function B0(l) {
    var t = Fl(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function _i(l, t, u) {
    return t = Fl(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = u, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var j0 = /* @__PURE__ */ new WeakMap();
  function zt(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = j0.get(l);
      return u !== void 0 ? u : (t = {
        value: l,
        source: t,
        stack: Ho(t)
      }, j0.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ho(t)
    };
  }
  var Ya = [], xa = 0, pn = null, Ae = 0, _t = [], Ot = 0, Eu = null, Zt = 1, Vt = "";
  function fu(l, t) {
    Ya[xa++] = Ae, Ya[xa++] = pn, pn = l, Ae = t;
  }
  function G0(l, t, u) {
    _t[Ot++] = Zt, _t[Ot++] = Vt, _t[Ot++] = Eu, Eu = l;
    var a = Zt;
    l = Vt;
    var e = 32 - ct(a) - 1;
    a &= ~(1 << e), u += 1;
    var n = 32 - ct(t) + e;
    if (30 < n) {
      var f = e - e % 5;
      n = (a & (1 << f) - 1).toString(32), a >>= f, e -= f, Zt = 1 << 32 - ct(t) + e | u << e | a, Vt = n + l;
    } else
      Zt = 1 << n | u << e | a, Vt = l;
  }
  function qn(l) {
    l.return !== null && (fu(l, 1), G0(l, 1, 0));
  }
  function Oi(l) {
    for (; l === pn; )
      pn = Ya[--xa], Ya[xa] = null, Ae = Ya[--xa], Ya[xa] = null;
    for (; l === Eu; )
      Eu = _t[--Ot], _t[Ot] = null, Vt = _t[--Ot], _t[Ot] = null, Zt = _t[--Ot], _t[Ot] = null;
  }
  function X0(l, t) {
    _t[Ot++] = Zt, _t[Ot++] = Vt, _t[Ot++] = Eu, Zt = t.id, Vt = t.overflow, Eu = l;
  }
  var pl = null, hl = null, K = !1, zu = null, Nt = !1, Ni = Error(m(519));
  function _u(l) {
    var t = Error(
      m(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw De(zt(t, l)), Ni;
  }
  function Q0(l) {
    var t = l.stateNode, u = l.type, a = l.memoizedProps;
    switch (t[Bl] = l, t[kl] = a, u) {
      case "dialog":
        $("cancel", t), $("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        $("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < We.length; u++)
          $(We[u], t);
        break;
      case "source":
        $("error", t);
        break;
      case "img":
      case "image":
      case "link":
        $("error", t), $("load", t);
        break;
      case "details":
        $("toggle", t);
        break;
      case "input":
        $("invalid", t), Po(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        $("invalid", t);
        break;
      case "textarea":
        $("invalid", t), t0(t, a.value, a.defaultValue, a.children);
    }
    u = a.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || a.suppressHydrationWarning === !0 || cs(t.textContent, u) ? (a.popover != null && ($("beforetoggle", t), $("toggle", t)), a.onScroll != null && $("scroll", t), a.onScrollEnd != null && $("scrollend", t), a.onClick != null && (t.onclick = Qt), t = !0) : t = !1, t || _u(l, !0);
  }
  function Yn(l) {
    for (pl = l.return; pl; )
      switch (pl.tag) {
        case 5:
        case 31:
        case 13:
          Nt = !1;
          return;
        case 27:
        case 3:
          Nt = !0;
          return;
        default:
          pl = pl.return;
      }
  }
  function Ba(l) {
    if (l !== pl) return !1;
    if (!K) return Yn(l), K = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || to(l.type, l.memoizedProps)), u = !u), u && hl && _u(l), Yn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      hl = Ds(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      hl = Ds(l);
    } else
      t === 27 ? (t = hl, Gu(l.type) ? (l = vo, vo = null, hl = l) : hl = t) : hl = pl ? Dt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ta() {
    hl = pl = null, K = !1;
  }
  function Ai() {
    var l = zu;
    return l !== null && (lt === null ? lt = l : lt.push.apply(
      lt,
      l
    ), zu = null), l;
  }
  function De(l) {
    zu === null ? zu = [l] : zu.push(l);
  }
  var Di = Gt(null), ua = null, iu = null;
  function Ou(l, t, u) {
    ml(Di, t._currentValue), t._currentValue = u;
  }
  function cu(l) {
    l._currentValue = Di.current, xl(Di);
  }
  function xn(l, t, u) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function Mi(l, t, u, a) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null; ) {
      var n = e.dependencies;
      if (n !== null) {
        var f = e.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var i = n;
          n = e;
          for (var c = 0; c < t.length; c++)
            if (i.context === t[c]) {
              n.lanes |= u, i = n.alternate, i !== null && (i.lanes |= u), xn(
                n.return,
                u,
                l
              ), a || (f = null);
              break l;
            }
          n = i.next;
        }
      } else if (e.tag === 18) {
        if (f = e.return, f === null) throw Error(m(341));
        f.lanes |= u, n = f.alternate, n !== null && (n.lanes |= u), xn(f, u, l), f = null;
      } else
        e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= u, f = e.alternate, f !== null && (f.lanes |= u), xn(
          e.return,
          u,
          l
        ), f = e.child, f = f !== null ? f.sibling : null) : f = e.child;
      if (f !== null) f.return = e;
      else
        for (f = e; f !== null; ) {
          if (f === l) {
            f = null;
            break;
          }
          if (e = f.sibling, e !== null) {
            e.return = f.return, f = e;
            break;
          }
          f = f.return;
        }
      e = f;
    }
  }
  function aa(l, t, u, a) {
    l = null;
    for (var e = t, n = !1; e !== null; ) {
      if (!n) {
        if ((e.flags & 524288) !== 0) n = !0;
        else if ((e.flags & 262144) !== 0) break;
      }
      if (e.tag === 10) {
        var f = e.alternate;
        if (f === null) throw Error(m(387));
        if (f = f.memoizedProps, f !== null) {
          var i = e.type;
          vt(e.pendingProps.value, f.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (e === on.current) {
        if (f = e.alternate, f === null) throw Error(m(387));
        f.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(ce) : l = [ce]);
      }
      e = e.return;
    }
    return l !== null && Mi(
      t,
      l,
      u,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Bn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!vt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ea(l) {
    ua = l, iu = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function jl(l) {
    return Z0(ua, l);
  }
  function jn(l, t) {
    return ua === null && ea(l), Z0(l, t);
  }
  function Z0(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, iu === null) {
      if (l === null) throw Error(m(308));
      iu = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else iu = iu.next = t;
    return u;
  }
  var pd = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(u, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, qd = d.unstable_scheduleCallback, Yd = d.unstable_NormalPriority, _l = {
    $$typeof: Rl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ci() {
    return {
      controller: new pd(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Me(l) {
    l.refCount--, l.refCount === 0 && qd(Yd, function() {
      l.controller.abort();
    });
  }
  function V0(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        u.indexOf(a) === -1 && u.push(a);
      }
    }
  }
  var Ce = null;
  function xd(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ue = null, Ui = 0, na = 0, ja = null;
  function Bd(l, t) {
    if (Ue === null) {
      var u = Ue = [];
      Ui = 0, na = Jc(), ja = {
        status: "pending",
        value: void 0,
        then: function(a) {
          u.push(a);
        }
      };
    }
    return Ui++, t.then(L0, L0), t;
  }
  function L0() {
    if (--Ui === 0 && (Ce = null, Ue !== null)) {
      ja !== null && (ja.status = "fulfilled");
      var l = Ue;
      Ue = null, na = 0, ja = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function jd(l, t) {
    var u = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(e) {
        u.push(e);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var e = 0; e < u.length; e++) (0, u[e])(t);
      },
      function(e) {
        for (a.status = "rejected", a.reason = e, e = 0; e < u.length; e++)
          (0, u[e])(void 0);
      }
    ), a;
  }
  var K0 = C.S;
  C.S = function(l, t) {
    if (By = ft(), typeof t == "object" && t !== null && typeof t.then == "function" && Bd(l, t), Ce !== null)
      for (var u = ue; u !== null; )
        V0(u, Ce), u = u.next;
    if (u = l.types, u !== null) {
      for (var a = ue; a !== null; )
        V0(a, u), a = a.next;
      if (na !== 0) {
        a = Ce, a === null && (a = Ce = []);
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    K0 !== null && K0(l, t);
  };
  var fa = Gt(null);
  function Ri() {
    var l = fa.current;
    return l !== null ? l : rl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? ml(fa, fa.current) : ml(fa, t.pool);
  }
  function J0() {
    var l = Ri();
    return l === null ? null : { parent: _l._currentValue, pool: l };
  }
  var Ga = Error(m(460)), Hi = Error(m(474)), Xn = Error(m(542)), Qn = { then: function() {
  } };
  function w0(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function $0(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Qt, Qt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, k0(l), l === void 0 && !("reason" in t) ? Error(m(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Qt, Qt);
        else {
          if (l = rl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(m(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "fulfilled", e.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "rejected", e.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, k0(l), l;
        }
        throw ca = t, Ga;
    }
  }
  function ia(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (ca = u, Ga) : u;
    }
  }
  var ca = null;
  function W0() {
    if (ca === null) throw Error(m(459));
    var l = ca;
    return ca = null, l;
  }
  function k0(l) {
    if (l === Ga || l === Xn)
      throw Error(m(483));
  }
  var Xa = null, Re = 0;
  function Zn(l) {
    var t = Re;
    return Re += 1, Xa === null && (Xa = []), $0(Xa, l, t);
  }
  function Nu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === al ? Error(m(525)) : (l = Object.prototype.toString.call(t), Error(
      m(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function F0(l) {
    function t(s, o) {
      if (l) {
        var h = s.deletions;
        h === null ? (s.deletions = [o], s.flags |= 16) : h.push(o);
      }
    }
    function u(s, o) {
      if (!l) return null;
      for (; o !== null; )
        t(s, o), o = o.sibling;
      return null;
    }
    function a(s) {
      for (var o = /* @__PURE__ */ new Map(); s !== null; )
        s.key === null ? o.set(s.index, s) : o.set(s.key, s), s = s.sibling;
      return o;
    }
    function e(s, o) {
      return s = nu(s, o), s.index = 0, s.sibling = null, s;
    }
    function n(s, o, h) {
      return s.index = h, l ? (h = s.alternate, h !== null ? (h = h.index, h < o ? (s.flags |= 2, o) : h) : (s.flags |= 134217730, o)) : (s.flags |= 1048576, o);
    }
    function f(s) {
      return l && s.alternate === null && (s.flags |= 134217730), s;
    }
    function i(s, o, h, b) {
      return o === null || o.tag !== 6 ? (o = zi(h, s.mode, b), o.return = s, o) : (o = e(o, h), o.return = s, o);
    }
    function c(s, o, h, b) {
      var D = h.type;
      return D === bt ? (s = S(
        s,
        o,
        h.props.children,
        b,
        h.key
      ), Nu(s, h), s) : o !== null && (o.elementType === D || typeof D == "object" && D !== null && D.$$typeof === fl && ia(D) === o.type) ? (o = e(o, h.props), Nu(o, h), o.return = s, o) : (o = Hn(
        h.type,
        h.key,
        h.props,
        null,
        s.mode,
        b
      ), Nu(o, h), o.return = s, o);
    }
    function r(s, o, h, b) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== h.containerInfo || o.stateNode.implementation !== h.implementation ? (o = _i(h, s.mode, b), o.return = s, o) : (o = e(o, h.children || []), o.return = s, o);
    }
    function S(s, o, h, b, D) {
      return o === null || o.tag !== 7 ? (o = la(
        h,
        s.mode,
        b,
        D
      ), o.return = s, o) : (o = e(o, h), o.return = s, o);
    }
    function E(s, o, h) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = zi(
          "" + o,
          s.mode,
          h
        ), o.return = s, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case jt:
            return h = Hn(
              o.type,
              o.key,
              o.props,
              null,
              s.mode,
              h
            ), Nu(h, o), h.return = s, h;
          case St:
            return o = _i(
              o,
              s.mode,
              h
            ), o.return = s, o;
          case fl:
            return o = ia(o), E(s, o, h);
        }
        if (el(o) || H(o))
          return o = la(
            o,
            s.mode,
            h,
            null
          ), o.return = s, o;
        if (typeof o.then == "function")
          return E(s, Zn(o), h);
        if (o.$$typeof === Rl)
          return E(
            s,
            jn(s, o),
            h
          );
        Vn(s, o);
      }
      return null;
    }
    function y(s, o, h, b) {
      var D = o !== null ? o.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return D !== null ? null : i(s, o, "" + h, b);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case jt:
            return h.key === D ? c(s, o, h, b) : null;
          case St:
            return h.key === D ? r(s, o, h, b) : null;
          case fl:
            return h = ia(h), y(s, o, h, b);
        }
        if (el(h) || H(h))
          return D !== null ? null : S(s, o, h, b, null);
        if (typeof h.then == "function")
          return y(
            s,
            o,
            Zn(h),
            b
          );
        if (h.$$typeof === Rl)
          return y(
            s,
            o,
            jn(s, h),
            b
          );
        Vn(s, h);
      }
      return null;
    }
    function g(s, o, h, b, D) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return s = s.get(h) || null, i(o, s, "" + b, D);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case jt:
            return s = s.get(
              b.key === null ? h : b.key
            ) || null, c(o, s, b, D);
          case St:
            return s = s.get(
              b.key === null ? h : b.key
            ) || null, r(o, s, b, D);
          case fl:
            return b = ia(b), g(
              s,
              o,
              h,
              b,
              D
            );
        }
        if (el(b) || H(b))
          return s = s.get(h) || null, S(o, s, b, D, null);
        if (typeof b.then == "function")
          return g(
            s,
            o,
            h,
            Zn(b),
            D
          );
        if (b.$$typeof === Rl)
          return g(
            s,
            o,
            h,
            jn(o, b),
            D
          );
        Vn(o, b);
      }
      return null;
    }
    function O(s, o, h, b) {
      for (var D = null, k = null, U = o, Y = o = 0, Al = null; U !== null && Y < h.length; Y++) {
        U.index > Y ? (Al = U, U = null) : Al = U.sibling;
        var I = y(
          s,
          U,
          h[Y],
          b
        );
        if (I === null) {
          U === null && (U = Al);
          break;
        }
        l && U && I.alternate === null && t(s, U), o = n(I, o, Y), k === null ? D = I : k.sibling = I, k = I, U = Al;
      }
      if (Y === h.length)
        return u(s, U), K && fu(s, Y), D;
      if (U === null) {
        for (; Y < h.length; Y++)
          U = E(s, h[Y], b), U !== null && (o = n(
            U,
            o,
            Y
          ), k === null ? D = U : k.sibling = U, k = U);
        return K && fu(s, Y), D;
      }
      for (U = a(U); Y < h.length; Y++)
        Al = g(
          U,
          s,
          Y,
          h[Y],
          b
        ), Al !== null && (l && (I = Al.alternate, I !== null && U.delete(I.key === null ? Y : I.key)), o = n(
          Al,
          o,
          Y
        ), k === null ? D = Al : k.sibling = Al, k = Al);
      return l && U.forEach(function(Lu) {
        return t(s, Lu);
      }), K && fu(s, Y), D;
    }
    function M(s, o, h, b) {
      if (h == null) throw Error(m(151));
      for (var D = null, k = null, U = o, Y = o = 0, Al = null, I = h.next(); U !== null && !I.done; Y++, I = h.next()) {
        U.index > Y ? (Al = U, U = null) : Al = U.sibling;
        var Lu = y(s, U, I.value, b);
        if (Lu === null) {
          U === null && (U = Al);
          break;
        }
        l && U && Lu.alternate === null && t(s, U), o = n(Lu, o, Y), k === null ? D = Lu : k.sibling = Lu, k = Lu, U = Al;
      }
      if (I.done)
        return u(s, U), K && fu(s, Y), D;
      if (U === null) {
        for (; !I.done; Y++, I = h.next())
          I = E(s, I.value, b), I !== null && (o = n(I, o, Y), k === null ? D = I : k.sibling = I, k = I);
        return K && fu(s, Y), D;
      }
      for (U = a(U); !I.done; Y++, I = h.next())
        I = g(U, s, Y, I.value, b), I !== null && (l && (Al = I.alternate, Al !== null && U.delete(
          Al.key === null ? Y : Al.key
        )), o = n(I, o, Y), k === null ? D = I : k.sibling = I, k = I);
      return l && U.forEach(function(S1) {
        return t(s, S1);
      }), K && fu(s, Y), D;
    }
    function L(s, o, h, b) {
      if (typeof h == "object" && h !== null && h.type === bt && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case jt:
            l: {
              for (var D = h.key; o !== null; ) {
                if (o.key === D) {
                  if (D = h.type, D === bt) {
                    if (o.tag === 7) {
                      u(
                        s,
                        o.sibling
                      ), b = e(
                        o,
                        h.props.children
                      ), Nu(b, h), b.return = s, s = b;
                      break l;
                    }
                  } else if (o.elementType === D || typeof D == "object" && D !== null && D.$$typeof === fl && ia(D) === o.type) {
                    u(
                      s,
                      o.sibling
                    ), b = e(o, h.props), Nu(b, h), b.return = s, s = b;
                    break l;
                  }
                  u(s, o);
                  break;
                } else t(s, o);
                o = o.sibling;
              }
              h.type === bt ? (b = la(
                h.props.children,
                s.mode,
                b,
                h.key
              ), Nu(b, h), b.return = s, s = b) : (b = Hn(
                h.type,
                h.key,
                h.props,
                null,
                s.mode,
                b
              ), Nu(b, h), b.return = s, s = b);
            }
            return f(s);
          case St:
            l: {
              for (D = h.key; o !== null; ) {
                if (o.key === D)
                  if (o.tag === 4 && o.stateNode.containerInfo === h.containerInfo && o.stateNode.implementation === h.implementation) {
                    u(
                      s,
                      o.sibling
                    ), b = e(o, h.children || []), b.return = s, s = b;
                    break l;
                  } else {
                    u(s, o);
                    break;
                  }
                else t(s, o);
                o = o.sibling;
              }
              b = _i(h, s.mode, b), b.return = s, s = b;
            }
            return f(s);
          case fl:
            return h = ia(h), L(
              s,
              o,
              h,
              b
            );
        }
        if (el(h))
          return O(
            s,
            o,
            h,
            b
          );
        if (H(h)) {
          if (D = H(h), typeof D != "function") throw Error(m(150));
          return h = D.call(h), M(
            s,
            o,
            h,
            b
          );
        }
        if (typeof h.then == "function")
          return L(
            s,
            o,
            Zn(h),
            b
          );
        if (h.$$typeof === Rl)
          return L(
            s,
            o,
            jn(s, h),
            b
          );
        Vn(s, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, o !== null && o.tag === 6 ? (u(s, o.sibling), b = e(o, h), b.return = s, s = b) : (u(s, o), b = zi(h, s.mode, b), b.return = s, s = b), f(s)) : u(s, o);
    }
    return function(s, o, h, b) {
      try {
        Re = 0;
        var D = L(
          s,
          o,
          h,
          b
        );
        return Xa = null, D;
      } catch (U) {
        if (U === Ga || U === Xn) throw U;
        var k = Fl(29, U, null, s.mode);
        return k.lanes = b, k.return = s, k;
      } finally {
      }
    };
  }
  var oa = F0(!0), I0 = F0(!1), Au = !1;
  function pi(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function qi(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Du(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Mu(l, t, u) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (nl & 2) !== 0) {
      var e = a.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), a.pending = t, t = Rn(l), Y0(l, null, u), t;
    }
    return Un(l, a, t, u), Rn(l);
  }
  function He(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Go(l, u);
    }
  }
  function Yi(l, t) {
    var u = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, u === a)) {
      var e = null, n = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var f = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          n === null ? e = n = f : n = n.next = f, u = u.next;
        } while (u !== null);
        n === null ? e = n = t : n = n.next = t;
      } else e = n = t;
      u = {
        baseState: a.baseState,
        firstBaseUpdate: e,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = t : l.next = t, u.lastBaseUpdate = t;
  }
  var xi = !1;
  function pe() {
    if (xi) {
      var l = ja;
      if (l !== null) throw l;
    }
  }
  function qe(l, t, u, a) {
    xi = !1;
    var e = l.updateQueue;
    Au = !1;
    var n = e.firstBaseUpdate, f = e.lastBaseUpdate, i = e.shared.pending;
    if (i !== null) {
      e.shared.pending = null;
      var c = i, r = c.next;
      c.next = null, f === null ? n = r : f.next = r, f = c;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, i = S.lastBaseUpdate, i !== f && (i === null ? S.firstBaseUpdate = r : i.next = r, S.lastBaseUpdate = c));
    }
    if (n !== null) {
      var E = e.baseState;
      f = 0, S = r = c = null, i = n;
      do {
        var y = i.lane & -536870913, g = y !== i.lane;
        if (g ? (W & y) === y : (a & y) === y) {
          y !== 0 && y === na && (xi = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, M = i;
            y = t;
            var L = u;
            switch (M.tag) {
              case 1:
                if (O = M.payload, typeof O == "function") {
                  E = O.call(L, E, y);
                  break l;
                }
                E = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = M.payload, y = typeof O == "function" ? O.call(L, E, y) : O, y == null) break l;
                E = J({}, E, y);
                break l;
              case 2:
                Au = !0;
            }
          }
          y = i.callback, y !== null && (l.flags |= 64, g && (l.flags |= 8192), g = e.callbacks, g === null ? e.callbacks = [y] : g.push(y));
        } else
          g = {
            lane: y,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, S === null ? (r = S = g, c = E) : S = S.next = g, f |= y;
        if (i = i.next, i === null) {
          if (i = e.shared.pending, i === null)
            break;
          g = i, i = g.next, g.next = null, e.lastBaseUpdate = g, e.shared.pending = null;
        }
      } while (!0);
      S === null && (c = E), e.baseState = c, e.firstBaseUpdate = r, e.lastBaseUpdate = S, n === null && (e.shared.lanes = 0), Yu |= f, l.lanes = f, l.memoizedState = E;
    }
  }
  function P0(l, t) {
    if (typeof l != "function")
      throw Error(m(191, l));
    l.call(t);
  }
  function lv(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        P0(u[l], t);
  }
  var Cu = Gt(null), Ln = Gt(0);
  function tv(l, t) {
    l = ru, ml(Ln, l), ml(Cu, t), ru = l | t.baseLanes;
  }
  function Bi() {
    ml(Ln, ru), ml(Cu, Cu.current);
  }
  function ji() {
    ru = Ln.current, xl(Cu), xl(Ln);
  }
  var Gl = Gt(null), Ll = null;
  function Uu(l) {
    var t = l.alternate;
    ml(Xl, Xl.current & 1), ml(Gl, l), Ll === null && (t === null || Cu.current !== null || t.memoizedState !== null) && (Ll = l);
  }
  function Gi(l) {
    ml(Xl, Xl.current), ml(Gl, l), Ll === null && (Ll = l);
  }
  function uv(l) {
    l.tag === 22 ? (ml(Xl, Xl.current), ml(Gl, l), Ll === null && (Ll = l)) : Ru();
  }
  function Ru() {
    ml(Xl, Xl.current), ml(Gl, Gl.current);
  }
  function yt(l) {
    xl(Gl), Ll === l && (Ll = null), xl(Xl);
  }
  var Xl = Gt(0);
  function Ye(l, t) {
    ml(Gl, Gl.current), ml(Xl, t);
  }
  function Xi(l) {
    xl(Xl), xl(Gl), Ll === l && (Ll = null);
  }
  function Kn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || co(u) || oo(u)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var ou = 0, V = null, yl = null, Ol = null, Jn = !1, Qa = !1, va = !1, wn = 0, xe = 0, Za = null, Gd = 0;
  function Tl() {
    throw Error(m(321));
  }
  function Qi(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!vt(l[u], t[u])) return !1;
    return !0;
  }
  function Zi(l, t, u, a, e, n) {
    return ou = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = l === null || l.memoizedState === null ? Gv : Xv, va = !1, n = u(a, e), va = !1, Qa && (n = ev(
      t,
      u,
      a,
      e
    )), av(l), n;
  }
  function av(l) {
    C.H = lf;
    var t = yl !== null && yl.next !== null;
    if (ou = 0, Ol = yl = V = null, Jn = !1, xe = 0, Za = null, t) throw Error(m(300));
    l === null || Nl || (l = l.dependencies, l !== null && Bn(l) && (Nl = !0));
  }
  function ev(l, t, u, a) {
    V = l;
    var e = 0;
    do {
      if (Qa && (Za = null), xe = 0, Qa = !1, 25 <= e) throw Error(m(301));
      if (e += 1, Ol = yl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      C.H = wd, n = t(u, a);
    } while (Qa);
    return n;
  }
  function Xd() {
    var l = C.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Be(t) : t, l = l.useState()[0], (yl !== null ? yl.memoizedState : null) !== l && (V.flags |= 1024), t;
  }
  function Vi() {
    var l = wn !== 0;
    return wn = 0, l;
  }
  function Li(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Ki(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    ou = 0, Ol = yl = V = null, Qa = !1, xe = wn = 0, Za = null;
  }
  function Jl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ol === null ? V.memoizedState = Ol = l : Ol = Ol.next = l, Ol;
  }
  function zl() {
    if (yl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = yl.next;
    var t = Ol === null ? V.memoizedState : Ol.next;
    if (t !== null)
      Ol = t, yl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(m(467)) : Error(m(310));
      yl = l, l = {
        memoizedState: yl.memoizedState,
        baseState: yl.baseState,
        baseQueue: yl.baseQueue,
        queue: yl.queue,
        next: null
      }, Ol === null ? V.memoizedState = Ol = l : Ol = Ol.next = l;
    }
    return Ol;
  }
  function $n() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Be(l) {
    var t = xe;
    return xe += 1, Za === null && (Za = []), l = $0(Za, l, t), t = V, (Ol === null ? t.memoizedState : Ol.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? Gv : Xv), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Be(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Rl) return jl(l);
    }
    throw Error(m(438, String(l)));
  }
  function Ji(l) {
    var t = null, u = V.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var a = V.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = $n(), V.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), a = 0; a < l; a++)
        u[a] = wu;
    return t.index++, u;
  }
  function vu(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function kn(l) {
    var t = zl();
    return wi(t, yl, l);
  }
  function wi(l, t, u) {
    var a = l.queue;
    if (a === null) throw Error(m(311));
    a.lastRenderedReducer = u;
    var e = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (e !== null) {
        var f = e.next;
        e.next = n.next, n.next = f;
      }
      t.baseQueue = e = n, a.pending = null;
    }
    if (n = l.baseState, e === null) l.memoizedState = n;
    else {
      t = e.next;
      var i = f = null, c = null, r = t, S = !1;
      do {
        var E = r.lane & -536870913;
        if (E !== r.lane ? (W & E) === E : (ou & E) === E) {
          var y = r.revertLane;
          if (y === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }), E === na && (S = !0);
          else if ((ou & y) === y) {
            r = r.next, y === na && (S = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: r.revertLane,
              gesture: null,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, c === null ? (i = c = E, f = n) : c = c.next = E, V.lanes |= y, Yu |= y;
          E = r.action, va && u(n, E), n = r.hasEagerState ? r.eagerState : u(n, E);
        } else
          y = {
            lane: E,
            revertLane: r.revertLane,
            gesture: r.gesture,
            action: r.action,
            hasEagerState: r.hasEagerState,
            eagerState: r.eagerState,
            next: null
          }, c === null ? (i = c = y, f = n) : c = c.next = y, V.lanes |= E, Yu |= E;
        r = r.next;
      } while (r !== null && r !== t);
      if (c === null ? f = n : c.next = i, !vt(n, l.memoizedState) && (Nl = !0, S && (u = ja, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = f, l.baseQueue = c, a.lastRenderedState = n;
    }
    return e === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function $i(l) {
    var t = zl(), u = t.queue;
    if (u === null) throw Error(m(311));
    u.lastRenderedReducer = l;
    var a = u.dispatch, e = u.pending, n = t.memoizedState;
    if (e !== null) {
      u.pending = null;
      var f = e = e.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== e);
      vt(n, t.memoizedState) || (Nl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, a];
  }
  function nv(l, t, u) {
    var a = V, e = zl(), n = K;
    if (n) {
      if (u === void 0) throw Error(m(407));
      u = u();
    } else u = t();
    var f = !vt(
      (yl || e).memoizedState,
      u
    );
    if (f && (e.memoizedState = u, Nl = !0), e = e.queue, Fi(cv.bind(null, a, e, l), [
      l
    ]), l = e.getSnapshot !== t || f || Ol !== null && (Ol.memoizedState.tag & 1) !== 0, Va(
      l ? 9 : 8,
      { destroy: void 0 },
      iv.bind(null, a, e, u, t),
      null
    ), l) {
      if (a.flags |= 2048, rl === null) throw Error(m(349));
      n || (ou & 127) !== 0 || fv(a, t, u);
    }
    return u;
  }
  function fv(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = V.updateQueue, t === null ? (t = $n(), V.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function iv(l, t, u, a) {
    t.value = u, t.getSnapshot = a, ov(t) && vv(l);
  }
  function cv(l, t, u) {
    return u(function() {
      ov(t) && vv(l);
    });
  }
  function ov(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !vt(l, u);
    } catch {
      return !0;
    }
  }
  function vv(l) {
    var t = Pu(l, 2);
    t !== null && tt(t, l, 2);
  }
  function Wi(l) {
    var t = Jl();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), va) {
        Su(!0);
        try {
          u();
        } finally {
          Su(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vu,
      lastRenderedState: l
    }, t;
  }
  function yv(l, t, u, a) {
    return l.baseState = u, wi(
      l,
      yl,
      typeof a == "function" ? a : vu
    );
  }
  function Qd(l, t, u, a, e) {
    if (Pn(l)) throw Error(m(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: e,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          n.listeners.push(f);
        }
      };
      C.T !== null ? u(!0) : n.isTransition = !1, a(n), u = t.pending, u === null ? (n.next = t.pending = n, sv(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function sv(l, t) {
    var u = t.action, a = t.payload, e = l.state;
    if (t.isTransition) {
      var n = C.T, f = {};
      f.types = n !== null ? n.types : null, C.T = f;
      try {
        var i = u(e, a), c = C.S;
        c !== null && c(f, i), rv(l, t, i);
      } catch (r) {
        ki(l, t, r);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), C.T = n;
      }
    } else
      try {
        n = u(e, a), rv(l, t, n);
      } catch (r) {
        ki(l, t, r);
      }
  }
  function rv(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(a) {
        dv(l, t, a);
      },
      function(a) {
        return ki(l, t, a);
      }
    ) : dv(l, t, u);
  }
  function dv(l, t, u) {
    t.status = "fulfilled", t.value = u, mv(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, sv(l, u)));
  }
  function ki(l, t, u) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = u, mv(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function mv(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function hv(l, t) {
    return t;
  }
  function gv(l, t) {
    if (K) {
      var u = rl.formState;
      if (u !== null) {
        l: {
          var a = V;
          if (K) {
            if (hl) {
              t: {
                for (var e = hl, n = Nt; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = Dt(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                hl = Dt(
                  e.nextSibling
                ), a = e.data === "F!";
                break l;
              }
            }
            _u(a);
          }
          a = !1;
        }
        a && (t = u[0]);
      }
    }
    return u = Jl(), u.memoizedState = u.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: hv,
      lastRenderedState: t
    }, u.queue = a, u = xv.bind(
      null,
      V,
      a
    ), a.dispatch = u, a = Wi(!1), n = uc.bind(
      null,
      V,
      !1,
      a.queue
    ), a = Jl(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = e, u = Qd.bind(
      null,
      V,
      e,
      n,
      u
    ), e.dispatch = u, a.memoizedState = l, [t, u, !1];
  }
  function Sv(l) {
    var t = zl();
    return bv(t, yl, l);
  }
  function bv(l, t, u) {
    if (t = wi(
      l,
      t,
      hv
    )[0], l = kn(vu)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Be(t);
      } catch (f) {
        throw f === Ga ? Xn : f;
      }
    else a = t;
    t = zl();
    var e = t.queue, n = e.dispatch;
    return u !== t.memoizedState && (V.flags |= 2048, Va(
      9,
      { destroy: void 0 },
      Zd.bind(null, e, u),
      null
    )), [a, n, l];
  }
  function Zd(l, t) {
    l.action = t;
  }
  function Tv(l) {
    var t = zl(), u = yl;
    if (u !== null)
      return bv(t, u, l);
    zl(), t = t.memoizedState, u = zl();
    var a = u.queue.dispatch;
    return u.memoizedState = l, [t, a, !1];
  }
  function Va(l, t, u, a) {
    return l = { tag: l, create: u, deps: a, inst: t, next: null }, t = V.updateQueue, t === null && (t = $n(), V.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (a = u.next, u.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Ev() {
    return zl().memoizedState;
  }
  function Fn(l, t, u, a) {
    var e = Jl();
    V.flags |= l, e.memoizedState = Va(
      1 | t,
      { destroy: void 0 },
      u,
      a === void 0 ? null : a
    );
  }
  function In(l, t, u, a) {
    var e = zl();
    a = a === void 0 ? null : a;
    var n = e.memoizedState.inst;
    yl !== null && a !== null && Qi(a, yl.memoizedState.deps) ? e.memoizedState = Va(t, n, u, a) : (V.flags |= l, e.memoizedState = Va(
      1 | t,
      n,
      u,
      a
    ));
  }
  function zv(l, t) {
    Fn(8390656, 8, l, t);
  }
  function Fi(l, t) {
    In(2048, 8, l, t);
  }
  function Vd(l) {
    V.flags |= 4;
    var t = V.updateQueue;
    if (t === null)
      t = $n(), V.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function _v(l) {
    var t = zl().memoizedState;
    return Vd({ ref: t, nextImpl: l }), function() {
      if ((nl & 2) !== 0) throw Error(m(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ov(l, t) {
    return In(4, 2, l, t);
  }
  function Nv(l, t) {
    return In(4, 4, l, t);
  }
  function Av(l, t) {
    if (typeof t == "function") {
      l = l();
      var u = t(l);
      return function() {
        typeof u == "function" ? u() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Dv(l, t, u) {
    u = u != null ? u.concat([l]) : null, In(4, 4, Av.bind(null, t, l), u);
  }
  function Ii() {
  }
  function Mv(l, t) {
    var u = zl();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    return t !== null && Qi(t, a[1]) ? a[0] : (u.memoizedState = [l, t], l);
  }
  function Cv(l, t) {
    var u = zl();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    if (t !== null && Qi(t, a[1]))
      return a[0];
    if (a = l(), va) {
      Su(!0);
      try {
        l();
      } finally {
        Su(!1);
      }
    }
    return u.memoizedState = [a, t], a;
  }
  function Pi(l, t, u) {
    return u === void 0 || (ou & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = Gy(), V.lanes |= l, Yu |= l, u);
  }
  function Uv(l, t, u, a) {
    return vt(u, t) ? u : Cu.current !== null ? (l = Pi(l, u, a), vt(l, t) || (Nl = !0), l) : (ou & 106) === 0 || (ou & 1073741824) !== 0 && (W & 261930) === 0 ? (Nl = !0, l.memoizedState = u) : (l = Gy(), V.lanes |= l, Yu |= l, t);
  }
  function Rv(l, t, u, a, e) {
    var n = X.p;
    X.p = n !== 0 && 8 > n ? n : 8;
    var f = C.T, i = {};
    i.types = f !== null ? f.types : null, C.T = i, uc(l, !1, t, u);
    try {
      var c = e(), r = C.S;
      if (r !== null && r(i, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var S = jd(
          c,
          a
        );
        je(
          l,
          t,
          S,
          mt(l)
        );
      } else
        je(
          l,
          t,
          a,
          mt(l)
        );
    } catch (E) {
      je(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        mt()
      );
    } finally {
      X.p = n, f !== null && i.types !== null && (f.types = i.types), C.T = f;
    }
  }
  function Ld() {
  }
  function lc(l, t, u, a) {
    if (l.tag !== 5) throw Error(m(476));
    var e = Hv(l).queue;
    Rv(
      l,
      e,
      t,
      Pt,
      u === null ? Ld : function() {
        return pv(l), u(a);
      }
    );
  }
  function Hv(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Pt,
      baseState: Pt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: vu,
        lastRenderedState: Pt
      },
      next: null
    };
    var u = {};
    return t.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: vu,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function pv(l) {
    var t = Hv(l);
    t.next === null && (t = l.alternate.memoizedState), je(
      l,
      t.next.queue,
      {},
      mt()
    );
  }
  function tc() {
    return jl(ce);
  }
  function qv() {
    return zl().memoizedState;
  }
  function Yv() {
    return zl().memoizedState;
  }
  function Kd(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = mt();
          l = Du(u);
          var a = Mu(t, l, u);
          a !== null && (tt(a, t, u), He(a, t, u)), t = { cache: Ci() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Jd(l, t, u) {
    var a = mt();
    u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Bv(t, u) : (u = Ti(l, t, u, a), u !== null && (tt(u, l, a), jv(u, t, a)));
  }
  function xv(l, t, u) {
    var a = mt();
    je(l, t, u, a);
  }
  function je(l, t, u, a) {
    var e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pn(l)) Bv(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, i = n(f, u);
          if (e.hasEagerState = !0, e.eagerState = i, vt(i, f))
            return Un(l, t, e, 0), rl === null && Cn(), !1;
        } catch {
        } finally {
        }
      if (u = Ti(l, t, e, a), u !== null)
        return tt(u, l, a), jv(u, t, a), !0;
    }
    return !1;
  }
  function uc(l, t, u, a) {
    if (a = {
      lane: 2,
      revertLane: Jc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l)) {
      if (t) throw Error(m(479));
    } else
      t = Ti(
        l,
        u,
        a,
        2
      ), t !== null && tt(t, l, 2);
  }
  function Pn(l) {
    var t = l.alternate;
    return l === V || t !== null && t === V;
  }
  function Bv(l, t) {
    Qa = Jn = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function jv(l, t, u) {
    if ((u & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Go(l, u);
    }
  }
  var lf = {
    readContext: jl,
    use: Wn,
    useCallback: Tl,
    useContext: Tl,
    useEffect: Tl,
    useImperativeHandle: Tl,
    useLayoutEffect: Tl,
    useInsertionEffect: Tl,
    useMemo: Tl,
    useReducer: Tl,
    useRef: Tl,
    useState: Tl,
    useDebugValue: Tl,
    useDeferredValue: Tl,
    useTransition: Tl,
    useSyncExternalStore: Tl,
    useId: Tl,
    useHostTransitionStatus: Tl,
    useFormState: Tl,
    useActionState: Tl,
    useOptimistic: Tl,
    useMemoCache: Tl,
    useCacheRefresh: Tl,
    useEffectEvent: Tl
  }, Gv = {
    readContext: jl,
    use: Wn,
    useCallback: function(l, t) {
      return Jl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: jl,
    useEffect: zv,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, Fn(
        4194308,
        4,
        Av.bind(null, t, l),
        u
      );
    },
    useLayoutEffect: function(l, t) {
      return Fn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Fn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var u = Jl();
      t = t === void 0 ? null : t;
      var a = l();
      if (va) {
        Su(!0);
        try {
          l();
        } finally {
          Su(!1);
        }
      }
      return u.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, u) {
      var a = Jl();
      if (u !== void 0) {
        var e = u(t);
        if (va) {
          Su(!0);
          try {
            u(t);
          } finally {
            Su(!1);
          }
        }
      } else e = t;
      return a.memoizedState = a.baseState = e, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: e
      }, a.queue = l, l = l.dispatch = Jd.bind(
        null,
        V,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Jl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Wi(l);
      var t = l.queue, u = xv.bind(null, V, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = Jl();
      return Pi(u, l, t);
    },
    useTransition: function() {
      var l = Wi(!1);
      return l = Rv.bind(
        null,
        V,
        l.queue,
        !0,
        !1
      ), Jl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var a = V, e = Jl();
      if (K) {
        if (u === void 0)
          throw Error(m(407));
        u = u();
      } else {
        if (u = t(), rl === null)
          throw Error(m(349));
        (W & 127) !== 0 || fv(a, t, u);
      }
      e.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return e.queue = n, zv(cv.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Va(
        9,
        { destroy: void 0 },
        iv.bind(
          null,
          a,
          n,
          u,
          t
        ),
        null
      ), u;
    },
    useId: function() {
      var l = Jl(), t = rl.identifierPrefix;
      if (K) {
        var u = Vt, a = Zt;
        u = (a & ~(1 << 32 - ct(a) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = wn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = Gd++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: tc,
    useFormState: gv,
    useActionState: gv,
    useOptimistic: function(l) {
      var t = Jl();
      t.memoizedState = t.baseState = l;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = u, t = uc.bind(
        null,
        V,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: Ji,
    useCacheRefresh: function() {
      return Jl().memoizedState = Kd.bind(
        null,
        V
      );
    },
    useEffectEvent: function(l) {
      var t = Jl(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((nl & 2) !== 0)
          throw Error(m(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Xv = {
    readContext: jl,
    use: Wn,
    useCallback: Mv,
    useContext: jl,
    useEffect: Fi,
    useImperativeHandle: Dv,
    useInsertionEffect: Ov,
    useLayoutEffect: Nv,
    useMemo: Cv,
    useReducer: kn,
    useRef: Ev,
    useState: function() {
      return kn(vu);
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = zl();
      return Uv(
        u,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = kn(vu)[0], t = zl().memoizedState;
      return [
        typeof l == "boolean" ? l : Be(l),
        t
      ];
    },
    useSyncExternalStore: nv,
    useId: qv,
    useHostTransitionStatus: tc,
    useFormState: Sv,
    useActionState: Sv,
    useOptimistic: function(l, t) {
      var u = zl();
      return yv(u, yl, l, t);
    },
    useMemoCache: Ji,
    useCacheRefresh: Yv,
    useEffectEvent: _v
  }, wd = {
    readContext: jl,
    use: Wn,
    useCallback: Mv,
    useContext: jl,
    useEffect: Fi,
    useImperativeHandle: Dv,
    useInsertionEffect: Ov,
    useLayoutEffect: Nv,
    useMemo: Cv,
    useReducer: $i,
    useRef: Ev,
    useState: function() {
      return $i(vu);
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = zl();
      return yl === null ? Pi(u, l, t) : Uv(
        u,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $i(vu)[0], t = zl().memoizedState;
      return [
        typeof l == "boolean" ? l : Be(l),
        t
      ];
    },
    useSyncExternalStore: nv,
    useId: qv,
    useHostTransitionStatus: tc,
    useFormState: Tv,
    useActionState: Tv,
    useOptimistic: function(l, t) {
      var u = zl();
      return yl !== null ? yv(u, yl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: Ji,
    useCacheRefresh: Yv,
    useEffectEvent: _v
  };
  function ac(l, t, u, a) {
    t = l.memoizedState, u = u(a, t), u = u == null ? t : J({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var ec = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var a = mt(), e = Du(a);
      e.payload = t, u != null && (e.callback = u), t = Mu(l, e, a), t !== null && (tt(t, l, a), He(t, l, a));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var a = mt(), e = Du(a);
      e.tag = 1, e.payload = t, u != null && (e.callback = u), t = Mu(l, e, a), t !== null && (tt(t, l, a), He(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = mt(), a = Du(u);
      a.tag = 2, t != null && (a.callback = t), t = Mu(l, a, u), t !== null && (tt(t, l, u), He(t, l, u));
    }
  };
  function Qv(l, t, u, a, e, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, f) : t.prototype && t.prototype.isPureReactComponent ? !Oe(u, a) || !Oe(e, n) : !0;
  }
  function Zv(l, t, u, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, a), t.state !== l && ec.enqueueReplaceState(t, t.state, null);
  }
  function ya(l, t) {
    var u = t;
    if ("ref" in t) {
      u = {};
      for (var a in t)
        a !== "ref" && (u[a] = t[a]);
    }
    if (l = l.defaultProps) {
      u === t && (u = J({}, u));
      for (var e in l)
        u[e] === void 0 && (u[e] = l[e]);
    }
    return u;
  }
  function Vv(l) {
    Mn(l);
  }
  function Lv(l) {
    console.error(l);
  }
  function Kv(l) {
    Mn(l);
  }
  function tf(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Jv(l, t, u) {
    try {
      var a = l.onCaughtError;
      a(u.value, {
        componentStack: u.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function nc(l, t, u) {
    return u = Du(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      tf(l, t);
    }, u;
  }
  function wv(l) {
    return l = Du(l), l.tag = 3, l;
  }
  function $v(l, t, u, a) {
    var e = u.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = a.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        Jv(t, u, a);
      };
    }
    var f = u.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      Jv(t, u, a), typeof e != "function" && (xu === null ? xu = /* @__PURE__ */ new Set([this]) : xu.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function $d(l, t, u, a, e) {
    if (u.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = u.alternate, t !== null && aa(
        t,
        u,
        e,
        !0
      ), u = Gl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return Ll === null ? _f() : u.alternate === null && El === 0 && (El = 3), u.flags &= -257, u.flags |= 65536, u.lanes = e, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vc(l, a, e)), !1;
          case 22:
            return u.flags |= 65536, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : u.add(a)), Vc(l, a, e)), !1;
        }
        throw Error(m(435, u.tag));
      }
      return Vc(l, a, e), _f(), !1;
    }
    if (K)
      return t = Gl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, a !== Ni && (l = Error(m(422), { cause: a }), De(zt(l, u)))) : (a !== Ni && (t = Error(m(423), {
        cause: a
      }), De(
        zt(t, u)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, a = zt(a, u), e = nc(
        l.stateNode,
        a,
        e
      ), Yi(l, e), El !== 4 && (El = 2)), !1;
    var n = Error(m(520), { cause: a });
    if (n = zt(n, u), Je === null ? Je = [n] : Je.push(n), El !== 4 && (El = 2), t === null) return !0;
    a = zt(a, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = e & -e, u.lanes |= l, l = nc(u.stateNode, a, l), Yi(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (xu === null || !xu.has(n))))
            return u.flags |= 65536, e &= -e, u.lanes |= e, e = wv(e), $v(
              e,
              l,
              u,
              a
            ), Yi(u, e), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var fc = Error(m(461)), Nl = !1;
  function Cl(l, t, u, a) {
    t.child = l === null ? I0(t, null, u, a) : oa(
      t,
      l.child,
      u,
      a
    );
  }
  function Wv(l, t, u, a, e) {
    u = u.render;
    var n = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var i in a)
        i !== "ref" && (f[i] = a[i]);
    } else f = a;
    return ea(t), a = Zi(
      l,
      t,
      u,
      f,
      n,
      e
    ), i = Vi(), l !== null && !Nl ? (Li(l, t, e), yu(l, t, e)) : (K && i && qn(t), t.flags |= 1, Cl(l, t, a, e), t.child);
  }
  function kv(l, t, u, a, e) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !Ei(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, Fv(
        l,
        t,
        n,
        a,
        e
      )) : (l = Hn(
        u.type,
        null,
        a,
        t,
        t.mode,
        e
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !dc(l, e)) {
      var f = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : Oe, u(f, a) && l.ref === t.ref)
        return yu(l, t, e);
    }
    return t.flags |= 1, l = nu(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Fv(l, t, u, a, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Oe(n, a) && l.ref === t.ref)
        if (Nl = !1, t.pendingProps = a = n, dc(l, e))
          (l.flags & 131072) !== 0 && (Nl = !0);
        else
          return t.lanes = l.lanes, yu(l, t, e);
    }
    return ic(
      l,
      t,
      u,
      a,
      e
    );
  }
  function Iv(l, t, u, a) {
    var e = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | u : u, l !== null) {
          for (a = t.child = l.child, e = 0; a !== null; )
            e = e | a.lanes | a.childLanes, a = a.sibling;
          a = e & ~n;
        } else a = 0, t.child = null;
        return Pv(
          l,
          t,
          n,
          u,
          a
        );
      }
      if ((u & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? tv(t, n) : Bi(), uv(t);
      else
        return a = t.lanes = 536870912, Pv(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), tv(t, n), Ru(), t.memoizedState = null) : (l !== null && Gn(t, null), Bi(), Ru());
    return Cl(l, t, e, u), t.child;
  }
  function Ge(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Pv(l, t, u, a, e) {
    var n = Ri();
    return n = n === null ? null : { parent: _l._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Gn(t, null), Bi(), uv(t), l !== null && aa(l, t, a, !0), t.childLanes = e, null;
  }
  function uf(l, t) {
    return t = af(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ly(l, t, u) {
    return oa(t, l.child, null, u), l = uf(t, t.pendingProps), l.flags |= 2, yt(t), t.memoizedState = null, l;
  }
  function Wd(l, t, u) {
    var a = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (K) {
        if (a.mode === "hidden")
          return l = uf(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Ge(null, l);
        if (Gi(t), (l = hl) ? (l = As(
          l,
          Nt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Eu !== null ? { id: Zt, overflow: Vt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = B0(l), u.return = t, t.child = u, pl = t, hl = null)) : l = null, l === null) throw _u(t);
        return t.lanes = 536870912, null;
      }
      return uf(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (Gi(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = ly(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(m(558));
      else if (Nl || aa(l, t, u, !1), e = (u & l.childLanes) !== 0, Nl || e) {
        if (Cu.current === null) {
          if (a = rl, a !== null && (f = Xo(a, u), f !== 0 && f !== n.retryLane))
            throw n.retryLane = f, Pu(l, f), tt(a, l, f), fc;
          _f();
        }
        t = ly(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, hl = Dt(f.nextSibling), pl = t, K = !0, zu = null, Nt = !1, l !== null && X0(t, l), t = uf(t, a), t.flags |= 134221824;
      return t;
    }
    return l = nu(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function La(l, t) {
    var u = t.ref;
    if (u === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(m(284));
      (l === null || l.ref !== u) && (t.flags |= 4194816);
    }
  }
  function ic(l, t, u, a, e) {
    return ea(t), u = Zi(
      l,
      t,
      u,
      a,
      void 0,
      e
    ), a = Vi(), l !== null && !Nl ? (Li(l, t, e), yu(l, t, e)) : (K && a && qn(t), t.flags |= 1, Cl(l, t, u, e), t.child);
  }
  function ty(l, t, u, a, e, n) {
    return ea(t), t.updateQueue = null, u = ev(
      t,
      a,
      u,
      e
    ), av(l), a = Vi(), l !== null && !Nl ? (Li(l, t, n), yu(l, t, n)) : (K && a && qn(t), t.flags |= 1, Cl(l, t, u, n), t.child);
  }
  function uy(l, t, u, a, e) {
    if (ea(t), t.stateNode === null) {
      var n = qa, f = u.contextType;
      typeof f == "object" && f !== null && (n = jl(f)), n = new u(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ec, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, pi(t), f = u.contextType, n.context = typeof f == "object" && f !== null ? jl(f) : qa, n.state = t.memoizedState, f = u.getDerivedStateFromProps, typeof f == "function" && (ac(
        t,
        u,
        f,
        a
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && ec.enqueueReplaceState(n, n.state, null), qe(t, a, n, e), pe(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, c = ya(u, i);
      n.props = c;
      var r = n.context, S = u.contextType;
      f = qa, typeof S == "object" && S !== null && (f = jl(S));
      var E = u.getDerivedStateFromProps;
      S = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || r !== f) && Zv(
        t,
        n,
        a,
        f
      ), Au = !1;
      var y = t.memoizedState;
      n.state = y, qe(t, a, n, e), pe(), r = t.memoizedState, i || y !== r || Au ? (typeof E == "function" && (ac(
        t,
        u,
        E,
        a
      ), r = t.memoizedState), (c = Au || Qv(
        t,
        u,
        c,
        a,
        y,
        r,
        f
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = r), n.props = a, n.state = r, n.context = f, a = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, qi(l, t), f = t.memoizedProps, S = ya(u, f), n.props = S, E = t.pendingProps, y = n.context, r = u.contextType, c = qa, typeof r == "object" && r !== null && (c = jl(r)), i = u.getDerivedStateFromProps, (r = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== E || y !== c) && Zv(
        t,
        n,
        a,
        c
      ), Au = !1, y = t.memoizedState, n.state = y, qe(t, a, n, e), pe();
      var g = t.memoizedState;
      f !== E || y !== g || Au || l !== null && l.dependencies !== null && Bn(l.dependencies) ? (typeof i == "function" && (ac(
        t,
        u,
        i,
        a
      ), g = t.memoizedState), (S = Au || Qv(
        t,
        u,
        S,
        a,
        y,
        g,
        c
      ) || l !== null && l.dependencies !== null && Bn(l.dependencies)) ? (r || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = c, a = S) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, La(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, u = a && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = oa(
      t,
      l.child,
      null,
      e
    ), t.child = oa(
      t,
      null,
      u,
      e
    )) : Cl(l, t, u, e), t.memoizedState = n.state, l = t.child) : l = yu(
      l,
      t,
      e
    ), l;
  }
  function ay(l, t, u, a) {
    return ta(), t.flags |= 256, Cl(l, t, u, a), t.child;
  }
  var cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function oc(l) {
    return { baseLanes: l, cachePool: J0() };
  }
  function vc(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= dt), l;
  }
  function ey(l, t, u) {
    var a = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Xl.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (K) {
        if (e ? Uu(t) : Ru(), (l = hl) ? (l = As(
          l,
          Nt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Eu !== null ? { id: Zt, overflow: Vt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = B0(l), u.return = t, t.child = u, pl = t, hl = null)) : l = null, l === null) throw _u(t);
        return oo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, e ? (Ru(), e = t.mode, n = af(
        { mode: "hidden", children: n },
        e
      ), a = la(
        a,
        e,
        u,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = oc(u), a.childLanes = vc(
        l,
        f,
        u
      ), t.memoizedState = cc, Ge(null, a)) : (Uu(t), yc(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (c !== null)
        return kd(
          l,
          t,
          n,
          f,
          a,
          c,
          i,
          u
        );
    }
    return e ? (Ru(), e = a.fallback, n = t.mode, i = l.child, c = i.sibling, a = nu(i, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = i.subtreeFlags & 1206910976, c !== null ? e = nu(c, e) : (e = la(
      e,
      n,
      u,
      null
    ), e.flags |= 2), e.return = t, a.return = t, a.sibling = e, t.child = a, Ge(null, a), a = t.child, e = l.child.memoizedState, e === null ? e = oc(u) : (n = e.cachePool, n !== null ? (i = _l._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = J0(), e = {
      baseLanes: e.baseLanes | u,
      cachePool: n
    }), a.memoizedState = e, a.childLanes = vc(
      l,
      f,
      u
    ), t.memoizedState = cc, Ge(l.child, a)) : (Uu(t), u = l.child, l = u.sibling, u = nu(u, {
      mode: "visible",
      children: a.children
    }), u.return = t, u.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function yc(l, t) {
    return t = af(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function af(l, t) {
    return l = Fl(22, l, null, t), l.lanes = 0, l;
  }
  function ef(l, t, u) {
    return oa(t, l.child, null, u), l = yc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function kd(l, t, u, a, e, n, f, i) {
    if (u)
      return t.flags & 256 ? (Uu(t), t.flags &= -257, ef(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (Ru(), t.child = l.child, t.flags |= 128, null) : (Ru(), n = e.fallback, f = t.mode, e = af(
        { mode: "visible", children: e.children },
        f
      ), n = la(
        n,
        f,
        i,
        null
      ), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, oa(t, l.child, null, i), e = t.child, e.memoizedState = oc(i), e.childLanes = vc(
        l,
        a,
        i
      ), t.memoizedState = cc, Ge(null, e));
    if (Uu(t), oo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var c = a.dgst;
      return a = c, a !== "" && (e = Error(m(419)), e.stack = "", e.digest = a, De({ value: e, source: null, stack: null })), ef(
        l,
        t,
        i
      );
    }
    if (Nl || aa(l, t, i, !1), a = (i & l.childLanes) !== 0, Nl || a) {
      if (Cu.current !== null)
        return ef(
          l,
          t,
          i
        );
      if (a = rl, a !== null && (e = Xo(
        a,
        i
      ), e !== 0 && e !== f.retryLane))
        throw f.retryLane = e, Pu(l, e), tt(a, l, e), fc;
      return co(n) || _f(), ef(
        l,
        t,
        i
      );
    }
    return co(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, hl = Dt(n.nextSibling), pl = t, K = !0, zu = null, Nt = !1, l !== null && X0(t, l), t = yc(
      t,
      e.children
    ), t.flags |= 134221824, t);
  }
  function ny(l, t, u) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), xn(l.return, t, u);
  }
  function fy(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Kn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function nf(l, t, u, a, e, n) {
    var f = l.memoizedState;
    f === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: u,
      tailMode: e,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = u, f.tailMode = e, f.treeForkCount = n);
  }
  function sc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function rc(l, t, u) {
    var a = t.pendingProps, e = a.revealOrder, n = a.tail;
    a = a.children;
    var f = Xl.current;
    if (t.flags & 128)
      return Ye(t, f), null;
    var i = (f & 2) !== 0;
    if (i ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Ye(t, f), e === "backwards" && l !== null ? (sc(l), Cl(l, t, a, u), sc(l)) : Cl(l, t, a, u), a = K ? Ae : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ny(l, u, t);
        else if (l.tag === 19)
          ny(l, u, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (e) {
      case "backwards":
        u = fy(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null, sc(t)), nf(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (u = null, e = t.child, t.child = null; e !== null; ) {
          if (l = e.alternate, l !== null && Kn(l) === null) {
            t.child = e;
            break;
          }
          l = e.sibling, e.sibling = u, u = e, e = l;
        }
        nf(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "together":
        nf(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        u = fy(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null), nf(
          t,
          !1,
          e,
          u,
          n,
          a
        );
    }
    return t.child;
  }
  function iy(l, t, u) {
    var a = t.pendingProps;
    return Ou(t, t.type, a.value), Cl(l, t, a.children, u), t.child;
  }
  function yu(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), Yu |= t.lanes, (u & t.childLanes) === 0)
      if (l !== null) {
        if (aa(
          l,
          t,
          u,
          !1
        ), (u & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(m(153));
    if (t.child !== null) {
      for (l = t.child, u = nu(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = nu(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function dc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Bn(l)));
  }
  function Fd(l, t, u) {
    switch (t.tag) {
      case 3:
        vn(t, t.stateNode.containerInfo), Ou(t, _l, l.memoizedState.cache), ta();
        break;
      case 27:
      case 5:
        Qf(t);
        break;
      case 4:
        vn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ou(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gi(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Uu(t), t.flags |= 128, null;
          a = aa(
            l,
            t,
            u,
            !1
          );
          var e = t.child.childLanes;
          return a || (u & e) !== 0 ? ey(l, t, u) : (Uu(t), l = yu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        Uu(t);
        break;
      case 19:
        if (t.flags & 128)
          return rc(
            l,
            t,
            u
          );
        if (e = (l.flags & 128) !== 0, a = (u & t.childLanes) !== 0, a || (aa(
          l,
          t,
          u,
          !1
        ), a = (u & t.childLanes) !== 0), e) {
          if (a)
            return rc(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), Ye(t, Xl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Iv(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Ou(t, _l, l.memoizedState.cache);
    }
    return yu(l, t, u);
  }
  function cy(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Nl = !0;
      else {
        if (!dc(l, u) && (t.flags & 128) === 0)
          return Nl = !1, Fd(
            l,
            t,
            u
          );
        Nl = (l.flags & 131072) !== 0;
      }
    else
      Nl = !1, K && (t.flags & 1048576) !== 0 && G0(t, Ae, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = ia(t.elementType), t.type = l, typeof l == "function")
            Ei(l) ? (a = ya(l, a), t.tag = 1, t = uy(
              null,
              t,
              l,
              a,
              u
            )) : (t.tag = 0, t = ic(
              null,
              t,
              l,
              a,
              u
            ));
          else {
            if (l != null) {
              var e = l.$$typeof;
              if (e === N) {
                t.tag = 11, t = Wv(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === sl) {
                t.tag = 14, t = kv(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === Rl) {
                t.tag = 10, t.type = l, t = iy(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = tl(l) || l, Error(m(306, t, ""));
          }
        }
        return t;
      case 0:
        return ic(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 1:
        return a = t.type, e = ya(
          a,
          t.pendingProps
        ), uy(
          l,
          t,
          a,
          e,
          u
        );
      case 3:
        l: {
          if (vn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(m(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, qi(l, t), qe(t, a, null, u);
          var f = t.memoizedState;
          if (a = f.cache, Ou(t, _l, a), a !== n.cache && Mi(
            t,
            [_l],
            u,
            !0
          ), pe(), a = f.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ay(
                l,
                t,
                a,
                u
              );
              break l;
            } else if (a !== e) {
              e = zt(
                Error(m(424)),
                t
              ), De(e), t = ay(
                l,
                t,
                a,
                u
              );
              break l;
            } else {
              switch (l = t.stateNode.containerInfo, l.nodeType) {
                case 9:
                  l = l.body;
                  break;
                default:
                  l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
              }
              for (hl = Dt(l.firstChild), pl = t, K = !0, zu = null, Nt = !0, u = I0(
                t,
                null,
                a,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
            }
          else {
            if (ta(), a === e) {
              t = yu(
                l,
                t,
                u
              );
              break l;
            }
            Cl(l, t, a, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return La(l, t), l === null ? (u = ps(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : K || (t.stateNode = ss(
          t.type,
          t.pendingProps,
          hu.current,
          t
        )) : t.memoizedState = ps(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qf(t), l === null && K && (a = t.stateNode = Cs(
          t.type,
          t.pendingProps,
          hu.current
        ), pl = t, Nt = !0, e = hl, Gu(t.type) ? (vo = e, hl = Dt(a.firstChild)) : hl = e), Cl(
          l,
          t,
          t.pendingProps.children,
          u
        ), La(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && K && ((e = a = hl) && (a = Km(
          a,
          t.type,
          t.pendingProps,
          Nt
        ), a !== null ? (t.stateNode = a, pl = t, hl = Dt(a.firstChild), Nt = !1, e = !0) : e = !1), e || _u(t)), Qf(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, a = n.children, to(e, n) ? a = null : f !== null && to(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = Zi(
          l,
          t,
          Xd,
          null,
          null,
          u
        ), ce._currentValue = e), La(l, t), Cl(l, t, a, u), t.child;
      case 6:
        return l === null && K && ((l = u = hl) && (u = Jm(
          u,
          t.pendingProps,
          Nt
        ), u !== null ? (t.stateNode = u, pl = t, hl = null, l = !0) : l = !1), l || _u(t)), null;
      case 13:
        return ey(l, t, u);
      case 4:
        return vn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = oa(
          t,
          null,
          a,
          u
        ) : Cl(l, t, a, u), t.child;
      case 11:
        return Wv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return a = t.pendingProps, La(l, t), Cl(l, t, a, u), t.child;
      case 8:
        return Cl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return Cl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return iy(l, t, u);
      case 9:
        return e = t.type._context, a = t.pendingProps.children, ea(t), e = jl(e), a = a(e), t.flags |= 1, Cl(l, t, a, u), t.child;
      case 14:
        return kv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return Fv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return rc(l, t, u);
      case 31:
        return Wd(l, t, u);
      case 22:
        return Iv(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return ea(t), a = jl(_l), l === null ? (e = Ri(), e === null && (e = rl, n = Ci(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= u), e = n), t.memoizedState = { parent: a, cache: e }, pi(t), Ou(t, _l, e)) : ((l.lanes & u) !== 0 && (qi(l, t), qe(t, null, null, u), pe()), e = l.memoizedState, n = t.memoizedState, e.parent !== a ? (e = { parent: a, cache: a }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), Ou(t, _l, a)) : (a = n.cache, Ou(t, _l, a), a !== e.cache && Mi(
          t,
          [_l],
          u,
          !0
        ))), Cl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : K && qn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : La(l, t), Cl(l, t, a.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(m(156, t.tag));
  }
  function su(l) {
    l.flags |= 4;
  }
  function mc(l, t, u, a, e) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? Bs(t, a) : Bs(t, a) && (a.src !== u.src || a.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Vy()) l.flags |= 8192;
        else
          throw ca = Qn, Hi;
    } else l.flags &= -16777217;
  }
  function oy(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !js(t))
      if (Vy()) l.flags |= 8192;
      else
        throw ca = Qn, Hi;
  }
  function ff(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Bo() : 536870912, l.lanes |= t, Wa |= t);
  }
  function Xe(l, t) {
    if (!K)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var u = l.tail, a = null; u !== null; )
            u.alternate !== null && (a = u), u = u.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, u = null; t !== null; )
            t.alternate !== null && (u = t), t = t.sibling;
          u === null ? l.tail = null : u.sibling = null;
      }
  }
  function gl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, a = 0;
    if (t)
      for (var e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags & 1206910976, a |= e.flags & 1206910976, e.return = l, e = e.sibling;
    else
      for (e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags, a |= e.flags, e.return = l, e = e.sibling;
    return l.subtreeFlags |= a, l.childLanes = u, t;
  }
  function Id(l, t, u) {
    var a = t.pendingProps;
    switch (Oi(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return gl(t), null;
      case 1:
        return gl(t), null;
      case 3:
        return u = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), cu(_l), Ea(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (Ba(t) ? su(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ai())), gl(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? (su(t), n !== null ? (gl(t), oy(t, n)) : (gl(t), mc(
          t,
          e,
          null,
          a,
          u
        ))) : n ? n !== l.memoizedState ? (su(t), gl(t), oy(t, n)) : (gl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && su(t), gl(t), mc(
          t,
          e,
          l,
          a,
          u
        )), null;
      case 27:
        if (yn(t), u = hu.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && su(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return gl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Xt.current, Ba(t) ? Q0(t) : (l = Cs(e, a, u), t.stateNode = l, su(t));
        }
        return gl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (yn(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && su(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return gl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Xt.current, Ba(t))
            Q0(t);
          else {
            var f = Fe(
              hu.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  e
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  e
                );
                break;
              default:
                switch (e) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      e
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? f.createElement(e, { is: a.is }) : f.createElement(e);
                }
            }
            n[Bl] = t, n[kl] = a;
            l: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                n.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break l;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break l;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = n;
            l: switch (Zl(n, e, a), e) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && su(t);
          }
        }
        return gl(t), t.subtreeFlags &= -33554433, mc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          u
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && su(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(m(166));
          if (l = hu.current, Ba(t)) {
            if (l = t.stateNode, u = t.memoizedProps, a = null, e = pl, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  a = e.memoizedProps;
              }
            l[Bl] = t, l = !!(l.nodeValue === u || a !== null && a.suppressHydrationWarning === !0 || cs(l.nodeValue, u)), l || _u(t, !0);
          } else
            l = Fe(l).createTextNode(
              a
            ), l[Bl] = t, t.stateNode = l;
        }
        return gl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ba(t), u !== null) {
            if (l === null) {
              if (!a) throw Error(m(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(557));
              l[Bl] = t;
            } else
              ta(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            gl(t), l = !1;
          } else
            u = Ai(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (yt(t), t) : (yt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(m(558));
        }
        return gl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = Ba(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(m(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(m(317));
              e[Bl] = t;
            } else
              ta(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            gl(t), e = !1;
          } else
            e = Ai(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (yt(t), t) : (yt(t), null);
        }
        return yt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = a !== null, l = l !== null && l.memoizedState !== null, u && (a = t.child, e = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (e = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== e && (a.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), ff(t, t.updateQueue), gl(t), null);
      case 4:
        return Ea(), l === null && kc(t.stateNode.containerInfo), t.flags |= 67108864, gl(t), null;
      case 10:
        return cu(t.type), gl(t), null;
      case 19:
        if (Xi(t), a = t.memoizedState, a === null) return gl(t), null;
        if (e = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (e) Xe(a, !1);
          else {
            if (El !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Xe(a, !1), l = n.updateQueue, t.updateQueue = l, ff(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    x0(u, l), u = u.sibling;
                  return Ye(
                    t,
                    Xl.current & 1 | 2
                  ), K && fu(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ft() > bf && (t.flags |= 128, e = !0, Xe(a, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, ff(t, l), Xe(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !K)
                return gl(t), null;
            } else
              2 * ft() - a.renderingStartTime > bf && u !== 536870912 && (t.flags |= 128, e = !0, Xe(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (u = l; u !== null; ) {
              if (u.alternate !== null) {
                u = !1;
                break l;
              }
              u = u.sibling;
            }
            u = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ft(), l.sibling = null, n = Xl.current, n = e ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !u || K ? Ye(t, n) : (u = n, ml(Gl, t), ml(Xl, u), Ll === null && (Ll = t)), K && fu(t, a.treeForkCount), l;
        }
        return gl(t), null;
      case 22:
      case 23:
        return yt(t), ji(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (gl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : gl(t), u = t.updateQueue, u !== null && ff(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== u && (t.flags |= 2048), l !== null && xl(fa), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), cu(_l), gl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, gl(t), null;
    }
    throw Error(m(156, t.tag));
  }
  function Pd(l, t) {
    switch (Oi(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return cu(_l), Ea(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return yn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (yt(t), t.alternate === null)
            throw Error(m(340));
          ta();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (yt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(m(340));
          ta();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xi(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ea(), null;
      case 10:
        return cu(t.type), null;
      case 22:
      case 23:
        return yt(t), ji(), l !== null && xl(fa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return cu(_l), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vy(l, t) {
    switch (Oi(t), t.tag) {
      case 3:
        cu(_l), Ea();
        break;
      case 26:
      case 27:
      case 5:
        yn(t);
        break;
      case 4:
        Ea();
        break;
      case 31:
        t.memoizedState !== null && yt(t);
        break;
      case 13:
        yt(t);
        break;
      case 19:
        Xi(t);
        break;
      case 10:
        cu(t.type);
        break;
      case 22:
      case 23:
        yt(t), ji(), l !== null && xl(fa);
        break;
      case 24:
        cu(_l);
    }
  }
  function Qe(l, t) {
    try {
      var u = t.updateQueue, a = u !== null ? u.lastEffect : null;
      if (a !== null) {
        var e = a.next;
        u = e;
        do {
          if ((u.tag & l) === l) {
            a = void 0;
            var n = u.create, f = u.inst;
            a = n(), f.destroy = a;
          }
          u = u.next;
        } while (u !== e);
      }
    } catch (i) {
      ol(t, t.return, i);
    }
  }
  function Hu(l, t, u) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var f = a.inst, i = f.destroy;
            if (i !== void 0) {
              f.destroy = void 0, e = t;
              var c = u, r = i;
              try {
                r();
              } catch (S) {
                ol(
                  e,
                  c,
                  S
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (S) {
      ol(t, t.return, S);
    }
  }
  function yy(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        lv(t, u);
      } catch (a) {
        ol(l, l.return, a);
      }
    }
  }
  function sy(l, t, u) {
    u.props = ya(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (a) {
      ol(l, t, a);
    }
  }
  function Lt(l, t) {
    try {
      var u = l.ref;
      if (u !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var e = l.stateNode, n = au(l.memoizedProps, e);
            (e.ref === null || e.ref.name !== n) && (e.ref = bs(n)), a = e.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var f = new ht(l);
              T(
                l.child,
                !1,
                Vm,
                f,
                void 0,
                void 0
              ), l.stateNode = f;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(a) : u.current = a;
      }
    } catch (i) {
      ol(l, t, i);
    }
  }
  function Ql(l, t) {
    var u = l.ref, a = l.refCleanup;
    if (u !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (e) {
          ol(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (e) {
          ol(l, t, e);
        }
      else u.current = null;
  }
  function cf(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        Ns(
          l.stateNode,
          t[u]
        );
  }
  function ry(l) {
    for (var t = l.return; t !== null && (gc(t) && Ns(l.stateNode, t.stateNode), !hc(t)); )
      t = t.return;
  }
  function Ze(l) {
    for (var t = l.return; t !== null && (gc(t) && Lm(l.stateNode, t.stateNode), !hc(t)); )
      t = t.return;
  }
  function hc(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function gc(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Sc(l) {
    var t = l.type, u = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && a.focus();
          break l;
        case "img":
          u.src ? a.src = u.src : u.srcSet && (a.srcset = u.srcSet);
      }
    } catch (e) {
      ol(l, l.return, e);
    }
  }
  function bc(l, t, u) {
    try {
      var a = l.stateNode;
      Nm(a, l.type, u, t), a[kl] = t;
    } catch (e) {
      ol(l, l.return, e);
    }
  }
  function dy(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Gu(l.type) || l.tag === 4;
  }
  function Tc(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || dy(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Gu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Ec(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(e, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(e), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Qt)), cf(l, a), ul = !0;
    else if (e !== 4 && (e === 27 && (cf(l, a), a = null, Gu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (Ec(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        Ec(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function of(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? u.insertBefore(e, t) : u.appendChild(e), cf(l, a), ul = !0;
    else if (e !== 4 && (e === 27 && (cf(l, a), a = null, Gu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (of(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        of(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function my(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var a = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      Zl(t, a, u), t[Bl] = l, t[kl] = u;
    } catch (n) {
      ol(l, l.return, n);
    }
  }
  var vf = !1, st = null;
  function hy(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (vf = !0);
  }
  var Kt = null;
  function gy() {
    var l = Kt;
    return Kt = null, l;
  }
  var Il = 0;
  function Ka(l, t, u, a, e) {
    return Il = 0, Sy(
      l.child,
      t,
      u,
      a,
      e
    );
  }
  function Sy(l, t, u, a, e) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (a !== null) {
          var i = eo(f);
          a.push(i), i.view && (n = !0);
        } else
          n || eo(f).view && (n = !0);
        vf = !0, gs(
          f,
          Il === 0 ? t : t + "_" + Il,
          u
        ), Il++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || Sy(
        l.child,
        t,
        u,
        a,
        e
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Jt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? Ss(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Jt(
        l.child,
        t
      )), l = l.sibling;
  }
  function yf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (yf(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(m(544));
          var u = t.name;
          t = eu(t.default, t.share), t !== "none" && (Ka(
            l,
            u,
            t,
            null,
            !1
          ) || Jt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function zc(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, a = l.memoizedProps, e = au(a, u), n = eu(
        a.default,
        u.paired ? a.share : a.enter
      );
      n !== "none" ? Ka(l, e, n, null, !1) ? (yf(l), u.paired || t || Pa(l, a.onEnter)) : Jt(l.child, !1) : yf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zc(l, t), l = l.sibling;
    else yf(l);
  }
  function _c(l) {
    if (st !== null && st.size !== 0) {
      var t = st;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var u = l.memoizedProps, a = u.name;
              if (a != null && a !== "auto") {
                var e = t.get(a);
                if (e !== void 0) {
                  var n = eu(
                    u.default,
                    u.share
                  );
                  if (n !== "none" && (Ka(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, e.paired = n, n.paired = e, Pa(l, u.onShare)) : Jt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            _c(l);
          }
          l = l.sibling;
        }
    }
  }
  function Oc(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = au(t, l.stateNode), a = st !== null ? st.get(u) : void 0, e = eu(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      e !== "none" && (Ka(l, u, e, null, !1) ? a !== void 0 ? (e = l.stateNode, a.paired = e, e.paired = a, st.delete(u), Pa(l, t.onShare)) : Pa(l, t.onExit) : Jt(l.child, !1)), st !== null && _c(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Oc(l), l = l.sibling;
    else
      st !== null && _c(l);
  }
  function by(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = au(t, l.stateNode);
        t = eu(t.default, t.update), l.flags &= -5, t !== "none" && Ka(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && by(l);
      l = l.sibling;
    }
  }
  function Nc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Jt(l.child, !1));
          }
          Nc(l);
        }
        l = l.sibling;
      }
  }
  function sf(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Jt(l.child, !1), Nc(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        sf(l), l = l.sibling;
    else Nc(l);
  }
  function Ty(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Jt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Ty(l), l = l.sibling;
  }
  function Ac(l, t, u, a, e, n, f) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && Il < n.length) {
          var r = n[Il], S = eo(c);
          (r.view || S.view) && (i = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (S.clip) E = !0;
            else {
              E = r.rect;
              var y = S.rect;
              E = E.y !== y.y || E.x !== y.x || E.height !== y.height || E.width !== y.width;
            }
          E && (l.flags |= 4), S.abs ? S = !r.abs : (r = r.rect, S = S.rect, S = r.height !== S.height || r.width !== S.width), S && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && gs(
          c,
          Il === 0 ? u : u + "_" + Il,
          e
        ), i && (l.flags & 4) !== 0 || (Kt === null && (Kt = []), Kt.push(
          c,
          Il === 0 ? a : a + "_" + Il,
          t.memoizedProps
        )), Il++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : Ac(
        l,
        t.child,
        u,
        a,
        e,
        n,
        f
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Ey(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, a = l.stateNode, e = au(u, a), n = eu(u.default, u.update), f;
        f = l.memoizedState, l.memoizedState = null, a = l;
        var i = l.child;
        Il = 0, e = Ac(
          a,
          i,
          e,
          e,
          n,
          f,
          !1
        ), (l.flags & 4) !== 0 && e && Pa(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ey(l);
      l = l.sibling;
    }
  }
  var ql = !1, il = !1, wt = !1, Dc = !1, zy = typeof WeakSet == "function" ? WeakSet : Set, Yl = null, $t = !1, Ve = !1, rf = !1, Mc = !1;
  function lm(l, t, u) {
    if (l = l.containerInfo, Pc = oe, l = A0(l), di(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var e = a.getSelection && a.getSelection();
          if (e && e.rangeCount !== 0) {
            a = e.anchorNode;
            var n = e.anchorOffset, f = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break l;
            }
            var i = 0, c = -1, r = -1, S = 0, E = 0, y = l, g = null;
            t: for (; ; ) {
              for (var O; y !== a || n !== 0 && y.nodeType !== 3 || (c = i + n), y !== f || e !== 0 && y.nodeType !== 3 || (r = i + e), y.nodeType === 3 && (i += y.nodeValue.length), (O = y.firstChild) !== null; )
                g = y, y = O;
              for (; ; ) {
                if (y === l) break t;
                if (g === a && ++S === n && (c = i), g === f && ++E === e && (r = i), (O = y.nextSibling) !== null) break;
                y = g, g = y.parentNode;
              }
              y = O;
            }
            a = c === -1 || r === -1 ? null : { start: c, end: r };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (lo = { focusedElem: l, selectionRange: a }, oe = !1, u = (u & 335544064) === u, Yl = t, t = u ? 9270 : 1024; Yl !== null; ) {
      if (l = Yl, u && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          u && Oc(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && hy(l), df(u);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && u && Oc(a), df(u);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            u && hy(l), df(u);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Yl = a) : (u && by(l), df(u));
      }
    }
    st = null;
  }
  function df(l) {
    for (; Yl !== null; ) {
      var t = Yl, u = l, a = t.alternate, e = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((e & 1024) !== 0 && a !== null) {
            u = void 0, e = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var f = ya(
                t.type,
                e
              );
              u = n.getSnapshotBeforeUpdate(
                f,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (i) {
              ol(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((e & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, u = a.nodeType, u === 9)
              io(a);
            else if (u === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  io(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          u && a !== null && (u = au(
            a.memoizedProps,
            a.stateNode
          ), e = t.memoizedProps, e = eu(e.default, e.update), e !== "none" && Ka(
            a,
            u,
            e,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((e & 1024) !== 0) throw Error(m(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Yl = a;
        break;
      }
      Yl = t.return;
    }
  }
  function _y(l, t, u) {
    var a = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        Wt(l, u), a & 4 && Qe(5, u);
        break;
      case 1:
        if (Wt(l, u), a & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (f) {
              ol(u, u.return, f);
            }
          else {
            var e = ya(
              u.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                e,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              ol(
                u,
                u.return,
                f
              );
            }
          }
        a & 64 && yy(u), a & 512 && Lt(u, u.return);
        break;
      case 3:
        if (Wt(l, u), a & 64 && (l = u.updateQueue, l !== null)) {
          if (t = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                t = u.child.stateNode;
                break;
              case 1:
                t = u.child.stateNode;
            }
          try {
            lv(l, t);
          } catch (f) {
            ol(u, u.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && my(u);
      case 26:
      case 5:
        Wt(l, u), t === null && a & 4 && Sc(u), a & 512 && Lt(u, u.return);
        break;
      case 12:
        Wt(l, u);
        break;
      case 31:
        Wt(l, u), a & 4 && Dy(l, u);
        break;
      case 13:
        Wt(l, u), a & 4 && My(l, u), a & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = sm.bind(
          null,
          u
        ), wm(l, u))));
        break;
      case 22:
        if (a = u.memoizedState !== null || ql, !a) {
          var n = t !== null && t.memoizedState !== null || il;
          t = ql, e = il, ql = a, (il = n) && !e ? (a = 2, (u.subtreeFlags & 8772) !== 0 && (a |= 1), pt(
            l,
            u,
            a
          )) : Wt(l, u), ql = t, il = e;
        }
        break;
      case 30:
        Wt(l, u), a & 512 && Lt(u, u.return);
        break;
      case 7:
        a & 512 && Lt(u, u.return);
      default:
        Wt(l, u);
    }
  }
  function Cc(l, t) {
    for (l = l.child; l !== null; )
      Oy(l, t), l = l.sibling;
  }
  function Oy(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var u = l.stateNode;
          if (t) {
            var a = u.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var e = l.stateNode, n = l.memoizedProps.style, f = n != null && n.hasOwnProperty("display") ? n.display : null;
            e.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (c) {
          ol(l, l.return, c);
        }
        Uc(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ul = !0;
        } catch (c) {
          ol(l, l.return, c);
        }
        break;
      case 18:
        try {
          var i = l.stateNode;
          t ? hs(i, !0) : hs(l.stateNode, !1);
        } catch (c) {
          ol(l, l.return, c);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Cc(l, t);
        break;
      default:
        Cc(l, t);
    }
  }
  function Uc(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var u = l, a = t;
          switch (u.tag) {
            case 4:
              Oy(u, a);
              break l;
            case 22:
              u.memoizedState === null && Uc(u, a);
              break l;
            default:
              Uc(u, a);
          }
        }
        l = l.sibling;
      }
  }
  function Ny(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Ny(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Sl = null, Pl = !1;
  function Rt(l, t, u) {
    for (u = u.child; u !== null; )
      Ay(l, t, u), u = u.sibling;
  }
  function Ay(l, t, u) {
    if (it && typeof it.onCommitFiberUnmount == "function")
      try {
        it.onCommitFiberUnmount(se, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        il || Ql(u, t), Rt(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !il && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        il || Ql(u, t), Ze(u);
        var a = Sl, e = Pl;
        Gu(u.type) && (Sl = u.stateNode, Pl = !1), Rt(
          l,
          t,
          u
        ), Us(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), Sl = a, Pl = e;
        break;
      case 5:
        il || Ql(u, t), Ze(u);
      case 6:
        if (u.tag === 6 && Ze(u), a = Sl, e = Pl, Sl = null, Rt(
          l,
          t,
          u
        ), Sl = a, Pl = e, Sl !== null)
          if (Pl)
            try {
              (Sl.nodeType === 9 ? Sl.body : Sl.nodeName === "HTML" ? Sl.ownerDocument.body : Sl).removeChild(u.stateNode), ul = !0;
            } catch (n) {
              ol(
                u,
                t,
                n
              );
            }
          else
            try {
              Sl.removeChild(u.stateNode), ul = !0;
            } catch (n) {
              ol(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        Sl !== null && (Pl ? (l = Sl, ms(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), ve(l)) : ms(Sl, u.stateNode));
        break;
      case 4:
        a = Sl, e = Pl, Sl = u.stateNode.containerInfo, Pl = !0, Rt(
          l,
          t,
          u
        ), Sl = a, Pl = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Hu(2, u, t), il || Hu(4, u, t), Rt(
          l,
          t,
          u
        );
        break;
      case 1:
        il || (Ql(u, t), a = u.stateNode, typeof a.componentWillUnmount == "function" && sy(
          u,
          t,
          a
        )), Rt(
          l,
          t,
          u
        );
        break;
      case 21:
        Rt(
          l,
          t,
          u
        );
        break;
      case 22:
        il = (a = il) || u.memoizedState !== null, Rt(
          l,
          t,
          u
        ), il = a;
        break;
      case 30:
        Ql(u, t), Rt(
          l,
          t,
          u
        );
        break;
      case 7:
        il || Ql(u, t), Rt(
          l,
          t,
          u
        );
        break;
      default:
        Rt(
          l,
          t,
          u
        );
    }
  }
  function Dy(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ve(l);
      } catch (u) {
        ol(t, t.return, u);
      }
    }
  }
  function My(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ve(l);
      } catch (u) {
        ol(t, t.return, u);
      }
  }
  function tm(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new zy()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new zy()), t;
      default:
        throw Error(m(435, l.tag));
    }
  }
  function mf(l, t) {
    var u = tm(l);
    t.forEach(function(a) {
      if (!u.has(a)) {
        u.add(a);
        var e = rm.bind(null, l, a);
        a.then(e, e);
      }
    });
  }
  function wl(l, t, u) {
    var a = t.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var n = a[e], f = l, i = t, c = i;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Gu(c.type)) {
                Sl = c.stateNode, Pl = !1;
                break l;
              }
              break;
            case 5:
              Sl = c.stateNode, Pl = !1;
              break l;
            case 3:
            case 4:
              Sl = c.stateNode.containerInfo, Pl = !0;
              break l;
          }
          c = c.return;
        }
        if (Sl === null) throw Error(m(160));
        Ay(f, i, n), Sl = null, Pl = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Cy(t, l, u), t = t.sibling;
  }
  var Ht = null;
  function Cy(l, t, u) {
    var a = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (e & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var f = a[n];
            f.ref.impl = f.nextImpl;
          }
        wl(t, l, u), $l(l), e & 4 && (Hu(3, l, l.return), Qe(3, l), Hu(5, l, l.return));
        break;
      case 1:
        wl(t, l, u), $l(l), e & 512 && (il || a === null || Ql(a, a.return)), e & 64 && ql && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = Ht, wl(t, l, u), $l(l), e & 512 && (il || a === null || Ql(a, a.return)), e & 4)
          if (e = a !== null ? a.memoizedState : null, u = l.memoizedState, a === null)
            if (u === null)
              if (l.stateNode === null)
                if (ql)
                  l.stateNode = ss(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, u = l.memoizedProps, e = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = e.getElementsByTagName("title")[0], (!a || a[me] || a[Bl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = e.createElement(t), e.head.insertBefore(
                          a,
                          e.querySelector("head > title")
                        )), Zl(a, t, u), a[Bl] = l, Hl(a), t = a;
                        break l;
                      case "link":
                        if (n = xs(
                          "link",
                          "href",
                          e
                        ).get(t + (u.href || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && a.getAttribute("rel") === (u.rel == null ? null : u.rel) && a.getAttribute("title") === (u.title == null ? null : u.title) && a.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Zl(a, t, u), e.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = xs(
                          "meta",
                          "content",
                          e
                        ).get(t + (u.content || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("content") === (u.content == null ? null : "" + u.content) && a.getAttribute("name") === (u.name == null ? null : u.name) && a.getAttribute("property") === (u.property == null ? null : u.property) && a.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && a.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Zl(a, t, u), e.head.appendChild(a);
                        break;
                      default:
                        throw Error(m(468, t));
                    }
                    a[Bl] = l, Hl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                ql || mo(n, l.type, l.stateNode);
            else
              l.stateNode = Ys(
                n,
                u,
                l.memoizedProps
              );
          else
            e !== u ? (e === null ? (t = a.stateNode, t === null || il || t.parentNode.removeChild(t)) : e.count--, u === null ? ql || mo(n, l.type, l.stateNode) : Ys(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && bc(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        wl(t, l, u), $l(l), e & 512 && (il || a === null || Ql(a, a.return)), a !== null && e & 4 && bc(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = wt, wt = !1, wl(t, l, u), wt = n, $l(l), e & 512 && (il || a === null || Ql(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Da(t, ""), ul = !0;
          } catch (S) {
            ol(l, l.return, S);
          }
        }
        e & 4 && l.stateNode != null && (t = l.memoizedProps, bc(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), e & 1024 && (Dc = !0);
        break;
      case 6:
        if (wl(t, l, u), $l(l), e & 4) {
          if (l.stateNode === null)
            throw Error(m(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, ul = !0;
          } catch (S) {
            ol(l, l.return, S);
          }
        }
        break;
      case 3:
        if (ul = !1, Uf = null, n = Ht, Ht = Ie(t.containerInfo), wl(t, l, u), Ht = n, $l(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ve(t.containerInfo);
          } catch (S) {
            ol(l, l.return, S);
          }
        Dc && (Dc = !1, Uy(l)), ul = !1;
        break;
      case 4:
        e = wt, wt = ql, a = ko(), n = Ht, Ht = Ie(
          l.stateNode.containerInfo
        ), wl(t, l, u), $l(l), Ht = n, ul && Ve && (rf = !0), ul = a, wt = e;
        break;
      case 12:
        wl(t, l, u), $l(l);
        break;
      case 31:
        wl(t, l, u), $l(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 13:
        wl(t, l, u), $l(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Sf = ft()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var i = ql, c = il, r = wt;
        ql = i || n, wt = r || n, il = c || f, wl(t, l, u), il = c, wt = r, ql = i, $l(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || f || ql || il || (t = f || il, u = ql, a = il, ql = n || ql, il = t, pu(l, 2), ql = u, il = a), !n && wt || Cc(l, n)), e & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, mf(l, u))));
        break;
      case 19:
        wl(t, l, u), $l(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 30:
        e & 512 && (il || a === null || Ql(a, a.return)), e = ko(), n = Ve, f = (u & 335544064) === u, i = l.memoizedProps, Ve = f && eu(
          i.default,
          i.update
        ) !== "none", wl(t, l, u), $l(l), f && a !== null && ul && (l.flags |= 4), Ve = n, ul = e;
        break;
      case 21:
        break;
      case 7:
        e & 512 && (il || a === null || Ql(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        wl(t, l, u), $l(l);
    }
  }
  function $l(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, a = l.return; a !== null; ) {
          if (dy(a)) {
            u = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var e = l.return; e !== null; ) {
          if (gc(e)) {
            var n = e.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (hc(e)) break;
          e = e.return;
        }
        var f = a;
        if (u == null) throw Error(m(160));
        switch (u.tag) {
          case 27:
            var i = u.stateNode, c = Tc(l);
            of(
              l,
              c,
              i,
              f
            );
            break;
          case 5:
            var r = u.stateNode;
            u.flags & 32 && (Da(r, ""), u.flags &= -33);
            var S = Tc(l);
            of(
              l,
              S,
              r,
              f
            );
            break;
          case 3:
          case 4:
            var E = u.stateNode.containerInfo, y = Tc(l);
            Ec(
              l,
              y,
              E,
              f
            );
            break;
          default:
            throw Error(m(161));
        }
      } catch (g) {
        ol(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Uy(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Uy(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, oe = !0, t.reset(), oe = !1), l = l.sibling;
      }
  }
  function Ja(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Ry(t, l), t = t.sibling;
    else Ey(t);
  }
  function Ry(l, t) {
    var u = l.alternate;
    if (u === null) zc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Mc = $t = !1, gy(), Ja(t, l), !$t && !rf) {
            if (l = Kt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                u = l[a];
                var e = l[a + 1];
                Ss(u, l[a + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + e + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Mc = !0;
          }
          Kt = null;
          break;
        case 5:
          Ja(t, l);
          break;
        case 4:
          a = $t, $t = !1, Ja(t, l), $t && (rf = !0), $t = a;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? zc(l, !1) : Ja(t, l));
          break;
        case 30:
          a = $t, e = gy(), $t = !1, Ja(t, l), $t && (l.flags |= 4);
          var n = l.memoizedProps, f = l.stateNode;
          t = au(n, f), f = au(u.memoizedProps, f);
          var i = eu(n.default, n.update);
          i === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, Il = 0, t = Ac(
            l,
            u,
            t,
            f,
            i,
            n,
            !0
          ), Il !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Pa(
            l,
            l.memoizedProps.onUpdate
          ), Kt = e) : e !== null && (e.push.apply(e, Kt), Kt = e), $t = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ja(t, l);
      }
  }
  function Wt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _y(l, t.alternate, t), t = t.sibling;
  }
  function pu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, a = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Hu(4, u, u.return), pu(
            u,
            a
          );
          break;
        case 1:
          Ql(u, u.return);
          var e = u.stateNode;
          typeof e.componentWillUnmount == "function" && sy(
            u,
            u.return,
            e
          ), pu(
            u,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Us(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Ql(u, u.return), u.tag !== 5 && u.tag !== 27 || Ze(u), pu(
            u,
            a
          );
          break;
        case 6:
          Ze(u);
          break;
        case 26:
          Ql(u, u.return), e = u.stateNode, u.memoizedState !== null || e === null || il || e.parentNode.removeChild(e), pu(
            u,
            a
          );
          break;
        case 22:
          u.memoizedState === null && pu(
            u,
            a
          );
          break;
        case 30:
          Ql(u, u.return), pu(
            u,
            a
          );
          break;
        case 7:
          Ql(u, u.return);
        default:
          pu(
            u,
            a
          );
      }
      l = l.sibling;
    }
  }
  function pt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var a = t.alternate, e = l, n = t, f = n.flags, i = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          pt(
            e,
            n,
            u
          ), Qe(4, n);
          break;
        case 1:
          if (pt(
            e,
            n,
            u
          ), a = n, e = a.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (S) {
              ol(a, a.return, S);
            }
          if (a = n, e = a.updateQueue, e !== null) {
            var c = a.stateNode;
            try {
              var r = e.shared.hiddenCallbacks;
              if (r !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < r.length; e++)
                  P0(r[e], c);
            } catch (S) {
              ol(a, a.return, S);
            }
          }
          i && f & 64 && yy(n), Lt(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && my(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || ry(n), pt(
            e,
            n,
            u
          ), i && a === null && f & 4 && Sc(n), Lt(n, n.return);
          break;
        case 6:
          ry(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || ql || mo(
            Ie(c.ownerDocument),
            n.type,
            c
          ), pt(
            e,
            n,
            u
          ), i && a === null && f & 4 && Sc(n), Lt(n, n.return);
          break;
        case 12:
          pt(
            e,
            n,
            u
          );
          break;
        case 31:
          pt(
            e,
            n,
            u
          ), i && f & 4 && Dy(e, n);
          break;
        case 13:
          pt(
            e,
            n,
            u
          ), i && f & 4 && My(e, n);
          break;
        case 22:
          n.memoizedState === null && pt(
            e,
            n,
            u
          ), Lt(n, n.return);
          break;
        case 30:
          pt(
            e,
            n,
            u
          ), Lt(n, n.return);
          break;
        case 7:
          Lt(n, n.return);
        default:
          pt(
            e,
            n,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Rc(l, t) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && Me(u));
  }
  function Hc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Me(l));
  }
  function At(l, t, u, a) {
    var e = (u & 335544064) === u;
    if (t.subtreeFlags & (e ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Hy(
          l,
          t,
          u,
          a
        ), t = t.sibling;
    else e && Ty(t);
  }
  function Hy(l, t, u, a) {
    var e = (u & 335544064) === u;
    e && t.alternate === null && t.return !== null && t.return.alternate !== null && sf(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        At(
          l,
          t,
          u,
          a
        ), n & 2048 && Qe(9, t);
        break;
      case 1:
        At(
          l,
          t,
          u,
          a
        );
        break;
      case 3:
        At(
          l,
          t,
          u,
          a
        ), e && Mc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Me(n)));
        break;
      case 12:
        if (n & 2048) {
          At(
            l,
            t,
            u,
            a
          ), n = t.stateNode;
          try {
            var f = t.memoizedProps, i = f.id, c = f.onPostCommit;
            typeof c == "function" && c(
              i,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (r) {
            ol(t, t.return, r);
          }
        } else
          At(
            l,
            t,
            u,
            a
          );
        break;
      case 31:
        At(
          l,
          t,
          u,
          a
        );
        break;
      case 13:
        At(
          l,
          t,
          u,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, i = t.alternate, t.memoizedState !== null ? (e && i !== null && i.memoizedState === null && sf(i), f._visibility & 2 ? At(
          l,
          t,
          u,
          a
        ) : Le(
          l,
          t
        )) : (e && i !== null && i.memoizedState !== null && sf(t), f._visibility & 2 ? At(
          l,
          t,
          u,
          a
        ) : (f._visibility |= 2, wa(
          l,
          t,
          u,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Rc(i, t);
        break;
      case 24:
        At(
          l,
          t,
          u,
          a
        ), n & 2048 && Hc(t.alternate, t);
        break;
      case 30:
        e && (n = t.alternate, n !== null && (Jt(n.child, !0), Jt(t.child, !0))), At(
          l,
          t,
          u,
          a
        );
        break;
      default:
        At(
          l,
          t,
          u,
          a
        );
    }
  }
  function wa(l, t, u, a, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, i = u, c = a, r = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            n,
            f,
            i,
            c,
            e
          ), Qe(8, f);
          break;
        case 23:
          break;
        case 22:
          var S = f.stateNode;
          f.memoizedState !== null ? S._visibility & 2 ? wa(
            n,
            f,
            i,
            c,
            e
          ) : Le(
            n,
            f
          ) : (S._visibility |= 2, wa(
            n,
            f,
            i,
            c,
            e
          )), e && r & 2048 && Rc(
            f.alternate,
            f
          );
          break;
        case 24:
          wa(
            n,
            f,
            i,
            c,
            e
          ), e && r & 2048 && Hc(f.alternate, f);
          break;
        default:
          wa(
            n,
            f,
            i,
            c,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Le(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var u = l, a = t, e = a.flags;
        switch (a.tag) {
          case 22:
            Le(u, a), e & 2048 && Rc(
              a.alternate,
              a
            );
            break;
          case 24:
            Le(u, a), e & 2048 && Hc(a.alternate, a);
            break;
          default:
            Le(u, a);
        }
        t = t.sibling;
      }
  }
  var sa = 8192;
  function ra(l, t, u) {
    if (l.subtreeFlags & sa)
      for (l = l.child; l !== null; )
        py(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function py(l, t, u) {
    switch (l.tag) {
      case 26:
        ra(
          l,
          t,
          u
        ), l.flags & sa && (l.memoizedState !== null ? i1(
          u,
          Ht,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Xs(u, l)));
        break;
      case 5:
        ra(
          l,
          t,
          u
        ), l.flags & sa && (l = l.stateNode, (t & 335544128) === t && Xs(u, l));
        break;
      case 3:
      case 4:
        var a = Ht;
        Ht = Ie(l.stateNode.containerInfo), ra(
          l,
          t,
          u
        ), Ht = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = sa, sa = 16777216, ra(
          l,
          t,
          u
        ), sa = a) : ra(
          l,
          t,
          u
        ));
        break;
      case 30:
        if ((l.flags & sa) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var e = l.stateNode;
          e.paired = null, st === null && (st = /* @__PURE__ */ new Map()), st.set(a, e);
        }
        ra(
          l,
          t,
          u
        );
        break;
      default:
        ra(
          l,
          t,
          u
        );
    }
  }
  function qy(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Ke(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Yl = a, xy(
            a,
            l
          );
        }
      qy(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Yy(l), l = l.sibling;
  }
  function Yy(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ke(l), l.flags & 2048 && Hu(9, l, l.return);
        break;
      case 3:
        Ke(l);
        break;
      case 12:
        Ke(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, hf(l)) : Ke(l);
        break;
      default:
        Ke(l);
    }
  }
  function hf(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Yl = a, xy(
            a,
            l
          );
        }
      qy(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Hu(8, t, t.return), hf(t);
          break;
        case 22:
          u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, hf(t));
          break;
        default:
          hf(t);
      }
      l = l.sibling;
    }
  }
  function xy(l, t) {
    for (; Yl !== null; ) {
      var u = Yl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Hu(8, u, t);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var a = u.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Me(u.memoizedState.cache);
      }
      if (a = u.child, a !== null) a.return = u, Yl = a;
      else
        l: for (u = l; Yl !== null; ) {
          a = Yl;
          var e = a.sibling, n = a.return;
          if (Ny(a), a === u) {
            Yl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Yl = e;
            break l;
          }
          Yl = n;
        }
    }
  }
  var um = {
    getCacheForType: function(l) {
      var t = jl(_l), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return jl(_l).controller.signal;
    }
  }, am = typeof WeakMap == "function" ? WeakMap : Map, nl = 0, rl = null, w = null, W = 0, cl = 0, rt = null, qu = !1, $a = !1, pc = !1, ru = 0, El = 0, Yu = 0, da = 0, gf = 0, dt = 0, Wa = 0, Je = null, lt = null, qc = !1, Sf = 0, By = 0, bf = 1 / 0, Tf = null, xu = null, bl = 0, qt = null, ma = null, kt = 0, Yc = 0, xc = null, jy = null, ka = null, Fa = null, Ia = null, we = 0, Ef = null;
  function mt() {
    return (nl & 2) !== 0 && W !== 0 ? W & -W : C.T !== null ? Jc() : Qo();
  }
  function Gy() {
    if (dt === 0)
      if ((W & 536870912) === 0 || K) {
        var l = dn;
        dn <<= 1, (dn & 3932160) === 0 && (dn = 262144), dt = l;
      } else dt = 536870912;
    return l = Gl.current, l !== null && (l.flags |= 32), dt;
  }
  function Pa(l, t) {
    if (t != null) {
      var u = l.stateNode, a = u.ref;
      a === null && (a = u.ref = bs(
        au(l.memoizedProps, u)
      )), Fa === null && (Fa = []), Fa.push(t.bind(null, a));
    }
  }
  function tt(l, t, u) {
    (l === rl && (cl === 2 || cl === 9) || l.cancelPendingCommit !== null) && (le(l, 0), Bu(
      l,
      W,
      dt,
      !1
    )), de(l, u), ((nl & 2) === 0 || l !== rl) && (l === rl && ((nl & 2) === 0 && (da |= u), El === 4 && Bu(
      l,
      W,
      dt,
      !1
    )), Ft(l));
  }
  function Xy(l, t, u) {
    if ((nl & 6) !== 0) throw Error(m(327));
    var a = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || re(l, t), e = a ? fm(l, t) : jc(l, t, !0), n = a;
    do {
      if (e === 0) {
        $a && !a && Bu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !em(u)) {
          e = jc(l, t, !1), n = !1;
          continue;
        }
        if (e === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            l: {
              var i = l;
              e = Je;
              var c = i.current.memoizedState.isDehydrated;
              if (c && (le(i, f).flags |= 256), f = jc(
                i,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (pc && !c) {
                  i.errorRecoveryDisabledLanes |= n, da |= n, e = 4;
                  break l;
                }
                n = lt, lt = e, n !== null && (lt === null ? lt = n : lt.push.apply(
                  lt,
                  n
                ));
              }
              e = f;
            }
            if (n = !1, e !== 2) continue;
          }
        }
        if (e === 1) {
          le(l, 0), Bu(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = e, n) {
            case 0:
            case 1:
              throw Error(m(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Bu(
                a,
                t,
                dt,
                !qu
              );
              break l;
            case 2:
              lt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(m(329));
          }
          if ((t & 62914560) === t && (e = Sf + 300 - ft(), 10 < e)) {
            if (Bu(
              a,
              t,
              dt,
              !qu
            ), hn(a, 0, !0) !== 0) break l;
            kt = t, a.timeoutHandle = ao(
              Qy.bind(
                null,
                a,
                u,
                lt,
                Tf,
                qc,
                t,
                dt,
                da,
                Wa,
                qu,
                n,
                "Throttled",
                -0,
                0
              ),
              e
            );
            break l;
          }
          Qy(
            a,
            u,
            lt,
            Tf,
            qc,
            t,
            dt,
            da,
            Wa,
            qu,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ft(l);
  }
  function Qy(l, t, u, a, e, n, f, i, c, r, S, E, y, g) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, M = (n & 335544064) === n;
    if (E = null, (M || O & 8192 || (O & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Qt
    }, st = null, py(
      t,
      n,
      E
    ), M && (O = E, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (O.count++, O.waitingForViewTransition = !0, O = tn.bind(O), M.finished.then(O, O))), O = (n & 62914560) === n ? Sf - ft() : (n & 4194048) === n ? By - ft() : 0, O = c1(
      E,
      O
    ), O !== null)) {
      kt = n, l.cancelPendingCommit = O(
        Wy.bind(
          null,
          l,
          t,
          n,
          u,
          a,
          e,
          f,
          i,
          c,
          r,
          S,
          E,
          null,
          y,
          g
        )
      ), Bu(l, n, f, !r);
      return;
    }
    Wy(
      l,
      t,
      n,
      u,
      a,
      e,
      f,
      i,
      c,
      r,
      S,
      E
    );
  }
  function em(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var a = 0; a < u.length; a++) {
          var e = u[a], n = e.getSnapshot;
          e = e.value;
          try {
            if (!vt(n(), e)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = t.child, t.subtreeFlags & 16384 && u !== null)
        u.return = t, t = u;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Bu(l, t, u, a) {
    t = xo(l, t), t &= ~gf, t &= ~da, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - ct(e), f = 1 << n;
      a[n] = -1, e &= ~f;
    }
    u !== 0 && jo(l, u, t);
  }
  function zf() {
    return (nl & 6) === 0 ? ($e(0), !1) : !0;
  }
  function Bc() {
    if (w !== null) {
      if (cl === 0)
        var l = w.return;
      else
        l = w, iu = ua = null, Ki(l), Xa = null, Re = 0, l = w;
      for (; l !== null; )
        vy(l.alternate, l), l = l.return;
      w = null;
    }
  }
  function le(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, Mm(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), kt = 0, Bc(), rl = l, w = u = nu(l.current, null), W = t, cl = 0, rt = null, qu = !1, $a = re(l, t), pc = !1, Wa = dt = gf = da = Yu = El = 0, lt = Je = null, qc = !1, ru = xo(l, t), Cn(), u;
  }
  function Zy(l, t) {
    V = null, C.H = lf, t === Ga || t === Xn ? (t = W0(), cl = 3) : t === Hi ? (t = W0(), cl = 4) : cl = t === fc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, rt = t, w === null && (El = 1, tf(
      l,
      zt(t, l.current)
    ));
  }
  function Vy() {
    var l = Gl.current;
    return l === null ? !0 : (W & 4194048) === W ? Ll === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === Ll : !1;
  }
  function Ly() {
    var l = C.H;
    return C.H = lf, l === null ? lf : l;
  }
  function Ky() {
    var l = C.A;
    return C.A = um, l;
  }
  function _f() {
    El = 4, qu || (W & 4194048) !== W && Gl.current !== null || ($a = !0), (Yu & 134217727) === 0 && (da & 134217727) === 0 || rl === null || Bu(
      rl,
      W,
      dt,
      !1
    );
  }
  function jc(l, t, u) {
    var a = nl;
    nl |= 2;
    var e = Ly(), n = Ky();
    (rl !== l || W !== t) && (Tf = null, le(l, t)), t = !1;
    var f = El;
    l: do
      try {
        if (cl !== 0 && w !== null) {
          var i = w, c = rt;
          switch (cl) {
            case 8:
              Bc(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Gl.current === null && (t = !0);
              var r = cl;
              if (cl = 0, rt = null, te(l, i, c, r), u && $a) {
                f = 0;
                break l;
              }
              break;
            default:
              r = cl, cl = 0, rt = null, te(l, i, c, r);
          }
        }
        nm(), f = El;
        break;
      } catch (S) {
        Zy(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, iu = ua = null, nl = a, C.H = e, C.A = n, w === null && (rl = null, W = 0, Cn()), f;
  }
  function nm() {
    for (; w !== null; ) Jy(w);
  }
  function fm(l, t) {
    var u = nl;
    nl |= 2;
    var a = Ly(), e = Ky();
    rl !== l || W !== t ? (Tf = null, bf = ft() + 500, le(l, t)) : $a = re(
      l,
      t
    );
    l: do
      try {
        if (cl !== 0 && w !== null) {
          t = w;
          var n = rt;
          t: switch (cl) {
            case 1:
              cl = 0, rt = null, te(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (w0(n)) {
                cl = 0, rt = null, wy(t);
                break;
              }
              t = function() {
                cl !== 2 && cl !== 9 || rl !== l || (cl = 7), Ft(l);
              }, n.then(t, t);
              break l;
            case 3:
              cl = 7;
              break l;
            case 4:
              cl = 5;
              break l;
            case 7:
              w0(n) ? (cl = 0, rt = null, wy(t)) : (cl = 0, rt = null, te(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (w.tag) {
                case 26:
                  f = w.memoizedState;
                case 5:
                case 27:
                  var i = w;
                  if (f ? js(f) : i.stateNode.complete) {
                    cl = 0, rt = null;
                    var c = i.sibling;
                    if (c !== null) w = c;
                    else {
                      var r = i.return;
                      r !== null ? (w = r, Of(r)) : w = null;
                    }
                    break t;
                  }
              }
              cl = 0, rt = null, te(l, t, n, 5);
              break;
            case 6:
              cl = 0, rt = null, te(l, t, n, 6);
              break;
            case 8:
              Bc(), El = 6;
              break l;
            default:
              throw Error(m(462));
          }
        }
        im();
        break;
      } catch (S) {
        Zy(l, S);
      }
    while (!0);
    return iu = ua = null, C.H = a, C.A = e, nl = u, w !== null ? 0 : (rl = null, W = 0, Cn(), El);
  }
  function im() {
    for (; w !== null && !Or(); )
      Jy(w);
  }
  function Jy(l) {
    var t = cy(l.alternate, l, ru);
    l.memoizedProps = l.pendingProps, t === null ? Of(l) : w = t;
  }
  function wy(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ty(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          W
        );
        break;
      case 11:
        t = ty(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          W
        );
        break;
      case 5:
        Ki(t);
        var a = t;
        a === pl && (K ? (Yn(a), a.tag === 5 && a.stateNode != null && (hl = a.stateNode)) : (Yn(a), K = !0));
      default:
        vy(u, t), t = w = x0(t, ru), t = cy(u, t, ru);
    }
    l.memoizedProps = l.pendingProps, t === null ? Of(l) : w = t;
  }
  function te(l, t, u, a) {
    iu = ua = null, Ki(t), Xa = null, Re = 0;
    var e = t.return;
    try {
      if ($d(
        l,
        e,
        t,
        u,
        W
      )) {
        El = 1, tf(
          l,
          zt(u, l.current)
        ), w = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw w = e, n;
      El = 1, tf(
        l,
        zt(u, l.current)
      ), w = null;
      return;
    }
    t.flags & 32768 ? (K || a === 1 ? l = !0 : $a || (W & 536870912) !== 0 ? l = !1 : (qu = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Gl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), $y(t, l)) : Of(t);
  }
  function Of(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        $y(
          t,
          qu
        );
        return;
      }
      l = t.return;
      var u = Id(
        t.alternate,
        t,
        ru
      );
      if (u !== null) {
        w = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        w = t;
        return;
      }
      w = t = l;
    } while (t !== null);
    El === 0 && (El = 5);
  }
  function $y(l, t) {
    do {
      var u = Pd(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, w = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        w = l;
        return;
      }
      w = l = u;
    } while (l !== null);
    El = 6, w = null;
  }
  function Wy(l, t, u, a, e, n, f, i, c, r, S, E) {
    l.cancelPendingCommit = null;
    do
      Nf();
    while (bl !== 0);
    if ((nl & 6) !== 0) throw Error(m(327));
    if (t !== null) {
      if (t === l.current) throw Error(m(177));
      l === rl && (w = rl = null, W = 0), ma = t, qt = l, kt = u, xc = e, jy = a, cm(
        l,
        t,
        u,
        f,
        i,
        c,
        E
      );
    }
  }
  function cm(l, t, u, a, e, n, f) {
    var i = t.lanes | t.childLanes;
    if (Yc = i, i |= bi, qr(
      l,
      u,
      i,
      a,
      e,
      n
    ), Fa = null, (u & 335544064) === u ? (Ia = xd(l), a = 10262) : (Ia = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, dm(sn, function() {
      return Zc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), vf = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = C.T, C.T = null, e = X.p, X.p = 2, n = nl, nl |= 4;
      try {
        lm(l, t, u);
      } finally {
        nl = n, X.p = e, C.T = a;
      }
    }
    bl = 1, vf ? ka = qm(
      f,
      l.containerInfo,
      Ia,
      Gc,
      Xc,
      vm,
      Qc,
      Zc,
      om
    ) : (Gc(), Xc(), Qc());
  }
  function om(l) {
    if (bl !== 0) {
      var t = qt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function vm() {
    bl === 3 && (bl = 0, Ry(ma, qt), bl = 4);
  }
  function Gc() {
    if (bl === 1) {
      bl = 0;
      var l = qt, t = ma, u = kt, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = C.T, C.T = null;
        var e = X.p;
        X.p = 2;
        var n = nl;
        nl |= 4;
        try {
          Ve = rf = !1, Cy(t, l, u), u = lo;
          var f = A0(l.containerInfo), i = u.focusedElem, c = u.selectionRange;
          if (f !== i && i && i.ownerDocument && N0(
            i.ownerDocument.documentElement,
            i
          )) {
            if (c !== null && di(i)) {
              var r = c.start, S = c.end;
              if (S === void 0 && (S = r), "selectionStart" in i)
                i.selectionStart = r, i.selectionEnd = Math.min(
                  S,
                  i.value.length
                );
              else {
                var E = i.ownerDocument || document, y = E && E.defaultView || window;
                if (y.getSelection) {
                  var g = y.getSelection(), O = i.textContent.length, M = Math.min(c.start, O), L = c.end === void 0 ? M : Math.min(c.end, O);
                  !g.extend && M > L && (f = L, L = M, M = f);
                  var s = O0(
                    i,
                    M
                  ), o = O0(
                    i,
                    L
                  );
                  if (s && o && (g.rangeCount !== 1 || g.anchorNode !== s.node || g.anchorOffset !== s.offset || g.focusNode !== o.node || g.focusOffset !== o.offset)) {
                    var h = E.createRange();
                    h.setStart(s.node, s.offset), g.removeAllRanges(), M > L ? (g.addRange(h), g.extend(o.node, o.offset)) : (h.setEnd(o.node, o.offset), g.addRange(h));
                  }
                }
              }
            }
            for (E = [], g = i; g = g.parentNode; )
              g.nodeType === 1 && E.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < E.length; i++) {
              var b = E[i];
              b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
            }
          }
          oe = !!Pc, lo = Pc = null;
        } finally {
          nl = n, X.p = e, C.T = a;
        }
      }
      l.current = t, bl = 2;
    }
  }
  function Xc() {
    if (bl === 2) {
      bl = 0;
      var l = qt, t = ma, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = C.T, C.T = null;
        var a = X.p;
        X.p = 2;
        var e = nl;
        nl |= 4;
        try {
          _y(l, t.alternate, t);
        } finally {
          nl = e, X.p = a, C.T = u;
        }
      }
      bl = 3;
    }
  }
  function Qc() {
    if (bl === 4 || bl === 3) {
      bl = 0;
      var l = ka;
      ka = null, Nr();
      var t = qt, u = ma, a = kt, e = jy, n = (a & 335544064) === a ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? bl = 5 : (bl = 0, ma = qt = null, ky(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (xu = null), kf(a), u = u.stateNode, it && typeof it.onCommitFiberRoot == "function")
        try {
          it.onCommitFiberRoot(
            se,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        u = C.T, n = X.p, X.p = 2, C.T = null;
        try {
          for (var f = t.onRecoverableError, i = 0; i < e.length; i++) {
            var c = e[i];
            f(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          C.T = u, X.p = n;
        }
      }
      if (e = Fa, f = Ia, Ia = null, e !== null && (Fa = null, f === null && (f = []), l !== null))
        for (c = 0; c < e.length; c++)
          u = (0, e[c])(
            f
          ), u !== void 0 && l.finished.finally(u);
      (kt & 3) !== 0 && Nf(), Ft(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ef ? we++ : (we = 0, Ef = t) : (we = 0, Ef = null), $e(0);
    }
  }
  function ky(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Me(t)));
  }
  function Nf() {
    return ka !== null && (ka.skipTransition(), ka = null), Gc(), Xc(), Qc(), Zc();
  }
  function Zc() {
    if (bl !== 5) return !1;
    var l = qt, t = Yc;
    Yc = 0;
    var u = kf(kt), a = C.T, e = X.p;
    try {
      X.p = 32 > u ? 32 : u, C.T = null, u = xc, xc = null;
      var n = qt, f = kt;
      if (bl = 0, ma = qt = null, kt = 0, (nl & 6) !== 0) throw Error(m(331));
      var i = nl;
      if (nl |= 4, Yy(n.current), Hy(
        n,
        n.current,
        f,
        u
      ), nl = i, $e(0, !1), it && typeof it.onPostCommitFiberRoot == "function")
        try {
          it.onPostCommitFiberRoot(se, n);
        } catch {
        }
      return !0;
    } finally {
      X.p = e, C.T = a, ky(l, t);
    }
  }
  function Fy(l, t, u) {
    t = zt(u, t), t = nc(l.stateNode, t, 2), l = Mu(l, t, 2), l !== null && (de(l, 2), Ft(l));
  }
  function ol(l, t, u) {
    if (l.tag === 3)
      Fy(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Fy(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (xu === null || !xu.has(a))) {
            l = zt(u, l), u = wv(2), a = Mu(t, u, 2), a !== null && ($v(
              u,
              a,
              t,
              l
            ), de(a, 2), Ft(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vc(l, t, u) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new am();
      var e = /* @__PURE__ */ new Set();
      a.set(t, e);
    } else
      e = a.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), a.set(t, e));
    e.has(u) || (pc = !0, e.add(u), l = ym.bind(null, l, t, u), t.then(l, l));
  }
  function ym(l, t, u) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, rl === l && (W & u) === u && ((El === 4 || El === 3 && (W & 62914560) === W && 300 > ft() - Sf) && (nl & 2) === 0 ? le(l, 0) : gf |= u, Wa === W && (Wa = 0)), Ft(l);
  }
  function Iy(l, t) {
    t === 0 && (t = Bo()), l = Pu(l, t), l !== null && (de(l, t), Ft(l));
  }
  function sm(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), Iy(l, u);
  }
  function rm(l, t) {
    var u = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, e = l.memoizedState;
        e !== null && (u = e.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(m(314));
    }
    a !== null && a.delete(t), Iy(l, u);
  }
  function dm(l, t) {
    return Jf(l, t);
  }
  var ue = null, ae = null, Lc = !1, Af = !1, Kc = !1, ju = 0;
  function Ft(l) {
    l !== ae && l.next === null && (ae === null ? ue = ae = l : ae = ae.next = l), Af = !0, Lc || (Lc = !0, hm());
  }
  function $e(l, t) {
    if (!Kc && Af) {
      Kc = !0;
      do
        for (var u = !1, a = ue; a !== null; ) {
          if (l !== 0) {
            var e = a.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var f = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - ct(42 | l) + 1) - 1, n &= e & ~(f & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, us(a, n));
          } else
            n = W, n = hn(
              a,
              a === rl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || re(a, n) || (u = !0, us(a, n));
          a = a.next;
        }
      while (u);
      Kc = !1;
    }
  }
  function mm() {
    Py();
  }
  function Py() {
    Af = Lc = !1;
    var l = 0;
    ju !== 0 && Dm() && (l = ju);
    for (var t = ft(), u = null, a = ue; a !== null; ) {
      var e = a.next, n = ls(a, t);
      n === 0 ? (a.next = null, u === null ? ue = e : u.next = e, e === null && (ae = u)) : (u = a, (l !== 0 || (n & 3) !== 0) && (Af = !0)), a = e;
    }
    bl !== 0 && bl !== 5 || $e(l), ju !== 0 && (ju = 0);
  }
  function ls(l, t) {
    for (var u = l.suspendedLanes, a = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - ct(n), i = 1 << f, c = e[f];
      c === -1 ? ((i & u) === 0 || (i & a) !== 0) && (e[f] = pr(i, t)) : c <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = rl, u = W, u = hn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, u === 0 || l === t && (cl === 2 || cl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && wf(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || re(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (a !== null && wf(a), kf(u)) {
        case 2:
        case 8:
          u = qo;
          break;
        case 32:
          u = sn;
          break;
        case 268435456:
          u = Yo;
          break;
        default:
          u = sn;
      }
      return a = ts.bind(null, l), u = Jf(u, a), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return a !== null && a !== null && wf(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function ts(l, t) {
    if (bl !== 0 && bl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Nf() && l.callbackNode !== u)
      return null;
    var a = W;
    return a = hn(
      l,
      l === rl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Xy(l, a, t), ls(l, ft()), l.callbackNode != null && l.callbackNode === u ? ts.bind(null, l) : null);
  }
  function us(l, t) {
    if (Nf()) return null;
    Xy(l, t, !0);
  }
  function hm() {
    Cm(function() {
      (nl & 6) !== 0 ? Jf(
        po,
        mm
      ) : Py();
    });
  }
  function Jc() {
    if (ju === 0) {
      var l = na;
      l === 0 && (l = rn, rn <<= 1, (rn & 261888) === 0 && (rn = 256)), ju = l;
    }
    return ju;
  }
  function as(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : En(l);
  }
  function gm(l, t, u, a, e) {
    if (t === "submit" && u && u.stateNode === e) {
      var n = as(
        (e[kl] || null).action
      ), f = a.submitter;
      f && (t = (t = f[kl] || null) ? as(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var i = new Nn(
        "action",
        "action",
        null,
        a,
        e
      );
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ju !== 0) {
                  var c = new FormData(e, f);
                  lc(
                    u,
                    {
                      pending: !0,
                      data: c,
                      method: e.method,
                      action: n
                    },
                    null,
                    c
                  );
                }
              } else
                typeof n == "function" && (i.preventDefault(), c = new FormData(e, f), lc(
                  u,
                  {
                    pending: !0,
                    data: c,
                    method: e.method,
                    action: n
                  },
                  n,
                  c
                ));
            },
            currentTarget: e
          }
        ]
      });
    }
  }
  for (var wc = 0; wc < Si.length; wc++) {
    var $c = Si[wc], Sm = $c.toLowerCase(), bm = $c[0].toUpperCase() + $c.slice(1);
    Ut(
      Sm,
      "on" + bm
    );
  }
  Ut(C0, "onAnimationEnd"), Ut(U0, "onAnimationIteration"), Ut(R0, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(Md, "onTransitionRun"), Ut(Cd, "onTransitionStart"), Ut(Ud, "onTransitionCancel"), Ut(H0, "onTransitionEnd"), Na("onMouseEnter", ["mouseout", "mouseover"]), Na("onMouseLeave", ["mouseout", "mouseover"]), Na("onPointerEnter", ["pointerout", "pointerover"]), Na("onPointerLeave", ["pointerout", "pointerover"]), ku(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ku(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ku("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ku(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ku(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ku(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var We = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Tm = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(We)
  );
  function es(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var a = l[u], e = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var i = a[f], c = i.instance, r = i.currentTarget;
            if (i = i.listener, c !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = r;
            try {
              n(e);
            } catch (S) {
              Mn(S);
            }
            e.currentTarget = null, n = c;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (i = a[f], c = i.instance, r = i.currentTarget, i = i.listener, c !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = r;
            try {
              n(e);
            } catch (S) {
              Mn(S);
            }
            e.currentTarget = null, n = c;
          }
      }
    }
  }
  function $(l, t) {
    var u = t[Vo];
    u === void 0 && (u = t[Vo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    u.has(a) || (ns(t, l, 2, !1), u.add(a));
  }
  function Wc(l, t, u) {
    var a = 0;
    t && (a |= 4), ns(
      u,
      l,
      a,
      t
    );
  }
  var Df = "_reactListening" + Math.random().toString(36).slice(2);
  function kc(l) {
    if (!l[Df]) {
      l[Df] = !0, Jo.forEach(function(u) {
        u !== "selectionchange" && (Tm.has(u) || Wc(u, !1, l), Wc(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Df] || (t[Df] = !0, Wc("selectionchange", !1, t));
    }
  }
  function ns(l, t, u, a) {
    switch ($s(t)) {
      case 2:
        var e = s1;
        break;
      case 8:
        e = r1;
        break;
      default:
        e = go;
    }
    u = e.bind(
      null,
      t,
      u,
      l
    ), e = void 0, !ei || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), a ? e !== void 0 ? l.addEventListener(t, u, {
      capture: !0,
      passive: e
    }) : l.addEventListener(t, u, !0) : e !== void 0 ? l.addEventListener(t, u, {
      passive: e
    }) : l.addEventListener(t, u, !1);
  }
  function Fc(l, t, u, a, e) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var i = a.stateNode.containerInfo;
          if (i === e) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var c = f.tag;
              if ((c === 3 || c === 4) && f.stateNode.containerInfo === e)
                return;
              f = f.return;
            }
          for (; i !== null; ) {
            if (f = Wu(i), f === null) return;
            if (c = f.tag, c === 5 || c === 6 || c === 26 || c === 27) {
              a = n = f;
              continue l;
            }
            i = i.parentNode;
          }
        }
        a = a.return;
      }
    n0(function() {
      var r = n, S = ui(u), E = [];
      l: {
        var y = p0.get(l);
        if (y !== void 0) {
          var g = Nn, O = l;
          switch (l) {
            case "keypress":
              if (_n(u) === 0) break l;
            case "keydown":
            case "keyup":
              g = ed;
              break;
            case "focusin":
              O = "focus", g = ci;
              break;
            case "focusout":
              O = "blur", g = ci;
              break;
            case "beforeblur":
            case "afterblur":
              g = ci;
              break;
            case "click":
              if (u.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = c0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = Jr;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = od;
              break;
            case C0:
            case U0:
            case R0:
              g = Wr;
              break;
            case H0:
              g = yd;
              break;
            case "scroll":
            case "scrollend":
              g = Lr;
              break;
            case "wheel":
              g = rd;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = Fr;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = v0;
              break;
            case "submit":
              g = id;
              break;
            case "toggle":
            case "beforetoggle":
              g = md;
          }
          var M = (t & 4) !== 0, L = !M && (l === "scroll" || l === "scrollend"), s = M ? y !== null ? y + "Capture" : null : y;
          M = [];
          for (var o = r, h; o !== null; ) {
            var b = o;
            if (h = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || h === null || s === null || (b = ge(o, s), b != null && M.push(
              ke(o, b, h)
            )), L) break;
            o = o.return;
          }
          0 < M.length && (y = new g(
            y,
            O,
            null,
            u,
            S
          ), E.push({ event: y, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", y = l === "mouseout" || l === "pointerout", g && u !== ti && (O = u.relatedTarget || u.fromElement) && (Wu(O) || O[za]))
            break l;
          (y || g) && (O = S.window === S ? S : (g = S.ownerDocument) ? g.defaultView || g.parentWindow : window, y ? (g = u.relatedTarget || u.toElement, y = r, g = g ? Wu(g) : null, g !== null && (L = G(g), M = g.tag, g !== L || M !== 5 && M !== 27 && M !== 6) && (g = null)) : (y = null, g = r), y !== g && (M = c0, b = "onMouseLeave", s = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (M = v0, b = "onPointerLeave", s = "onPointerEnter", o = "pointer"), L = y == null ? O : he(y), h = g == null ? O : he(g), O = new M(
            b,
            o + "leave",
            y,
            u,
            S
          ), O.target = L, O.relatedTarget = h, b = null, Wu(S) === r && (M = new M(
            s,
            o + "enter",
            g,
            u,
            S
          ), M.target = h, M.relatedTarget = L, b = M), L = b, M = y && g ? et(
            y,
            g,
            Em
          ) : null, y !== null && fs(
            E,
            O,
            y,
            M,
            !1
          ), g !== null && L !== null && fs(
            E,
            L,
            g,
            M,
            !0
          )));
        }
        l: {
          if (y = r ? he(r) : window, g = y.nodeName && y.nodeName.toLowerCase(), g === "select" || g === "input" && y.type === "file")
            var D = S0;
          else if (h0(y))
            if (b0)
              D = Nd;
            else {
              D = _d;
              var k = zd;
            }
          else
            g = y.nodeName, !g || g.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? r && li(r.elementType) && (D = S0) : D = Od;
          if (D && (D = D(l, r))) {
            g0(
              E,
              D,
              u,
              S
            );
            break l;
          }
          k && k(l, y, r);
        }
        switch (k = r ? he(r) : window, l) {
          case "focusin":
            (h0(k) || k.contentEditable === "true") && (Ra = k, mi = r, Ne = null);
            break;
          case "focusout":
            Ne = mi = Ra = null;
            break;
          case "mousedown":
            hi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hi = !1, D0(E, u, S);
            break;
          case "selectionchange":
            if (Dd) break;
          case "keydown":
          case "keyup":
            D0(E, u, S);
        }
        var U;
        if (vi)
          l: {
            switch (l) {
              case "compositionstart":
                var Y = "onCompositionStart";
                break l;
              case "compositionend":
                Y = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Y = "onCompositionUpdate";
                break l;
            }
            Y = void 0;
          }
        else
          Ua ? d0(l, u) && (Y = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (Y = "onCompositionStart");
        Y && (y0 && u.locale !== "ko" && (Ua || Y !== "onCompositionStart" ? Y === "onCompositionEnd" && Ua && (U = f0()) : (bu = S, ni = "value" in bu ? bu.value : bu.textContent, Ua = !0)), k = Mf(r, Y), 0 < k.length && (Y = new o0(
          Y,
          l,
          null,
          u,
          S
        ), E.push({ event: Y, listeners: k }), U ? Y.data = U : (U = m0(u), U !== null && (Y.data = U)))), (U = gd ? Sd(l, u) : bd(l, u)) && (Y = Mf(r, "onBeforeInput"), 0 < Y.length && (k = new o0(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          S
        ), E.push({
          event: k,
          listeners: Y
        }), k.data = U)), gm(
          E,
          l,
          r,
          u,
          S
        );
      }
      es(E, t);
    });
  }
  function ke(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function Mf(l, t) {
    for (var u = t + "Capture", a = []; l !== null; ) {
      var e = l, n = e.stateNode;
      if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = ge(l, u), e != null && a.unshift(
        ke(l, e, n)
      ), e = ge(l, t), e != null && a.push(
        ke(l, e, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function Em(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function fs(l, t, u, a, e) {
    for (var n = t._reactName, f = []; u !== null && u !== a; ) {
      var i = u, c = i.alternate, r = i.stateNode;
      if (i = i.tag, c !== null && c === a) break;
      i !== 5 && i !== 26 && i !== 27 || r === null || (c = r, e ? (r = ge(u, n), r != null && f.unshift(
        ke(u, r, c)
      )) : e || (r = ge(u, n), r != null && f.push(
        ke(u, r, c)
      ))), u = u.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var zm = /\r\n?/g, _m = /\u0000|\uFFFD/g;
  function is(l) {
    return (typeof l == "string" ? l : "" + l).replace(zm, `
`).replace(_m, "");
  }
  function cs(l, t) {
    return t = is(t), is(l) === t;
  }
  function vl(l, t, u, a, e, n) {
    switch (u) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Da(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Da(l, "" + a);
        else return;
        break;
      case "className":
        Tn(l, "class", a);
        break;
      case "tabIndex":
        Tn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tn(l, u, a);
        break;
      case "style":
        a0(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Tn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = En(a), l.setAttribute(u, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (u === "formAction" ? (t !== "input" && vl(l, t, "name", e.name, e, null), vl(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), vl(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), vl(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (vl(l, t, "encType", e.encType, e, null), vl(l, t, "method", e.method, e, null), vl(l, t, "target", e.target, e, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = En(a), l.setAttribute(u, a);
        break;
      case "onClick":
        a != null && (l.onclick = Qt);
        return;
      case "onScroll":
        a != null && $("scroll", l);
        return;
      case "onScrollEnd":
        a != null && $("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(m(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(m(60));
            (n != null ? n.__html : void 0) !== u && (l.innerHTML = u);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        u = En(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(u, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(u) : l.setAttribute(u, a);
        break;
      case "popover":
        $("beforetoggle", l), $("toggle", l), bn(l, "popover", a);
        break;
      case "xlinkActuate":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        tu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        tu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        tu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        bn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = Zr.get(u) || u, bn(l, u, a);
        else return;
    }
    ul = !0;
  }
  function Ic(l, t, u, a, e, n) {
    switch (u) {
      case "style":
        a0(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(m(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(m(60));
            (n != null ? n.__html : void 0) !== u && (l.innerHTML = u);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Da(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Da(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && $("scroll", l);
        return;
      case "onScrollEnd":
        a != null && $("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Qt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!wo.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[kl] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
              break l;
            }
            ul = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : bn(l, u, a);
          }
        return;
    }
    ul = !0;
  }
  function Zl(l, t, u) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        $("error", l), $("load", l);
        var a = !1, e = !1, n;
        for (n in u)
          if (u.hasOwnProperty(n)) {
            var f = u[n];
            if (f != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(m(137, t));
                default:
                  vl(l, t, n, f, u, null);
              }
          }
        e && vl(l, t, "srcSet", u.srcSet, u, null), a && vl(l, t, "src", u.src, u, null);
        return;
      case "input":
        $("invalid", l);
        var i = n = f = e = null, c = null, r = null;
        for (a in u)
          if (u.hasOwnProperty(a)) {
            var S = u[a];
            if (S != null)
              switch (a) {
                case "name":
                  e = S;
                  break;
                case "type":
                  f = S;
                  break;
                case "checked":
                  c = S;
                  break;
                case "defaultChecked":
                  r = S;
                  break;
                case "value":
                  n = S;
                  break;
                case "defaultValue":
                  i = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(m(137, t));
                  break;
                default:
                  vl(l, t, a, S, u, null);
              }
          }
        Po(
          l,
          n,
          i,
          c,
          r,
          f,
          e,
          !1
        );
        return;
      case "select":
        $("invalid", l), a = f = n = null;
        for (e in u)
          if (u.hasOwnProperty(e) && (i = u[e], i != null))
            switch (e) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                f = i;
                break;
              case "multiple":
                a = i;
              default:
                vl(l, t, e, i, u, null);
            }
        t = n, u = f, l.multiple = !!a, t != null ? Aa(l, !!a, t, !1) : u != null && Aa(l, !!a, u, !0);
        return;
      case "textarea":
        $("invalid", l), n = e = a = null;
        for (f in u)
          if (u.hasOwnProperty(f) && (i = u[f], i != null))
            switch (f) {
              case "value":
                a = i;
                break;
              case "defaultValue":
                e = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(m(91));
                break;
              default:
                vl(l, t, f, i, u, null);
            }
        t0(l, a, e, n);
        return;
      case "option":
        for (c in u)
          if (u.hasOwnProperty(c) && (a = u[c], a != null))
            switch (c) {
              case "selected":
                l.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                vl(l, t, c, a, u, null);
            }
        return;
      case "dialog":
        $("beforetoggle", l), $("toggle", l), $("cancel", l), $("close", l);
        break;
      case "iframe":
      case "object":
        $("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < We.length; a++)
          $(We[a], l);
        break;
      case "image":
        $("error", l), $("load", l);
        break;
      case "details":
        $("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        $("error", l), $("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (r in u)
          if (u.hasOwnProperty(r) && (a = u[r], a != null))
            switch (r) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(m(137, t));
              default:
                vl(l, t, r, a, u, null);
            }
        return;
      default:
        if (li(t)) {
          for (S in u)
            u.hasOwnProperty(S) && (a = u[S], a !== void 0 && Ic(
              l,
              t,
              S,
              a,
              u,
              void 0
            ));
          return;
        }
    }
    for (i in u)
      u.hasOwnProperty(i) && (a = u[i], a != null && vl(l, t, i, a, u, null));
  }
  var Om = {};
  function Nm(l, t, u, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var e = null, n = null, f = null, i = null, c = null, r = null, S = null;
        for (g in u) {
          var E = u[g];
          if (u.hasOwnProperty(g) && E != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = E;
              default:
                a.hasOwnProperty(g) || vl(l, t, g, null, a, E);
            }
        }
        for (var y in a) {
          var g = a[y];
          if (E = u[y], a.hasOwnProperty(y) && (g != null || E != null))
            switch (y) {
              case "type":
                g !== E && (ul = !0), n = g;
                break;
              case "name":
                g !== E && (ul = !0), e = g;
                break;
              case "checked":
                g !== E && (ul = !0), r = g;
                break;
              case "defaultChecked":
                g !== E && (ul = !0), S = g;
                break;
              case "value":
                g !== E && (ul = !0), f = g;
                break;
              case "defaultValue":
                g !== E && (ul = !0), i = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(m(137, t));
                break;
              default:
                g !== E && vl(
                  l,
                  t,
                  y,
                  g,
                  a,
                  E
                );
            }
        }
        If(
          l,
          f,
          i,
          c,
          r,
          S,
          n,
          e
        );
        return;
      case "select":
        g = f = i = y = null;
        for (n in u)
          if (c = u[n], u.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = c;
              default:
                a.hasOwnProperty(n) || vl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  c
                );
            }
        for (e in a)
          if (n = a[e], c = u[e], a.hasOwnProperty(e) && (n != null || c != null))
            switch (e) {
              case "value":
                n !== c && (ul = !0), y = n;
                break;
              case "defaultValue":
                n !== c && (ul = !0), i = n;
                break;
              case "multiple":
                n !== c && (ul = !0), f = n;
              default:
                n !== c && vl(
                  l,
                  t,
                  e,
                  n,
                  a,
                  c
                );
            }
        t = i, u = f, a = g, y != null ? Aa(l, !!u, y, !1) : !!a != !!u && (t != null ? Aa(l, !!u, t, !0) : Aa(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        g = y = null;
        for (i in u)
          if (e = u[i], u.hasOwnProperty(i) && e != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                vl(l, t, i, null, a, e);
            }
        for (f in a)
          if (e = a[f], n = u[f], a.hasOwnProperty(f) && (e != null || n != null))
            switch (f) {
              case "value":
                e !== n && (ul = !0), y = e;
                break;
              case "defaultValue":
                e !== n && (ul = !0), g = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(m(91));
                break;
              default:
                e !== n && vl(l, t, f, e, a, n);
            }
        l0(l, y, g);
        return;
      case "option":
        for (var O in u)
          if (y = u[O], u.hasOwnProperty(O) && y != null && !a.hasOwnProperty(O))
            switch (O) {
              case "selected":
                l.selected = !1;
                break;
              default:
                vl(
                  l,
                  t,
                  O,
                  null,
                  a,
                  y
                );
            }
        for (c in a)
          if (y = a[c], g = u[c], a.hasOwnProperty(c) && y !== g && (y != null || g != null))
            switch (c) {
              case "selected":
                y !== g && (ul = !0), l.selected = y && typeof y != "function" && typeof y != "symbol";
                break;
              default:
                vl(
                  l,
                  t,
                  c,
                  y,
                  a,
                  g
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var M in u)
          y = u[M], u.hasOwnProperty(M) && y != null && !a.hasOwnProperty(M) && vl(l, t, M, null, a, y);
        for (r in a)
          if (y = a[r], g = u[r], a.hasOwnProperty(r) && y !== g && (y != null || g != null))
            switch (r) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(m(137, t));
                break;
              default:
                vl(
                  l,
                  t,
                  r,
                  y,
                  a,
                  g
                );
            }
        return;
      default:
        if (li(t)) {
          for (var L in u)
            y = u[L], u.hasOwnProperty(L) && y !== void 0 && !a.hasOwnProperty(L) && Ic(
              l,
              t,
              L,
              void 0,
              a,
              y
            );
          for (S in a)
            y = a[S], g = u[S], !a.hasOwnProperty(S) || y === g || y === void 0 && g === void 0 || Ic(
              l,
              t,
              S,
              y,
              a,
              g
            );
          return;
        }
    }
    for (var s in u)
      y = u[s], u.hasOwnProperty(s) && y != null && !a.hasOwnProperty(s) && vl(l, t, s, null, a, y);
    for (E in a)
      y = a[E], g = u[E], !a.hasOwnProperty(E) || y === g || y == null && g == null || vl(l, t, E, y, a, g);
  }
  function os(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Am() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
        var e = u[a], n = e.transferSize, f = e.initiatorType, i = e.duration;
        if (n && i && os(f)) {
          for (f = 0, i = e.responseEnd, a += 1; a < u.length; a++) {
            var c = u[a], r = c.startTime;
            if (r > i) break;
            var S = c.transferSize, E = c.initiatorType;
            S && os(E) && (c = c.responseEnd, f += S * (c < i ? 1 : (i - r) / (c - r)));
          }
          if (--a, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Pc = null, lo = null;
  function Fe(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function vs(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ys(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function ss(l, t, u, a) {
    return u = Fe(
      u
    ).createElement(l), u[Bl] = a, u[kl] = t, Zl(u, l, t), Hl(u), u;
  }
  function to(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uo = null;
  function Dm() {
    var l = window.event;
    return l && l.type === "popstate" ? l === uo ? !1 : (uo = l, !0) : (uo = null, !1);
  }
  var ao = typeof setTimeout == "function" ? setTimeout : void 0, Mm = typeof clearTimeout == "function" ? clearTimeout : void 0, rs = typeof Promise == "function" ? Promise : void 0, ds = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ao, Cm = typeof queueMicrotask == "function" ? queueMicrotask : typeof rs < "u" ? function(l) {
    return rs.resolve(null).then(l).catch(Um);
  } : ao;
  function Um(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Gu(l) {
    return l === "head";
  }
  function ms(l, t) {
    var u = t, a = 0;
    do {
      var e = u.nextSibling;
      if (l.removeChild(u), e && e.nodeType === 8)
        if (u = e.data, u === "/$" || u === "/&") {
          if (a === 0) {
            l.removeChild(e), ve(t);
            return;
          }
          a--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          a++;
        else if (u === "html")
          yo(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, yo(u);
          for (var n = u.firstChild; n; ) {
            var f = n.nextSibling, i = n.nodeName;
            n[me] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
          }
        } else
          u === "body" && yo(l.ownerDocument.body);
      u = e;
    } while (u);
    ve(t);
  }
  function hs(l, t) {
    var u = l;
    l = 0;
    do {
      var a = u.nextSibling;
      if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), a && a.nodeType === 8)
        if (u = a.data, u === "/$") {
          if (l === 0) break;
          l--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
      u = a;
    } while (u);
  }
  function gs(l, t, u) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var e = a = 0; e < t.length; e++) {
          var n = t[e];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
    }
  }
  function Ss(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Rm(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function eo(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return Rm(t, u, l);
  }
  function Hm(l) {
    return l.documentElement.clientHeight;
  }
  function pm(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function qm(l, t, u, a, e, n, f, i, c) {
    var r = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = r.startViewTransition({
        update: function() {
          var y = r.defaultView, g = y.navigation && y.navigation.transition, O = r.fonts.status;
          a();
          var M = [];
          if (O === "loaded" && (Hm(r), r.fonts.status === "loading" && M.push(r.fonts.ready)), O = M.length, l !== null)
            for (var L = l.suspenseyImages, s = 0, o = 0; o < L.length; o++) {
              var h = L[o];
              if (!h.complete) {
                var b = h.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < y.innerHeight && b.left < y.innerWidth) {
                  if (s += Gs(h), s > Rf) {
                    M.length = O;
                    break;
                  }
                  h = new Promise(
                    pm.bind(h)
                  ), M.push(h);
                }
              }
            }
          if (0 < M.length)
            return y = Promise.race([
              Promise.all(M),
              new Promise(function(D) {
                return setTimeout(D, 500);
              })
            ]).then(e, e), (g ? Promise.allSettled([g.finished, y]) : y).then(n, n);
          if (e(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      r.__reactViewTransition = S;
      var E = [];
      return S.ready.then(
        function() {
          for (var y = r.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < y.length; g++) {
            var O = y[g], M = O.effect, L = M.pseudoElement;
            if (L != null && L.startsWith("::view-transition")) {
              E.push(O), O = M.getKeyframes();
              for (var s = L = void 0, o = !0, h = 0; h < O.length; h++) {
                var b = O[h], D = b.width;
                if (L === void 0) L = D;
                else if (L !== D) {
                  o = !1;
                  break;
                }
                if (D = b.height, s === void 0) s = D;
                else if (s !== D) {
                  o = !1;
                  break;
                }
                delete b.width, delete b.height, b.transform === "none" && delete b.transform;
              }
              o && L !== void 0 && s !== void 0 && (M.setKeyframes(O), o = getComputedStyle(
                M.target,
                M.pseudoElement
              ), o.width !== L || o.height !== s) && (o = O[0], o.width = L, o.height = s, o = O[O.length - 1], o.width = L, o.height = s, M.setKeyframes(O));
            }
          }
          f();
        },
        function(y) {
          r.__reactViewTransition === S && (r.__reactViewTransition = null);
          try {
            if (typeof y == "object" && y !== null)
              switch (y.name) {
                case "InvalidStateError":
                  (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null);
              }
            y !== null && c(y);
          } finally {
            a(), e(), f();
          }
        }
      ), S.finished.finally(function() {
        for (var y = 0; y < E.length; y++)
          E[y].cancel();
        r.__reactViewTransition === S && (r.__reactViewTransition = null), i();
      }), S;
    } catch {
      return a(), e(), f(), null;
    }
  }
  function ha(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ha.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : J({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ha.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), a = [], e = 0; e < u.length; e++) {
      var n = u[e].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
    }
    return a;
  }, ha.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function bs(l) {
    return {
      name: l,
      group: new ha("group", l),
      imagePair: new ha("image-pair", l),
      old: new ha("old", l),
      new: new ha("new", l)
    };
  }
  function ht(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  ht.prototype.addEventListener = function(l, t, u) {
    var a = null, e = null;
    if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Es(n, l, t, u) === -1) {
        var f = this, i = t;
        u != null && typeof u != "boolean" && u.once === !0 && (i = function(c) {
          f.removeEventListener(
            l,
            t,
            u
          ), typeof t == "function" ? t.call(this, c) : t.handleEvent(c);
        }), a !== null && (e = f.removeEventListener.bind(
          f,
          l,
          t,
          u
        ), a.addEventListener("abort", e, { once: !0 }), e = a.removeEventListener.bind(a, "abort", e)), a = ee(u), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: u,
          attachedListener: i,
          cleanup: e
        }), T(
          this._fragmentFiber.child,
          !1,
          Ym,
          l,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Ym(l, t, u, a) {
    return dl(l).addEventListener(
      t,
      u,
      a
    ), !1;
  }
  ht.prototype.removeEventListener = function(l, t, u) {
    var a = this._eventListeners;
    if (a !== null && (t = Es(
      a,
      l,
      t,
      u
    ), t !== -1)) {
      var e = a[t];
      u = e.attachedListener;
      var n = e.cleanup;
      e = ee(e.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        xm,
        l,
        u,
        e
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function xm(l, t, u, a) {
    return dl(l).removeEventListener(
      t,
      u,
      a
    ), !1;
  }
  function ee(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Ts(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Es(l, t, u, a) {
    if (l.length === 0) return -1;
    a = Ts(a);
    for (var e = 0; e < l.length; e++) {
      var n = l[e];
      if (n.type === t && n.listener === u && Ts(n.optionsOrUseCapture) === a)
        return e;
    }
    return -1;
  }
  ht.prototype.dispatchEvent = function(l) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = dl(t);
    var u = this._eventListeners;
    if (u !== null && 0 < u.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (u)
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.addEventListener(
            n.type,
            n.attachedListener,
            ee(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), u)
        for (e = 0; e < u.length; e++)
          n = u[e], a.removeEventListener(
            n.type,
            n.attachedListener,
            ee(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, ht.prototype.focus = function(l) {
    T(
      this._fragmentFiber.child,
      !0,
      zs,
      l,
      void 0,
      void 0
    );
  };
  function zs(l, t) {
    return l.tag === 6 ? !1 : (l = dl(l), $m(l, t));
  }
  ht.prototype.focusLast = function(l) {
    var t = [];
    T(
      this._fragmentFiber.child,
      !0,
      no,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !zs(t[u], l); u--) ;
  };
  function no(l, t) {
    return t.push(l), !1;
  }
  ht.prototype.blur = function() {
    var l = x(
      this._fragmentFiber
    );
    l !== null && (l = dl(l), l = Fe(l).activeElement, l !== null && T(
      this._fragmentFiber.child,
      !1,
      Bm,
      l,
      void 0,
      void 0
    ));
  };
  function Bm(l, t) {
    return l.tag === 6 ? !1 : (l = dl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  ht.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), T(
      this._fragmentFiber.child,
      !1,
      jm,
      l,
      void 0,
      void 0
    );
  };
  function jm(l, t) {
    return l.tag === 6 || (l = dl(l), t.observe(l)), !1;
  }
  ht.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), T(
        this._fragmentFiber.child,
        !1,
        Gm,
        l,
        void 0,
        void 0
      );
      for (var u = t = 0; u < Yt.length; u++) {
        var a = Yt[u];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Yt[t++] = a;
      }
      Yt.length = t;
    }
  };
  function Gm(l, t) {
    return l.tag === 6 || (l = dl(l), t.unobserve(l)), !1;
  }
  var Yt = [], fo = !1;
  function Xm(l, t, u) {
    Yt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), fo || (fo = !0, Wm(function() {
      fo = !1;
      var a = Yt;
      Yt = [];
      for (var e = 0; e < a.length; e++) {
        var n = a[e];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  ht.prototype.getClientRects = function() {
    var l = [];
    return T(
      this._fragmentFiber.child,
      !1,
      Qm,
      l,
      void 0,
      void 0
    ), l;
  };
  function Qm(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = dl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  ht.prototype.getRootNode = function(l) {
    var t = x(
      this._fragmentFiber
    );
    return t === null ? this : dl(t).getRootNode(l);
  }, ht.prototype.compareDocumentPosition = function(l) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    T(
      this._fragmentFiber.child,
      !1,
      no,
      u,
      void 0,
      void 0
    );
    var a = dl(t);
    if (u.length === 0) {
      if (u = a, Ul(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (u = t);
      }
      t = this._fragmentFiber;
      var e = a = u.compareDocumentPosition(l);
      return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = ut(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = dl(u).compareDocumentPosition(
        l
      ), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = dl(u[0]), e = dl(u[u.length - 1]);
    var n = Ul(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(l), i = e.compareDocumentPosition(l), c = f & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && f & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || c || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Zm(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Zm(l, t, u, a, e) {
    var n = Wu(e);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (u = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              u = !0;
              break l;
            }
            n = n.return;
          }
          u = !1;
        }
      return u;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = e.ownerDocument, e === n || e === n.documentElement || e === n.body;
      l: {
        for (n = t, t = x(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = et(
      u,
      n,
      Bt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Ku,
      n,
      u
    ), n = gt, gt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = et(
      a,
      n,
      Bt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      xt,
      n,
      a
    ), n = gt, at = gt = null, t = n !== null)), t) : !1;
  }
  function _s(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  ht.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(m(566));
    var t = [];
    T(
      this._fragmentFiber.child,
      !1,
      no,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var a = ut(
        this._fragmentFiber
      );
      if (a = u ? a[1] || a[0] || x(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = dl(a), _s(l, u);
        return;
      }
      if (a = dl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length); ) {
      var e = t[a];
      e.tag === 6 ? (e = dl(e), _s(e, u)) : dl(e).scrollIntoView(l), a += u ? -1 : 1;
    }
  };
  function Vm(l, t) {
    return l = dl(l), Os(l, t), !1;
  }
  function Os(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Ns(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.addEventListener(
          e.type,
          e.attachedListener,
          ee(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      for (var f = 0, i = 0; i < Yt.length; i++) {
        var c = Yt[i];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Yt[f++] = c);
      }
      Yt.length = f, n.observe(l);
    }), Os(l, t));
  }
  function Lm(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.removeEventListener(
          e.type,
          e.attachedListener,
          ee(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      typeof n.rootMargin == "string" ? Xm(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function io(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          io(u), Sn(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(u);
    }
  }
  function Km(l, t, u, a) {
    for (; l.nodeType === 1; ) {
      var e = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[me])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = e.name == null ? null : "" + e.name;
        if (e.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Dt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Jm(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Dt(l.nextSibling), l === null)) return null;
    return l;
  }
  function As(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Dt(l.nextSibling), l === null)) return null;
    return l;
  }
  function co(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function oo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function wm(l, t) {
    var u = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || u.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), u.removeEventListener("DOMContentLoaded", a);
      };
      u.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Dt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var vo = null;
  function Ds(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return Dt(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Ms(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
          if (t === 0) return l;
          t--;
        } else u !== "/$" && u !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function $m(l, t) {
    function u() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", u, !0);
    }
    return a;
  }
  function Wm(l) {
    ds(function() {
      ds(function(t) {
        return l(t);
      });
    });
  }
  function Cs(l, t, u) {
    switch (t = Fe(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(m(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(m(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(m(454));
        return l;
      default:
        throw Error(m(451));
    }
  }
  function Us(l, t, u) {
    for (var a in u) {
      var e = u[a];
      u.hasOwnProperty(a) && e != null && vl(l, t, a, null, Om, e);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Qt && (l.onclick = null), Sn(l);
  }
  function yo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Mt = /* @__PURE__ */ new Map(), Rs = /* @__PURE__ */ new Set();
  function Ie(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var du = X.d;
  X.d = {
    f: km,
    r: Fm,
    D: Im,
    C: Pm,
    L: l1,
    m: t1,
    X: a1,
    S: u1,
    M: e1
  };
  function km() {
    var l = du.f(), t = zf();
    return l || t;
  }
  function Fm(l) {
    var t = _a(l);
    t !== null && t.tag === 5 && t.type === "form" ? pv(t) : du.r(l);
  }
  var ne = typeof document > "u" ? null : document;
  function Hs(l, t, u) {
    var a = ne;
    if (a && typeof t == "string" && t) {
      var e = Tt(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), Rs.has(e) || (Rs.add(e), l = { rel: l, crossOrigin: u, href: t }, a.querySelector(e) === null && (t = a.createElement("link"), Zl(t, "link", l), Hl(t), a.head.appendChild(t)));
    }
  }
  function Im(l) {
    du.D(l), Hs("dns-prefetch", l, null);
  }
  function Pm(l, t) {
    du.C(l, t), Hs("preconnect", l, t);
  }
  function l1(l, t, u) {
    du.L(l, t, u);
    var a = ne;
    if (a && l && t) {
      var e = 'link[rel="preload"][as="' + Tt(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + Tt(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + Tt(
        u.imageSizes
      ) + '"]')) : e += '[href="' + Tt(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = fe(l);
          break;
        case "script":
          n = ie(l);
      }
      if (!(Mt.has(n) || (l = J(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Mt.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(Pe(n)) || t === "script" && a.querySelector(ln(n))))) {
        var f = a.createElement("link");
        Zl(f, "link", l), t === "style" && (f[gn] = !0, f.onload = f.onerror = function() {
          Ko(f);
        }), Hl(f), a.head.appendChild(f);
      }
    }
  }
  function t1(l, t) {
    du.m(l, t);
    var u = ne;
    if (u && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + Tt(a) + '"][href="' + Tt(l) + '"]', n = e;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ie(l);
      }
      if (!Mt.has(n) && (l = J({ rel: "modulepreload", href: l }, t), Mt.set(n, l), u.querySelector(e) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(ln(n)))
              return;
        }
        a = u.createElement("link"), Zl(a, "link", l), Hl(a), u.head.appendChild(a);
      }
    }
  }
  function u1(l, t, u) {
    du.S(l, t, u);
    var a = ne;
    if (a && l) {
      var e = Oa(a).hoistableStyles, n = fe(l);
      t = t || "default";
      var f = e.get(n);
      if (!f) {
        var i = { loading: 0, preload: null };
        if (f = a.querySelector(
          Pe(n)
        ))
          i.loading = 5;
        else {
          l = J(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Mt.get(n)) && so(l, u);
          var c = f = a.createElement("link");
          Hl(c), Zl(c, "link", l), c._p = new Promise(function(r, S) {
            c.onload = r, c.onerror = S;
          }), c.addEventListener("load", function() {
            i.loading |= 1;
          }), c.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, Cf(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: i
        }, e.set(n, f);
      }
    }
  }
  function a1(l, t) {
    du.X(l, t);
    var u = ne;
    if (u && l) {
      var a = Oa(u).hoistableScripts, e = ie(l), n = a.get(e);
      n || (n = u.querySelector(ln(e)), n || (l = J({ src: l, async: !0 }, t), (t = Mt.get(e)) && ro(l, t), n = u.createElement("script"), Hl(n), Zl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function e1(l, t) {
    du.M(l, t);
    var u = ne;
    if (u && l) {
      var a = Oa(u).hoistableScripts, e = ie(l), n = a.get(e);
      n || (n = u.querySelector(ln(e)), n || (l = J({ src: l, async: !0, type: "module" }, t), (t = Mt.get(e)) && ro(l, t), n = u.createElement("script"), Hl(n), Zl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function ps(l, t, u, a) {
    var e = (e = hu.current) ? Ie(e) : null;
    if (!e) throw Error(m(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = fe(u.href), t = Oa(
          e
        ).hoistableStyles, a = t.get(u), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = fe(u.href);
          var n = Oa(
            e
          ).hoistableStyles, f = n.get(l);
          if (f || (e = e.ownerDocument || e, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, f), (n = e.querySelector(
            Pe(l)
          )) ? n._p || (f.instance = n, f.state.loading = 5) : (n = Mt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Mt.set(l, n)), n1(
            e,
            l,
            n,
            f.state
          ))), t && a === null)
            throw Error(m(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(m(529, ""));
        return null;
      case "script":
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = ie(u), t = Oa(
          e
        ).hoistableScripts, a = t.get(u), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(m(444, l));
    }
  }
  function fe(l) {
    return 'href="' + Tt(l) + '"';
  }
  function Pe(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function qs(l) {
    return J({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function n1(l, t, u, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Ko.bind(null, t), Zl(t, "link", u), Hl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ie(l) {
    return '[src="' + Tt(l) + '"]';
  }
  function ln(l) {
    return "script[async]" + l;
  }
  function Ys(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Tt(u.href) + '"]'
          );
          if (a)
            return t.instance = a, Hl(a), a;
          var e = J({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Hl(a), Zl(a, "style", e), Cf(a, u.precedence, l), t.instance = a;
        case "stylesheet":
          e = fe(u.href);
          var n = l.querySelector(
            Pe(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Hl(n), n;
          a = qs(u), (e = Mt.get(e)) && so(a, e), n = (l.ownerDocument || l).createElement("link"), Hl(n);
          var f = n;
          return f._p = new Promise(function(i, c) {
            f.onload = i, f.onerror = c;
          }), Zl(n, "link", a), t.state.loading |= 4, Cf(n, u.precedence, l), t.instance = n;
        case "script":
          return n = ie(u.src), (e = l.querySelector(
            ln(n)
          )) ? (t.instance = e, Hl(e), e) : (a = u, (e = Mt.get(n)) && (a = J({}, u), ro(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), Hl(e), Zl(e, "link", a), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(m(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Cf(a, u.precedence, l));
    return t.instance;
  }
  function Cf(l, t, u) {
    for (var a = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), e = a.length ? a[a.length - 1] : null, n = e, f = 0; f < a.length; f++) {
      var i = a[f];
      if (i.dataset.precedence === t) n = i;
      else if (n !== e) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function so(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ro(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Uf = null;
  function xs(l, t, u) {
    if (Uf === null) {
      var a = /* @__PURE__ */ new Map(), e = Uf = /* @__PURE__ */ new Map();
      e.set(u, a);
    } else
      e = Uf, a = e.get(u), a || (a = /* @__PURE__ */ new Map(), e.set(u, a));
    if (a.has(l)) return a;
    for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
      var n = u[e];
      if (!(n[me] || n[Bl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var i = a.get(f);
        i ? i.push(n) : a.set(f, [n]);
      }
    }
    return a;
  }
  function mo(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function f1(l, t, u) {
    if (u === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return l = t.disabled, typeof t.precedence == "string" && l == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Bs(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function js(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Gs(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Xs(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Gs(t), l.suspenseyImages.push(t)), l = o1.bind(l), t.decode().then(l, l));
  }
  function i1(l, t, u, a) {
    if (u.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var e = fe(a.href), n = t.querySelector(
          Pe(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = tn.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Hl(n);
          return;
        }
        n = t.ownerDocument || t, a = qs(a), (e = Mt.get(e)) && so(a, e), n = n.createElement("link"), Hl(n);
        var f = n;
        f._p = new Promise(function(i, c) {
          f.onload = i, f.onerror = c;
        }), Zl(n, "link", a), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = tn.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Rf = 0;
  function c1(l, t) {
    return l.stylesheets && l.count === 0 && pf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var a = setTimeout(function() {
        if (l.stylesheets && pf(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Rf === 0 && (Rf = 62500 * Am());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && pf(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Rf ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(e);
      };
    } : null;
  }
  function Qs(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) pf(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function tn() {
    this.count--, Qs(this);
  }
  function o1() {
    this.imgCount--, Qs(this);
  }
  var Hf = null;
  function pf(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Hf = /* @__PURE__ */ new Map(), t.forEach(v1, l), Hf = null, tn.call(l));
  }
  function v1(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Hf.get(l);
      if (u) var a = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Hf.set(l, u);
        for (var e = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < e.length; n++) {
          var f = e[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (u.set(f.dataset.precedence, f), a = f);
        }
        a && u.set(null, a);
      }
      e = t.instance, f = e.getAttribute("data-precedence"), n = u.get(f) || a, n === a && u.set(null, e), u.set(f, e), this.count++, a = tn.bind(this), e.addEventListener("load", a), e.addEventListener("error", a), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ce = {
    $$typeof: Rl,
    Provider: null,
    Consumer: null,
    _currentValue: Pt,
    _currentValue2: Pt,
    _threadCount: 0
  };
  function y1(l, t, u, a, e, n, f, i, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $f(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $f(0), this.hiddenUpdates = $f(null), this.identifierPrefix = a, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Zs(l, t, u, a, e, n, f, i, c, r, S, E) {
    return l = new y1(
      l,
      t,
      u,
      f,
      c,
      r,
      S,
      E,
      i
    ), t = 1, n === !0 && (t |= 24), n = Fl(3, null, null, t), l.current = n, n.stateNode = l, t = Ci(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: u,
      cache: t
    }, pi(n), l;
  }
  function Vs(l) {
    return l ? (l = qa, l) : qa;
  }
  function Ls(l, t, u, a, e, n) {
    e = Vs(e), a.context === null ? a.context = e : a.pendingContext = e, a = Du(t), a.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (a.callback = n), u = Mu(l, a, t), u !== null && (tt(u, l, t), He(u, l, t));
  }
  function Ks(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function ho(l, t) {
    Ks(l, t), (l = l.alternate) && Ks(l, t);
  }
  function Js(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Pu(l, 67108864);
      t !== null && tt(t, l, 67108864), ho(l, 67108864);
    }
  }
  function ws(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = mt();
      t = Wf(t);
      var u = Pu(l, t);
      u !== null && tt(u, l, t), ho(l, t);
    }
  }
  var oe = !0;
  function s1(l, t, u, a) {
    var e = C.T;
    C.T = null;
    var n = X.p;
    try {
      X.p = 2, go(l, t, u, a);
    } finally {
      X.p = n, C.T = e;
    }
  }
  function r1(l, t, u, a) {
    var e = C.T;
    C.T = null;
    var n = X.p;
    try {
      X.p = 8, go(l, t, u, a);
    } finally {
      X.p = n, C.T = e;
    }
  }
  function go(l, t, u, a) {
    if (oe) {
      var e = So(a);
      if (e === null)
        Fc(
          l,
          t,
          a,
          qf,
          u
        ), Ws(l, a);
      else if (m1(
        e,
        l,
        t,
        u,
        a
      ))
        a.stopPropagation();
      else if (Ws(l, a), t & 4 && -1 < d1.indexOf(l)) {
        for (; e !== null; ) {
          var n = _a(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = $u(n.pendingLanes);
                  if (f !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; f; ) {
                      var c = 1 << 31 - ct(f);
                      i.entanglements[1] |= c, f &= ~c;
                    }
                    Ft(n), (nl & 6) === 0 && (bf = ft() + 500, $e(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = Pu(n, 2), i !== null && tt(i, n, 2), zf(), ho(n, 2);
            }
          if (n = So(a), n === null && Fc(
            l,
            t,
            a,
            qf,
            u
          ), n === e) break;
          e = n;
        }
        e !== null && a.stopPropagation();
      } else
        Fc(
          l,
          t,
          a,
          null,
          u
        );
    }
  }
  function So(l) {
    return l = ui(l), bo(l);
  }
  var qf = null;
  function bo(l) {
    if (qf = null, l = Wu(l), l !== null) {
      var t = G(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = ll(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = Dl(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return qf = l, null;
  }
  function $s(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Ar()) {
          case po:
            return 2;
          case qo:
            return 8;
          case sn:
          case Dr:
            return 32;
          case Yo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var To = !1, Xu = null, Qu = null, Zu = null, un = /* @__PURE__ */ new Map(), an = /* @__PURE__ */ new Map(), Vu = [], d1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ws(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Xu = null;
        break;
      case "dragenter":
      case "dragleave":
        Qu = null;
        break;
      case "mouseover":
      case "mouseout":
        Zu = null;
        break;
      case "pointerover":
      case "pointerout":
        un.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        an.delete(t.pointerId);
    }
  }
  function en(l, t, u, a, e, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: u,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [e]
    }, t !== null && (t = _a(t), t !== null && Js(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function m1(l, t, u, a, e) {
    switch (t) {
      case "focusin":
        return Xu = en(
          Xu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "dragenter":
        return Qu = en(
          Qu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "mouseover":
        return Zu = en(
          Zu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "pointerover":
        var n = e.pointerId;
        return un.set(
          n,
          en(
            un.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
      case "gotpointercapture":
        return n = e.pointerId, an.set(
          n,
          en(
            an.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
    }
    return !1;
  }
  function ks(l) {
    var t = Wu(l.target);
    if (t !== null) {
      var u = G(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = ll(u), t !== null) {
            l.blockedOn = t, Zo(l.priority, function() {
              ws(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Dl(u), t !== null) {
            l.blockedOn = t, Zo(l.priority, function() {
              ws(u);
            });
            return;
          }
        } else if (t === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Yf(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = So(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var a = new u.constructor(
          u.type,
          u
        );
        ti = a, u.target.dispatchEvent(a), ti = null;
      } else
        return t = _a(u), t !== null && Js(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function Fs(l, t, u) {
    Yf(l) && u.delete(t);
  }
  function h1() {
    To = !1, Xu !== null && Yf(Xu) && (Xu = null), Qu !== null && Yf(Qu) && (Qu = null), Zu !== null && Yf(Zu) && (Zu = null), un.forEach(Fs), an.forEach(Fs);
  }
  function xf(l, t) {
    l.blockedOn === t && (l.blockedOn = null, To || (To = !0, d.unstable_scheduleCallback(
      d.unstable_NormalPriority,
      h1
    )));
  }
  var Bf = null;
  function Is(l) {
    Bf !== l && (Bf = l, d.unstable_scheduleCallback(
      d.unstable_NormalPriority,
      function() {
        Bf === l && (Bf = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], a = l[t + 1], e = l[t + 2];
          if (typeof a != "function") {
            if (bo(a || u) === null)
              continue;
            break;
          }
          var n = _a(u);
          n !== null && (l.splice(t, 3), t -= 3, lc(
            n,
            {
              pending: !0,
              data: e,
              method: u.method,
              action: a
            },
            a,
            e
          ));
        }
      }
    ));
  }
  function ve(l) {
    function t(c) {
      return xf(c, l);
    }
    Xu !== null && xf(Xu, l), Qu !== null && xf(Qu, l), Zu !== null && xf(Zu, l), un.forEach(t), an.forEach(t);
    for (var u = 0; u < Vu.length; u++) {
      var a = Vu[u];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Vu.length && (u = Vu[0], u.blockedOn === null); )
      ks(u), u.blockedOn === null && Vu.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (a = 0; a < u.length; a += 3) {
        var e = u[a], n = u[a + 1], f = e[kl] || null;
        if (typeof n == "function")
          f || Is(u);
        else if (f) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, f = n[kl] || null)
              i = f.formAction;
            else if (bo(e) !== null) continue;
          } else i = f.action;
          typeof i == "function" ? u[a + 1] = i : (u.splice(a, 3), a -= 3), Is(u);
        }
      }
  }
  function Ps() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return e = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      e !== null && (e(), e = null), a || setTimeout(u, 20);
    }
    function u() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, e = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(u, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), e !== null && (e(), e = null);
      };
    }
  }
  function Eo(l) {
    this._internalRoot = l;
  }
  jf.prototype.render = Eo.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(m(409));
    var u = t.current, a = mt();
    Ls(u, a, l, t, null, null);
  }, jf.prototype.unmount = Eo.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Ls(l.current, 2, null, l, null, null), zf(), t[za] = null;
    }
  };
  function jf(l) {
    this._internalRoot = l;
  }
  jf.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Qo();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < Vu.length && t !== 0 && t < Vu[u].priority; u++) ;
      Vu.splice(u, 0, l), u === 0 && ks(l);
    }
  };
  var lr = A.version;
  if (lr !== "19.3.1")
    throw Error(
      m(
        527,
        lr,
        "19.3.1"
      )
    );
  X.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(m(188)) : (l = Object.keys(l).join(","), Error(m(268, l)));
    return l = Ml(t), l = l !== null ? q(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var g1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gf.isDisabled && Gf.supportsFiber)
      try {
        se = Gf.inject(
          g1
        ), it = Gf;
      } catch {
      }
  }
  return fn.createRoot = function(l, t) {
    if (!p(l)) throw Error(m(299));
    var u = !1, a = "", e = Vv, n = Lv, f = Kv;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Zs(
      l,
      1,
      !1,
      null,
      null,
      u,
      a,
      null,
      e,
      n,
      f,
      Ps
    ), l[za] = t.current, kc(l), new Eo(t);
  }, fn.hydrateRoot = function(l, t, u) {
    if (!p(l)) throw Error(m(299));
    var a = !1, e = "", n = Vv, f = Lv, i = Kv, c = null;
    return u != null && (u.unstable_strictMode === !0 && (a = !0), u.identifierPrefix !== void 0 && (e = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (f = u.onCaughtError), u.onRecoverableError !== void 0 && (i = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = Zs(
      l,
      1,
      !0,
      t,
      u ?? null,
      a,
      e,
      c,
      n,
      f,
      i,
      Ps
    ), t.context = Vs(null), u = t.current, a = mt(), a = Wf(a), e = Du(a), e.callback = null, Mu(u, e, a), u = a, t.current.lanes = u, de(t, u), Ft(t), l[za] = t.current, kc(l), new jf(t);
  }, fn.version = "19.3.1", fn;
}
var vr;
function D1() {
  if (vr) return _o.exports;
  vr = 1;
  function d() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (A) {
        console.error(A);
      }
  }
  return d(), _o.exports = A1(), _o.exports;
}
var M1 = D1(), ga = Co();
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C1 = (d) => d.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Sr = (...d) => d.filter((A, _, m) => !!A && A.trim() !== "" && m.indexOf(A) === _).join(" ").trim();
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var U1 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R1 = ga.forwardRef(
  ({
    color: d = "currentColor",
    size: A = 24,
    strokeWidth: _ = 2,
    absoluteStrokeWidth: m,
    className: p = "",
    children: G,
    iconNode: ll,
    ...Dl
  }, F) => ga.createElement(
    "svg",
    {
      ref: F,
      ...U1,
      width: A,
      height: A,
      stroke: d,
      strokeWidth: m ? Number(_) * 24 / Number(A) : _,
      className: Sr("lucide", p),
      ...Dl
    },
    [
      ...ll.map(([Ml, q]) => ga.createElement(Ml, q)),
      ...Array.isArray(G) ? G : [G]
    ]
  )
);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ba = (d, A) => {
  const _ = ga.forwardRef(
    ({ className: m, ...p }, G) => ga.createElement(R1, {
      ref: G,
      iconNode: A,
      className: Sr(`lucide-${C1(d)}`, m),
      ...p
    })
  );
  return _.displayName = `${d}`, _;
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H1 = ba("Calculator", [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p1 = ba("Delete", [
  [
    "path",
    {
      d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
      key: "1yo7s0"
    }
  ],
  ["path", { d: "m12 9 6 6", key: "anjzzh" }],
  ["path", { d: "m18 9-6 6", key: "1fp51s" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q1 = ba("Divide", [
  ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
  ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
  ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y1 = ba("Equal", [
  ["line", { x1: "5", x2: "19", y1: "9", y2: "9", key: "1nwqeh" }],
  ["line", { x1: "5", x2: "19", y1: "15", y2: "15", key: "g8yjpy" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x1 = ba("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B1 = ba("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j1 = ba("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
function G1({ expression: d, value: A }) {
  return /* @__PURE__ */ Z.jsxs("div", { className: "calc-display", "aria-live": "polite", children: [
    /* @__PURE__ */ Z.jsx("div", { className: "calc-expression", children: d || " " }),
    /* @__PURE__ */ Z.jsx("div", { className: "calc-value", children: A })
  ] });
}
function X1({
  onDigit: d,
  onDecimal: A,
  onOperator: _,
  onEquals: m,
  onClear: p,
  onBackspace: G,
  onSign: ll,
  onPercent: Dl
}) {
  return /* @__PURE__ */ Z.jsxs("div", { className: "calc-keys", children: [
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key key-fn", onClick: p, children: "C" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key key-fn", onClick: ll, "aria-label": "Toggle sign", children: "±" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key key-fn", onClick: Dl, "aria-label": "Percent", children: "%" }),
    /* @__PURE__ */ Z.jsx(
      "button",
      {
        type: "button",
        className: "key key-op",
        onClick: () => _("÷"),
        "aria-label": "Divide",
        children: /* @__PURE__ */ Z.jsx(q1, { size: 20, strokeWidth: 2.2 })
      }
    ),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("7"), children: "7" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("8"), children: "8" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("9"), children: "9" }),
    /* @__PURE__ */ Z.jsx(
      "button",
      {
        type: "button",
        className: "key key-op",
        onClick: () => _("×"),
        "aria-label": "Multiply",
        children: /* @__PURE__ */ Z.jsx(j1, { size: 20, strokeWidth: 2.2 })
      }
    ),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("4"), children: "4" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("5"), children: "5" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("6"), children: "6" }),
    /* @__PURE__ */ Z.jsx(
      "button",
      {
        type: "button",
        className: "key key-op",
        onClick: () => _("−"),
        "aria-label": "Subtract",
        children: /* @__PURE__ */ Z.jsx(x1, { size: 20, strokeWidth: 2.2 })
      }
    ),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("1"), children: "1" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("2"), children: "2" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: () => d("3"), children: "3" }),
    /* @__PURE__ */ Z.jsx(
      "button",
      {
        type: "button",
        className: "key key-op",
        onClick: () => _("+"),
        "aria-label": "Add",
        children: /* @__PURE__ */ Z.jsx(B1, { size: 20, strokeWidth: 2.2 })
      }
    ),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key key-zero", onClick: () => d("0"), children: "0" }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key", onClick: A, children: "." }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key key-fn", onClick: G, "aria-label": "Backspace", children: /* @__PURE__ */ Z.jsx(p1, { size: 20, strokeWidth: 2.2 }) }),
    /* @__PURE__ */ Z.jsx("button", { type: "button", className: "key key-eq", onClick: m, "aria-label": "Equals", children: /* @__PURE__ */ Z.jsx(Y1, { size: 20, strokeWidth: 2.2 }) })
  ] });
}
const cn = {
  display: "0",
  stored: null,
  operator: null,
  lastOperand: null,
  fresh: !0,
  error: !1,
  expression: ""
}, br = 12;
function Sa(d) {
  if (!Number.isFinite(d))
    return "Error";
  const A = Number.parseFloat(d.toPrecision(12));
  if (Object.is(A, -0))
    return "0";
  const _ = Math.abs(A);
  if (_ !== 0 && (_ >= 1e12 || _ < 1e-9))
    return A.toExponential(6).replace(/\.?0+e/, "e");
  const m = String(A);
  if (m.includes("e"))
    return m;
  const [p, G] = m.split(".");
  return G ? `${p}.${G.slice(0, br)}`.replace(/\.?0+$/, "") || "0" : p;
}
function Uo(d) {
  return Number(d);
}
function Tr(d, A, _) {
  switch (A) {
    case "+":
      return d + _;
    case "−":
      return d - _;
    case "×":
      return d * _;
    case "÷":
      return _ === 0 ? Number.NaN : d / _;
  }
}
function Er() {
  return {
    display: "Error",
    stored: null,
    operator: null,
    lastOperand: null,
    fresh: !0,
    error: !0,
    expression: ""
  };
}
function yr(d, A) {
  return d.error ? { ...cn, display: A, fresh: !1 } : d.fresh || d.display === "0" ? { ...d, display: A, lastOperand: null, fresh: !1 } : d.display.replace("-", "").replace(".", "").length >= br ? d : { ...d, display: d.display + A, fresh: !1 };
}
function sr(d) {
  return d.error ? { ...cn, display: "0.", fresh: !1 } : d.fresh ? { ...d, display: "0.", lastOperand: null, fresh: !1 } : d.display.includes(".") ? d : { ...d, display: `${d.display}.`, fresh: !1 };
}
function rr() {
  return cn;
}
function dr(d) {
  if (d.error || d.fresh)
    return d.error ? cn : d;
  const A = d.display.slice(0, -1);
  return A === "" || A === "-" || A === "-0" ? { ...d, display: "0", fresh: !0 } : { ...d, display: A };
}
function Q1(d) {
  return d.error || d.display === "0" ? d : d.display.startsWith("-") ? { ...d, display: d.display.slice(1), fresh: !1 } : { ...d, display: `-${d.display}`, fresh: !1 };
}
function mr(d) {
  if (d.error)
    return d;
  const A = Uo(d.display), _ = d.stored !== null && d.operator ? d.stored * A / 100 : A / 100;
  return {
    ...d,
    display: Sa(_),
    lastOperand: null,
    fresh: !0
  };
}
function hr(d, A) {
  if (d.error)
    return d;
  const _ = Uo(d.display);
  if (d.stored !== null && d.operator && !d.fresh) {
    const m = Tr(d.stored, d.operator, _);
    return Number.isFinite(m) ? {
      display: Sa(m),
      stored: m,
      operator: A,
      lastOperand: null,
      fresh: !0,
      error: !1,
      expression: `${Sa(m)} ${A}`
    } : Er();
  }
  return {
    ...d,
    stored: _,
    operator: A,
    lastOperand: null,
    fresh: !0,
    expression: `${Sa(_)} ${A}`
  };
}
function gr(d) {
  if (d.error || d.operator === null || d.stored === null)
    return d;
  const A = d.fresh && d.lastOperand !== null ? d.lastOperand : Uo(d.display), _ = Tr(d.stored, d.operator, A);
  return Number.isFinite(_) ? {
    display: Sa(_),
    stored: _,
    operator: d.operator,
    lastOperand: A,
    fresh: !0,
    error: !1,
    expression: `${Sa(d.stored)} ${d.operator} ${Sa(A)} =`
  } : Er();
}
function Z1(d) {
  var _, m;
  const A = ((_ = d == null ? void 0 : d.name) == null ? void 0 : _.trim()) || ((m = d == null ? void 0 : d.username) == null ? void 0 : m.trim());
  return A ? `Signed in as ${A}` : null;
}
function V1({ user: d }) {
  const [A, _] = ga.useState(cn), m = Z1(d);
  return ga.useEffect(() => {
    function p(G) {
      if (G.metaKey || G.ctrlKey || G.altKey)
        return;
      const ll = G.key;
      if (ll >= "0" && ll <= "9") {
        G.preventDefault(), _((F) => yr(F, ll));
        return;
      }
      if (ll === ".") {
        G.preventDefault(), _((F) => sr(F));
        return;
      }
      const Dl = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
      };
      if (ll in Dl) {
        G.preventDefault(), _((F) => hr(F, Dl[ll]));
        return;
      }
      if (ll === "Enter" || ll === "=") {
        G.preventDefault(), _((F) => gr(F));
        return;
      }
      if (ll === "Escape" || ll === "c" || ll === "C") {
        G.preventDefault(), _(rr());
        return;
      }
      if (ll === "Backspace") {
        G.preventDefault(), _((F) => dr(F));
        return;
      }
      ll === "%" && (G.preventDefault(), _((F) => mr(F)));
    }
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, []), /* @__PURE__ */ Z.jsx("div", { className: "calc-static-root", children: /* @__PURE__ */ Z.jsxs("section", { className: "calc-card", "aria-label": "Calculator", children: [
    /* @__PURE__ */ Z.jsx("header", { className: "calc-header", children: /* @__PURE__ */ Z.jsxs("div", { className: "calc-brand", children: [
      /* @__PURE__ */ Z.jsx("span", { className: "calc-mark", "aria-hidden": "true", children: /* @__PURE__ */ Z.jsx(H1, { size: 18, strokeWidth: 2.2 }) }),
      /* @__PURE__ */ Z.jsxs("div", { children: [
        /* @__PURE__ */ Z.jsx("h1", { children: "Calculator" }),
        m ? /* @__PURE__ */ Z.jsx("p", { className: "calc-hello", children: m }) : /* @__PURE__ */ Z.jsx("p", { className: "calc-hello", children: "Client-side arithmetic" })
      ] })
    ] }) }),
    /* @__PURE__ */ Z.jsx(G1, { expression: A.expression, value: A.display }),
    /* @__PURE__ */ Z.jsx(
      X1,
      {
        onDigit: (p) => _((G) => yr(G, p)),
        onDecimal: () => _((p) => sr(p)),
        onOperator: (p) => _((G) => hr(G, p)),
        onEquals: () => _((p) => gr(p)),
        onClear: () => _(rr()),
        onBackspace: () => _((p) => dr(p)),
        onSign: () => _((p) => Q1(p)),
        onPercent: () => _((p) => mr(p))
      }
    )
  ] }) });
}
const zr = ".calc-static-root{--ink: #0f172a;--muted: #64748b;--line: #e2e8f0;--sky: #0ea5e9;--sky-dim: #0284c7;--slate: #0f172a;--bg: #f8fafc;--card: #ffffff;--key: #f8fafc;--fn: #e2e8f0;color:var(--ink);font-family:Segoe UI,ui-sans-serif,system-ui,sans-serif;min-height:100%;background:radial-gradient(1200px 400px at 50% -80px,rgba(14,165,233,.12),transparent 60%),var(--bg);padding:1.5rem 1.25rem 2rem;box-sizing:border-box}.calc-static-root *,.calc-static-root *:before,.calc-static-root *:after{box-sizing:border-box}.calc-card{width:min(100%,22.5rem);margin:0 auto;padding:1.15rem 1.15rem 1.25rem;background:var(--card);border:1px solid var(--line);border-radius:20px;box-shadow:0 1px 2px #0f172a0a,0 18px 40px #0f172a14}.calc-header{margin-bottom:.9rem}.calc-brand{display:flex;align-items:center;gap:.7rem}.calc-mark{display:grid;place-items:center;width:2.15rem;height:2.15rem;border-radius:10px;background:var(--slate);color:#e0f2fe}.calc-card h1{margin:0;font-size:1.05rem;letter-spacing:-.02em}.calc-hello{margin:.1rem 0 0;color:var(--muted);font-size:.8rem}.calc-display{margin-bottom:.95rem;padding:.9rem 1rem .85rem;border-radius:14px;background:linear-gradient(180deg,#0f172a,#1e293b);color:#f8fafc;box-shadow:inset 0 1px #ffffff0f}.calc-expression{min-height:1.15rem;color:#94a3b8;font-size:.82rem;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.calc-value{margin-top:.2rem;font-size:2.15rem;font-weight:650;letter-spacing:-.03em;text-align:right;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.calc-keys{display:grid;grid-template-columns:repeat(4,1fr);gap:.55rem}.key{display:grid;place-items:center;min-height:3.15rem;border:0;border-radius:12px;background:var(--key);color:var(--ink);font:inherit;font-size:1.15rem;font-weight:650;cursor:pointer;box-shadow:0 1px #0f172a0a;transition:transform 80ms ease,background 80ms ease,box-shadow 80ms ease}.key:hover{background:#eef2f7}.key:active{transform:translateY(1px)}.key:focus-visible{outline:2px solid var(--sky);outline-offset:2px}.key-fn{background:var(--fn);color:#334155}.key-fn:hover{background:#dbe3ee}.key-op{background:#e0f2fe;color:var(--sky-dim)}.key-op:hover{background:#bae6fd}.key-eq{background:var(--sky);color:#fff}.key-eq:hover{background:var(--sky-dim)}.key-zero{grid-column:span 1}@media(max-width:420px){.calc-static-root{padding:1rem .75rem 1.25rem}.calc-value{font-size:1.85rem}}", Mo = /* @__PURE__ */ new Map();
function L1(d) {
  d.style.textContent = zr, d.root.render(/* @__PURE__ */ Z.jsx(V1, { user: d.context.user }));
}
function J1(d, A) {
  K1(d);
  const _ = document.createElement("style");
  _.setAttribute("data-gatedock-app", "calc-static"), _.textContent = zr, document.head.appendChild(_);
  const p = { root: M1.createRoot(d), context: A, style: _ };
  Mo.set(d, p), L1(p);
}
function K1(d) {
  const A = Mo.get(d);
  A && (A.root.unmount(), A.style.remove(), Mo.delete(d)), d.replaceChildren();
}
export {
  J1 as mount,
  K1 as unmount
};
