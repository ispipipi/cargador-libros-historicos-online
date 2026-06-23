import { u as utils, r as readSync, w as writeFileSync } from "./xlsx-DsKvHjnC.js";
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
function getDefaultExportFromCjs(x2) {
  return x2 && x2.__esModule && Object.prototype.hasOwnProperty.call(x2, "default") ? x2["default"] : x2;
}
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
var react = { exports: {} };
var react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1 = Symbol.for("react.element"), n$1 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t = Symbol.for("react.provider"), u = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
function A$1(a) {
  if (null === a || "object" !== typeof a) return null;
  a = z$1 && a[z$1] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var B$1 = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, C$1 = Object.assign, D$1 = {};
function E$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
E$1.prototype.isReactComponent = {};
E$1.prototype.setState = function(a, b) {
  if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, a, b, "setState");
};
E$1.prototype.forceUpdate = function(a) {
  this.updater.enqueueForceUpdate(this, a, "forceUpdate");
};
function F() {
}
F.prototype = E$1.prototype;
function G$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
var H$1 = G$1.prototype = new F();
H$1.constructor = G$1;
C$1(H$1, E$1.prototype);
H$1.isPureReactComponent = true;
var I$1 = Array.isArray, J = Object.prototype.hasOwnProperty, K$1 = { current: null }, L$1 = { key: true, ref: true, __self: true, __source: true };
function M$1(a, b, e) {
  var d, c = {}, k2 = null, h = null;
  if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L$1.hasOwnProperty(d) && (c[d] = b[d]);
  var g = arguments.length - 2;
  if (1 === g) c.children = e;
  else if (1 < g) {
    for (var f2 = Array(g), m2 = 0; m2 < g; m2++) f2[m2] = arguments[m2 + 2];
    c.children = f2;
  }
  if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
  return { $$typeof: l$1, type: a, key: k2, ref: h, props: c, _owner: K$1.current };
}
function N$1(a, b) {
  return { $$typeof: l$1, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
}
function O$1(a) {
  return "object" === typeof a && null !== a && a.$$typeof === l$1;
}
function escape(a) {
  var b = { "=": "=0", ":": "=2" };
  return "$" + a.replace(/[=:]/g, function(a2) {
    return b[a2];
  });
}
var P$1 = /\/+/g;
function Q$1(a, b) {
  return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
}
function R$1(a, b, e, d, c) {
  var k2 = typeof a;
  if ("undefined" === k2 || "boolean" === k2) a = null;
  var h = false;
  if (null === a) h = true;
  else switch (k2) {
    case "string":
    case "number":
      h = true;
      break;
    case "object":
      switch (a.$$typeof) {
        case l$1:
        case n$1:
          h = true;
      }
  }
  if (h) return h = a, c = c(h), a = "" === d ? "." + Q$1(h, 0) : d, I$1(c) ? (e = "", null != a && (e = a.replace(P$1, "$&/") + "/"), R$1(c, b, e, "", function(a2) {
    return a2;
  })) : null != c && (O$1(c) && (c = N$1(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P$1, "$&/") + "/") + a)), b.push(c)), 1;
  h = 0;
  d = "" === d ? "." : d + ":";
  if (I$1(a)) for (var g = 0; g < a.length; g++) {
    k2 = a[g];
    var f2 = d + Q$1(k2, g);
    h += R$1(k2, b, e, f2, c);
  }
  else if (f2 = A$1(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f2 = d + Q$1(k2, g++), h += R$1(k2, b, e, f2, c);
  else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
  return h;
}
function S$1(a, b, e) {
  if (null == a) return a;
  var d = [], c = 0;
  R$1(a, d, "", "", function(a2) {
    return b.call(e, a2, c++);
  });
  return d;
}
function T$1(a) {
  if (-1 === a._status) {
    var b = a._result;
    b = b();
    b.then(function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
    }, function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
    });
    -1 === a._status && (a._status = 0, a._result = b);
  }
  if (1 === a._status) return a._result.default;
  throw a._result;
}
var U$1 = { current: null }, V$1 = { transition: null }, W$1 = { ReactCurrentDispatcher: U$1, ReactCurrentBatchConfig: V$1, ReactCurrentOwner: K$1 };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = { map: S$1, forEach: function(a, b, e) {
  S$1(a, function() {
    b.apply(this, arguments);
  }, e);
}, count: function(a) {
  var b = 0;
  S$1(a, function() {
    b++;
  });
  return b;
}, toArray: function(a) {
  return S$1(a, function(a2) {
    return a2;
  }) || [];
}, only: function(a) {
  if (!O$1(a)) throw Error("React.Children.only expected to receive a single React element child.");
  return a;
} };
react_production_min.Component = E$1;
react_production_min.Fragment = p$2;
react_production_min.Profiler = r;
react_production_min.PureComponent = G$1;
react_production_min.StrictMode = q$1;
react_production_min.Suspense = w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1;
react_production_min.act = X$1;
react_production_min.cloneElement = function(a, b, e) {
  if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
  var d = C$1({}, a.props), c = a.key, k2 = a.ref, h = a._owner;
  if (null != b) {
    void 0 !== b.ref && (k2 = b.ref, h = K$1.current);
    void 0 !== b.key && (c = "" + b.key);
    if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
    for (f2 in b) J.call(b, f2) && !L$1.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
  }
  var f2 = arguments.length - 2;
  if (1 === f2) d.children = e;
  else if (1 < f2) {
    g = Array(f2);
    for (var m2 = 0; m2 < f2; m2++) g[m2] = arguments[m2 + 2];
    d.children = g;
  }
  return { $$typeof: l$1, type: a.type, key: c, ref: k2, props: d, _owner: h };
};
react_production_min.createContext = function(a) {
  a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
  a.Provider = { $$typeof: t, _context: a };
  return a.Consumer = a;
};
react_production_min.createElement = M$1;
react_production_min.createFactory = function(a) {
  var b = M$1.bind(null, a);
  b.type = a;
  return b;
};
react_production_min.createRef = function() {
  return { current: null };
};
react_production_min.forwardRef = function(a) {
  return { $$typeof: v$1, render: a };
};
react_production_min.isValidElement = O$1;
react_production_min.lazy = function(a) {
  return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T$1 };
};
react_production_min.memo = function(a, b) {
  return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
};
react_production_min.startTransition = function(a) {
  var b = V$1.transition;
  V$1.transition = {};
  try {
    a();
  } finally {
    V$1.transition = b;
  }
};
react_production_min.unstable_act = X$1;
react_production_min.useCallback = function(a, b) {
  return U$1.current.useCallback(a, b);
};
react_production_min.useContext = function(a) {
  return U$1.current.useContext(a);
};
react_production_min.useDebugValue = function() {
};
react_production_min.useDeferredValue = function(a) {
  return U$1.current.useDeferredValue(a);
};
react_production_min.useEffect = function(a, b) {
  return U$1.current.useEffect(a, b);
};
react_production_min.useId = function() {
  return U$1.current.useId();
};
react_production_min.useImperativeHandle = function(a, b, e) {
  return U$1.current.useImperativeHandle(a, b, e);
};
react_production_min.useInsertionEffect = function(a, b) {
  return U$1.current.useInsertionEffect(a, b);
};
react_production_min.useLayoutEffect = function(a, b) {
  return U$1.current.useLayoutEffect(a, b);
};
react_production_min.useMemo = function(a, b) {
  return U$1.current.useMemo(a, b);
};
react_production_min.useReducer = function(a, b, e) {
  return U$1.current.useReducer(a, b, e);
};
react_production_min.useRef = function(a) {
  return U$1.current.useRef(a);
};
react_production_min.useState = function(a) {
  return U$1.current.useState(a);
};
react_production_min.useSyncExternalStore = function(a, b, e) {
  return U$1.current.useSyncExternalStore(a, b, e);
};
react_production_min.useTransition = function() {
  return U$1.current.useTransition();
};
react_production_min.version = "18.3.1";
{
  react.exports = react_production_min;
}
var reactExports = react.exports;
const React = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f = reactExports, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m$1 = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p$1 = { key: true, ref: true, __self: true, __source: true };
function q(c, a, g) {
  var b, d = {}, e = null, h = null;
  void 0 !== g && (e = "" + g);
  void 0 !== a.key && (e = "" + a.key);
  void 0 !== a.ref && (h = a.ref);
  for (b in a) m$1.call(a, b) && !p$1.hasOwnProperty(b) && (d[b] = a[b]);
  if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
  return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
}
reactJsxRuntime_production_min.Fragment = l;
reactJsxRuntime_production_min.jsx = q;
reactJsxRuntime_production_min.jsxs = q;
{
  jsxRuntime.exports = reactJsxRuntime_production_min;
}
var jsxRuntimeExports = jsxRuntime.exports;
var client = {};
var reactDom = { exports: {} };
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(exports) {
  function f2(a, b) {
    var c = a.length;
    a.push(b);
    a: for (; 0 < c; ) {
      var d = c - 1 >>> 1, e = a[d];
      if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
      else break a;
    }
  }
  function h(a) {
    return 0 === a.length ? null : a[0];
  }
  function k2(a) {
    if (0 === a.length) return null;
    var b = a[0], c = a.pop();
    if (c !== b) {
      a[0] = c;
      a: for (var d = 0, e = a.length, w2 = e >>> 1; d < w2; ) {
        var m2 = 2 * (d + 1) - 1, C2 = a[m2], n2 = m2 + 1, x2 = a[n2];
        if (0 > g(C2, c)) n2 < e && 0 > g(x2, C2) ? (a[d] = x2, a[n2] = c, d = n2) : (a[d] = C2, a[m2] = c, d = m2);
        else if (n2 < e && 0 > g(x2, c)) a[d] = x2, a[n2] = c, d = n2;
        else break a;
      }
    }
    return b;
  }
  function g(a, b) {
    var c = a.sortIndex - b.sortIndex;
    return 0 !== c ? c : a.id - b.id;
  }
  if ("object" === typeof performance && "function" === typeof performance.now) {
    var l2 = performance;
    exports.unstable_now = function() {
      return l2.now();
    };
  } else {
    var p2 = Date, q2 = p2.now();
    exports.unstable_now = function() {
      return p2.now() - q2;
    };
  }
  var r2 = [], t2 = [], u2 = 1, v2 = null, y2 = 3, z2 = false, A2 = false, B2 = false, D2 = "function" === typeof setTimeout ? setTimeout : null, E2 = "function" === typeof clearTimeout ? clearTimeout : null, F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
  "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function G2(a) {
    for (var b = h(t2); null !== b; ) {
      if (null === b.callback) k2(t2);
      else if (b.startTime <= a) k2(t2), b.sortIndex = b.expirationTime, f2(r2, b);
      else break;
      b = h(t2);
    }
  }
  function H2(a) {
    B2 = false;
    G2(a);
    if (!A2) if (null !== h(r2)) A2 = true, I2(J2);
    else {
      var b = h(t2);
      null !== b && K2(H2, b.startTime - a);
    }
  }
  function J2(a, b) {
    A2 = false;
    B2 && (B2 = false, E2(L2), L2 = -1);
    z2 = true;
    var c = y2;
    try {
      G2(b);
      for (v2 = h(r2); null !== v2 && (!(v2.expirationTime > b) || a && !M2()); ) {
        var d = v2.callback;
        if ("function" === typeof d) {
          v2.callback = null;
          y2 = v2.priorityLevel;
          var e = d(v2.expirationTime <= b);
          b = exports.unstable_now();
          "function" === typeof e ? v2.callback = e : v2 === h(r2) && k2(r2);
          G2(b);
        } else k2(r2);
        v2 = h(r2);
      }
      if (null !== v2) var w2 = true;
      else {
        var m2 = h(t2);
        null !== m2 && K2(H2, m2.startTime - b);
        w2 = false;
      }
      return w2;
    } finally {
      v2 = null, y2 = c, z2 = false;
    }
  }
  var N2 = false, O2 = null, L2 = -1, P2 = 5, Q2 = -1;
  function M2() {
    return exports.unstable_now() - Q2 < P2 ? false : true;
  }
  function R2() {
    if (null !== O2) {
      var a = exports.unstable_now();
      Q2 = a;
      var b = true;
      try {
        b = O2(true, a);
      } finally {
        b ? S2() : (N2 = false, O2 = null);
      }
    } else N2 = false;
  }
  var S2;
  if ("function" === typeof F2) S2 = function() {
    F2(R2);
  };
  else if ("undefined" !== typeof MessageChannel) {
    var T2 = new MessageChannel(), U2 = T2.port2;
    T2.port1.onmessage = R2;
    S2 = function() {
      U2.postMessage(null);
    };
  } else S2 = function() {
    D2(R2, 0);
  };
  function I2(a) {
    O2 = a;
    N2 || (N2 = true, S2());
  }
  function K2(a, b) {
    L2 = D2(function() {
      a(exports.unstable_now());
    }, b);
  }
  exports.unstable_IdlePriority = 5;
  exports.unstable_ImmediatePriority = 1;
  exports.unstable_LowPriority = 4;
  exports.unstable_NormalPriority = 3;
  exports.unstable_Profiling = null;
  exports.unstable_UserBlockingPriority = 2;
  exports.unstable_cancelCallback = function(a) {
    a.callback = null;
  };
  exports.unstable_continueExecution = function() {
    A2 || z2 || (A2 = true, I2(J2));
  };
  exports.unstable_forceFrameRate = function(a) {
    0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
  };
  exports.unstable_getCurrentPriorityLevel = function() {
    return y2;
  };
  exports.unstable_getFirstCallbackNode = function() {
    return h(r2);
  };
  exports.unstable_next = function(a) {
    switch (y2) {
      case 1:
      case 2:
      case 3:
        var b = 3;
        break;
      default:
        b = y2;
    }
    var c = y2;
    y2 = b;
    try {
      return a();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_pauseExecution = function() {
  };
  exports.unstable_requestPaint = function() {
  };
  exports.unstable_runWithPriority = function(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        a = 3;
    }
    var c = y2;
    y2 = a;
    try {
      return b();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_scheduleCallback = function(a, b, c) {
    var d = exports.unstable_now();
    "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
    switch (a) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5e3;
    }
    e = c + e;
    a = { id: u2++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
    c > d ? (a.sortIndex = c, f2(t2, a), null === h(r2) && a === h(t2) && (B2 ? (E2(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e, f2(r2, a), A2 || z2 || (A2 = true, I2(J2)));
    return a;
  };
  exports.unstable_shouldYield = M2;
  exports.unstable_wrapCallback = function(a) {
    var b = y2;
    return function() {
      var c = y2;
      y2 = b;
      try {
        return a.apply(this, arguments);
      } finally {
        y2 = c;
      }
    };
  };
})(scheduler_production_min);
{
  scheduler.exports = scheduler_production_min;
}
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa = reactExports, ca = schedulerExports;
function p(a) {
  for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
  return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var da = /* @__PURE__ */ new Set(), ea = {};
function fa(a, b) {
  ha(a, b);
  ha(a + "Capture", b);
}
function ha(a, b) {
  ea[a] = b;
  for (a = 0; a < b.length; a++) da.add(b[a]);
}
var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
function oa(a) {
  if (ja.call(ma, a)) return true;
  if (ja.call(la, a)) return false;
  if (ka.test(a)) return ma[a] = true;
  la[a] = true;
  return false;
}
function pa(a, b, c, d) {
  if (null !== c && 0 === c.type) return false;
  switch (typeof b) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      if (d) return false;
      if (null !== c) return !c.acceptsBooleans;
      a = a.toLowerCase().slice(0, 5);
      return "data-" !== a && "aria-" !== a;
    default:
      return false;
  }
}
function qa(a, b, c, d) {
  if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
  if (d) return false;
  if (null !== c) switch (c.type) {
    case 3:
      return !b;
    case 4:
      return false === b;
    case 5:
      return isNaN(b);
    case 6:
      return isNaN(b) || 1 > b;
  }
  return false;
}
function v(a, b, c, d, e, f2, g) {
  this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
  this.attributeName = d;
  this.attributeNamespace = e;
  this.mustUseProperty = c;
  this.propertyName = a;
  this.type = b;
  this.sanitizeURL = f2;
  this.removeEmptyString = g;
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
  z[a] = new v(a, 0, false, a, null, false, false);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
  var b = a[0];
  z[b] = new v(b, 1, false, a[1], null, false, false);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
  z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
  z[a] = new v(a, 2, false, a, null, false, false);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
  z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
});
["checked", "multiple", "muted", "selected"].forEach(function(a) {
  z[a] = new v(a, 3, true, a, null, false, false);
});
["capture", "download"].forEach(function(a) {
  z[a] = new v(a, 4, false, a, null, false, false);
});
["cols", "rows", "size", "span"].forEach(function(a) {
  z[a] = new v(a, 6, false, a, null, false, false);
});
["rowSpan", "start"].forEach(function(a) {
  z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
});
var ra = /[\-:]([a-z])/g;
function sa(a) {
  return a[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
  var b = a.replace(
    ra,
    sa
  );
  z[b] = new v(b, 1, false, a, null, false, false);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
});
["tabIndex", "crossOrigin"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
});
z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
["src", "href", "action", "formAction"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
});
function ta(a, b, c, d) {
  var e = z.hasOwnProperty(b) ? z[b] : null;
  if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
}
var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy");
var Ia = Symbol.for("react.offscreen");
var Ja = Symbol.iterator;
function Ka(a) {
  if (null === a || "object" !== typeof a) return null;
  a = Ja && a[Ja] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var A = Object.assign, La;
function Ma(a) {
  if (void 0 === La) try {
    throw Error();
  } catch (c) {
    var b = c.stack.trim().match(/\n( *(at )?)/);
    La = b && b[1] || "";
  }
  return "\n" + La + a;
}
var Na = false;
function Oa(a, b) {
  if (!a || Na) return "";
  Na = true;
  var c = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (b) if (b = function() {
      throw Error();
    }, Object.defineProperty(b.prototype, "props", { set: function() {
      throw Error();
    } }), "object" === typeof Reflect && Reflect.construct) {
      try {
        Reflect.construct(b, []);
      } catch (l2) {
        var d = l2;
      }
      Reflect.construct(a, [], b);
    } else {
      try {
        b.call();
      } catch (l2) {
        d = l2;
      }
      a.call(b.prototype);
    }
    else {
      try {
        throw Error();
      } catch (l2) {
        d = l2;
      }
      a();
    }
  } catch (l2) {
    if (l2 && d && "string" === typeof l2.stack) {
      for (var e = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e.length - 1, h = f2.length - 1; 1 <= g && 0 <= h && e[g] !== f2[h]; ) h--;
      for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f2[h]) {
        if (1 !== g || 1 !== h) {
          do
            if (g--, h--, 0 > h || e[g] !== f2[h]) {
              var k2 = "\n" + e[g].replace(" at new ", " at ");
              a.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a.displayName));
              return k2;
            }
          while (1 <= g && 0 <= h);
        }
        break;
      }
    }
  } finally {
    Na = false, Error.prepareStackTrace = c;
  }
  return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
}
function Pa(a) {
  switch (a.tag) {
    case 5:
      return Ma(a.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return a = Oa(a.type, false), a;
    case 11:
      return a = Oa(a.type.render, false), a;
    case 1:
      return a = Oa(a.type, true), a;
    default:
      return "";
  }
}
function Qa(a) {
  if (null == a) return null;
  if ("function" === typeof a) return a.displayName || a.name || null;
  if ("string" === typeof a) return a;
  switch (a) {
    case ya:
      return "Fragment";
    case wa:
      return "Portal";
    case Aa:
      return "Profiler";
    case za:
      return "StrictMode";
    case Ea:
      return "Suspense";
    case Fa:
      return "SuspenseList";
  }
  if ("object" === typeof a) switch (a.$$typeof) {
    case Ca:
      return (a.displayName || "Context") + ".Consumer";
    case Ba:
      return (a._context.displayName || "Context") + ".Provider";
    case Da:
      var b = a.render;
      a = a.displayName;
      a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
      return a;
    case Ga:
      return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
    case Ha:
      b = a._payload;
      a = a._init;
      try {
        return Qa(a(b));
      } catch (c) {
      }
  }
  return null;
}
function Ra(a) {
  var b = a.type;
  switch (a.tag) {
    case 24:
      return "Cache";
    case 9:
      return (b.displayName || "Context") + ".Consumer";
    case 10:
      return (b._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return b;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(b);
    case 8:
      return b === za ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if ("function" === typeof b) return b.displayName || b.name || null;
      if ("string" === typeof b) return b;
  }
  return null;
}
function Sa(a) {
  switch (typeof a) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return a;
    case "object":
      return a;
    default:
      return "";
  }
}
function Ta(a) {
  var b = a.type;
  return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
}
function Ua(a) {
  var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
  if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
    var e = c.get, f2 = c.set;
    Object.defineProperty(a, b, { configurable: true, get: function() {
      return e.call(this);
    }, set: function(a2) {
      d = "" + a2;
      f2.call(this, a2);
    } });
    Object.defineProperty(a, b, { enumerable: c.enumerable });
    return { getValue: function() {
      return d;
    }, setValue: function(a2) {
      d = "" + a2;
    }, stopTracking: function() {
      a._valueTracker = null;
      delete a[b];
    } };
  }
}
function Va(a) {
  a._valueTracker || (a._valueTracker = Ua(a));
}
function Wa(a) {
  if (!a) return false;
  var b = a._valueTracker;
  if (!b) return true;
  var c = b.getValue();
  var d = "";
  a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
  a = d;
  return a !== c ? (b.setValue(a), true) : false;
}
function Xa(a) {
  a = a || ("undefined" !== typeof document ? document : void 0);
  if ("undefined" === typeof a) return null;
  try {
    return a.activeElement || a.body;
  } catch (b) {
    return a.body;
  }
}
function Ya(a, b) {
  var c = b.checked;
  return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
}
function Za(a, b) {
  var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
  c = Sa(null != b.value ? b.value : c);
  a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
}
function ab(a, b) {
  b = b.checked;
  null != b && ta(a, "checked", b, false);
}
function bb(a, b) {
  ab(a, b);
  var c = Sa(b.value), d = b.type;
  if (null != c) if ("number" === d) {
    if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
  } else a.value !== "" + c && (a.value = "" + c);
  else if ("submit" === d || "reset" === d) {
    a.removeAttribute("value");
    return;
  }
  b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
  null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
}
function db(a, b, c) {
  if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
    var d = b.type;
    if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
    b = "" + a._wrapperState.initialValue;
    c || b === a.value || (a.value = b);
    a.defaultValue = b;
  }
  c = a.name;
  "" !== c && (a.name = "");
  a.defaultChecked = !!a._wrapperState.initialChecked;
  "" !== c && (a.name = c);
}
function cb(a, b, c) {
  if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
}
var eb = Array.isArray;
function fb(a, b, c, d) {
  a = a.options;
  if (b) {
    b = {};
    for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
    for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
  } else {
    c = "" + Sa(c);
    b = null;
    for (e = 0; e < a.length; e++) {
      if (a[e].value === c) {
        a[e].selected = true;
        d && (a[e].defaultSelected = true);
        return;
      }
      null !== b || a[e].disabled || (b = a[e]);
    }
    null !== b && (b.selected = true);
  }
}
function gb(a, b) {
  if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
  return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
}
function hb(a, b) {
  var c = b.value;
  if (null == c) {
    c = b.children;
    b = b.defaultValue;
    if (null != c) {
      if (null != b) throw Error(p(92));
      if (eb(c)) {
        if (1 < c.length) throw Error(p(93));
        c = c[0];
      }
      b = c;
    }
    null == b && (b = "");
    c = b;
  }
  a._wrapperState = { initialValue: Sa(c) };
}
function ib(a, b) {
  var c = Sa(b.value), d = Sa(b.defaultValue);
  null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
  null != d && (a.defaultValue = "" + d);
}
function jb(a) {
  var b = a.textContent;
  b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
}
function kb(a) {
  switch (a) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(a, b) {
  return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
}
var mb, nb = function(a) {
  return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
    MSApp.execUnsafeLocalFunction(function() {
      return a(b, c, d, e);
    });
  } : a;
}(function(a, b) {
  if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
  else {
    mb = mb || document.createElement("div");
    mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
    for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
    for (; b.firstChild; ) a.appendChild(b.firstChild);
  }
});
function ob(a, b) {
  if (b) {
    var c = a.firstChild;
    if (c && c === a.lastChild && 3 === c.nodeType) {
      c.nodeValue = b;
      return;
    }
  }
  a.textContent = b;
}
var pb = {
  animationIterationCount: true,
  aspectRatio: true,
  borderImageOutset: true,
  borderImageSlice: true,
  borderImageWidth: true,
  boxFlex: true,
  boxFlexGroup: true,
  boxOrdinalGroup: true,
  columnCount: true,
  columns: true,
  flex: true,
  flexGrow: true,
  flexPositive: true,
  flexShrink: true,
  flexNegative: true,
  flexOrder: true,
  gridArea: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowSpan: true,
  gridRowStart: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnSpan: true,
  gridColumnStart: true,
  fontWeight: true,
  lineClamp: true,
  lineHeight: true,
  opacity: true,
  order: true,
  orphans: true,
  tabSize: true,
  widows: true,
  zIndex: true,
  zoom: true,
  fillOpacity: true,
  floodOpacity: true,
  stopOpacity: true,
  strokeDasharray: true,
  strokeDashoffset: true,
  strokeMiterlimit: true,
  strokeOpacity: true,
  strokeWidth: true
}, qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function(a) {
  qb.forEach(function(b) {
    b = b + a.charAt(0).toUpperCase() + a.substring(1);
    pb[b] = pb[a];
  });
});
function rb(a, b, c) {
  return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
}
function sb(a, b) {
  a = a.style;
  for (var c in b) if (b.hasOwnProperty(c)) {
    var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
    "float" === c && (c = "cssFloat");
    d ? a.setProperty(c, e) : a[c] = e;
  }
}
var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function ub(a, b) {
  if (b) {
    if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
    if (null != b.dangerouslySetInnerHTML) {
      if (null != b.children) throw Error(p(60));
      if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
    }
    if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
  }
}
function vb(a, b) {
  if (-1 === a.indexOf("-")) return "string" === typeof b.is;
  switch (a) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return false;
    default:
      return true;
  }
}
var wb = null;
function xb(a) {
  a = a.target || a.srcElement || window;
  a.correspondingUseElement && (a = a.correspondingUseElement);
  return 3 === a.nodeType ? a.parentNode : a;
}
var yb = null, zb = null, Ab = null;
function Bb(a) {
  if (a = Cb(a)) {
    if ("function" !== typeof yb) throw Error(p(280));
    var b = a.stateNode;
    b && (b = Db(b), yb(a.stateNode, a.type, b));
  }
}
function Eb(a) {
  zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
}
function Fb() {
  if (zb) {
    var a = zb, b = Ab;
    Ab = zb = null;
    Bb(a);
    if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
  }
}
function Gb(a, b) {
  return a(b);
}
function Hb() {
}
var Ib = false;
function Jb(a, b, c) {
  if (Ib) return a(b, c);
  Ib = true;
  try {
    return Gb(a, b, c);
  } finally {
    if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
  }
}
function Kb(a, b) {
  var c = a.stateNode;
  if (null === c) return null;
  var d = Db(c);
  if (null === d) return null;
  c = d[b];
  a: switch (b) {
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
      (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
      a = !d;
      break a;
    default:
      a = false;
  }
  if (a) return null;
  if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
  return c;
}
var Lb = false;
if (ia) try {
  var Mb = {};
  Object.defineProperty(Mb, "passive", { get: function() {
    Lb = true;
  } });
  window.addEventListener("test", Mb, Mb);
  window.removeEventListener("test", Mb, Mb);
} catch (a) {
  Lb = false;
}
function Nb(a, b, c, d, e, f2, g, h, k2) {
  var l2 = Array.prototype.slice.call(arguments, 3);
  try {
    b.apply(c, l2);
  } catch (m2) {
    this.onError(m2);
  }
}
var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
  Ob = true;
  Pb = a;
} };
function Tb(a, b, c, d, e, f2, g, h, k2) {
  Ob = false;
  Pb = null;
  Nb.apply(Sb, arguments);
}
function Ub(a, b, c, d, e, f2, g, h, k2) {
  Tb.apply(this, arguments);
  if (Ob) {
    if (Ob) {
      var l2 = Pb;
      Ob = false;
      Pb = null;
    } else throw Error(p(198));
    Qb || (Qb = true, Rb = l2);
  }
}
function Vb(a) {
  var b = a, c = a;
  if (a.alternate) for (; b.return; ) b = b.return;
  else {
    a = b;
    do
      b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
    while (a);
  }
  return 3 === b.tag ? c : null;
}
function Wb(a) {
  if (13 === a.tag) {
    var b = a.memoizedState;
    null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
    if (null !== b) return b.dehydrated;
  }
  return null;
}
function Xb(a) {
  if (Vb(a) !== a) throw Error(p(188));
}
function Yb(a) {
  var b = a.alternate;
  if (!b) {
    b = Vb(a);
    if (null === b) throw Error(p(188));
    return b !== a ? null : a;
  }
  for (var c = a, d = b; ; ) {
    var e = c.return;
    if (null === e) break;
    var f2 = e.alternate;
    if (null === f2) {
      d = e.return;
      if (null !== d) {
        c = d;
        continue;
      }
      break;
    }
    if (e.child === f2.child) {
      for (f2 = e.child; f2; ) {
        if (f2 === c) return Xb(e), a;
        if (f2 === d) return Xb(e), b;
        f2 = f2.sibling;
      }
      throw Error(p(188));
    }
    if (c.return !== d.return) c = e, d = f2;
    else {
      for (var g = false, h = e.child; h; ) {
        if (h === c) {
          g = true;
          c = e;
          d = f2;
          break;
        }
        if (h === d) {
          g = true;
          d = e;
          c = f2;
          break;
        }
        h = h.sibling;
      }
      if (!g) {
        for (h = f2.child; h; ) {
          if (h === c) {
            g = true;
            c = f2;
            d = e;
            break;
          }
          if (h === d) {
            g = true;
            d = f2;
            c = e;
            break;
          }
          h = h.sibling;
        }
        if (!g) throw Error(p(189));
      }
    }
    if (c.alternate !== d) throw Error(p(190));
  }
  if (3 !== c.tag) throw Error(p(188));
  return c.stateNode.current === c ? a : b;
}
function Zb(a) {
  a = Yb(a);
  return null !== a ? $b(a) : null;
}
function $b(a) {
  if (5 === a.tag || 6 === a.tag) return a;
  for (a = a.child; null !== a; ) {
    var b = $b(a);
    if (null !== b) return b;
    a = a.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
function mc(a) {
  if (lc && "function" === typeof lc.onCommitFiberRoot) try {
    lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
  } catch (b) {
  }
}
var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
function nc(a) {
  a >>>= 0;
  return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
}
var rc = 64, sc = 4194304;
function tc(a) {
  switch (a & -a) {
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
      return a & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return a & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return a;
  }
}
function uc(a, b) {
  var c = a.pendingLanes;
  if (0 === c) return 0;
  var d = 0, e = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
  if (0 !== g) {
    var h = g & ~e;
    0 !== h ? d = tc(h) : (f2 &= g, 0 !== f2 && (d = tc(f2)));
  } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f2 && (d = tc(f2));
  if (0 === d) return 0;
  if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f2 = b & -b, e >= f2 || 16 === e && 0 !== (f2 & 4194240))) return b;
  0 !== (d & 4) && (d |= c & 16);
  b = a.entangledLanes;
  if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
  return d;
}
function vc(a, b) {
  switch (a) {
    case 1:
    case 2:
    case 4:
      return b + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
      return b + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function wc(a, b) {
  for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
    var g = 31 - oc(f2), h = 1 << g, k2 = e[g];
    if (-1 === k2) {
      if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
    } else k2 <= b && (a.expiredLanes |= h);
    f2 &= ~h;
  }
}
function xc(a) {
  a = a.pendingLanes & -1073741825;
  return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
}
function yc() {
  var a = rc;
  rc <<= 1;
  0 === (rc & 4194240) && (rc = 64);
  return a;
}
function zc(a) {
  for (var b = [], c = 0; 31 > c; c++) b.push(a);
  return b;
}
function Ac(a, b, c) {
  a.pendingLanes |= b;
  536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
  a = a.eventTimes;
  b = 31 - oc(b);
  a[b] = c;
}
function Bc(a, b) {
  var c = a.pendingLanes & ~b;
  a.pendingLanes = b;
  a.suspendedLanes = 0;
  a.pingedLanes = 0;
  a.expiredLanes &= b;
  a.mutableReadLanes &= b;
  a.entangledLanes &= b;
  b = a.entanglements;
  var d = a.eventTimes;
  for (a = a.expirationTimes; 0 < c; ) {
    var e = 31 - oc(c), f2 = 1 << e;
    b[e] = 0;
    d[e] = -1;
    a[e] = -1;
    c &= ~f2;
  }
}
function Cc(a, b) {
  var c = a.entangledLanes |= b;
  for (a = a.entanglements; c; ) {
    var d = 31 - oc(c), e = 1 << d;
    e & b | a[d] & b && (a[d] |= b);
    c &= ~e;
  }
}
var C = 0;
function Dc(a) {
  a &= -a;
  return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
}
var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a, b) {
  switch (a) {
    case "focusin":
    case "focusout":
      Lc = null;
      break;
    case "dragenter":
    case "dragleave":
      Mc = null;
      break;
    case "mouseover":
    case "mouseout":
      Nc = null;
      break;
    case "pointerover":
    case "pointerout":
      Oc.delete(b.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(b.pointerId);
  }
}
function Tc(a, b, c, d, e, f2) {
  if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
  a.eventSystemFlags |= d;
  b = a.targetContainers;
  null !== e && -1 === b.indexOf(e) && b.push(e);
  return a;
}
function Uc(a, b, c, d, e) {
  switch (b) {
    case "focusin":
      return Lc = Tc(Lc, a, b, c, d, e), true;
    case "dragenter":
      return Mc = Tc(Mc, a, b, c, d, e), true;
    case "mouseover":
      return Nc = Tc(Nc, a, b, c, d, e), true;
    case "pointerover":
      var f2 = e.pointerId;
      Oc.set(f2, Tc(Oc.get(f2) || null, a, b, c, d, e));
      return true;
    case "gotpointercapture":
      return f2 = e.pointerId, Pc.set(f2, Tc(Pc.get(f2) || null, a, b, c, d, e)), true;
  }
  return false;
}
function Vc(a) {
  var b = Wc(a.target);
  if (null !== b) {
    var c = Vb(b);
    if (null !== c) {
      if (b = c.tag, 13 === b) {
        if (b = Wb(c), null !== b) {
          a.blockedOn = b;
          Ic(a.priority, function() {
            Gc(c);
          });
          return;
        }
      } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
        a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
        return;
      }
    }
  }
  a.blockedOn = null;
}
function Xc(a) {
  if (null !== a.blockedOn) return false;
  for (var b = a.targetContainers; 0 < b.length; ) {
    var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
    if (null === c) {
      c = a.nativeEvent;
      var d = new c.constructor(c.type, c);
      wb = d;
      c.target.dispatchEvent(d);
      wb = null;
    } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
    b.shift();
  }
  return true;
}
function Zc(a, b, c) {
  Xc(a) && c.delete(b);
}
function $c() {
  Jc = false;
  null !== Lc && Xc(Lc) && (Lc = null);
  null !== Mc && Xc(Mc) && (Mc = null);
  null !== Nc && Xc(Nc) && (Nc = null);
  Oc.forEach(Zc);
  Pc.forEach(Zc);
}
function ad(a, b) {
  a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(a) {
  function b(b2) {
    return ad(b2, a);
  }
  if (0 < Kc.length) {
    ad(Kc[0], a);
    for (var c = 1; c < Kc.length; c++) {
      var d = Kc[c];
      d.blockedOn === a && (d.blockedOn = null);
    }
  }
  null !== Lc && ad(Lc, a);
  null !== Mc && ad(Mc, a);
  null !== Nc && ad(Nc, a);
  Oc.forEach(b);
  Pc.forEach(b);
  for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
  for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig, dd = true;
function ed(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 1, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function gd(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 4, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function fd(a, b, c, d) {
  if (dd) {
    var e = Yc(a, b, c, d);
    if (null === e) hd(a, b, d, id, c), Sc(a, d);
    else if (Uc(e, a, b, c, d)) d.stopPropagation();
    else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
      for (; null !== e; ) {
        var f2 = Cb(e);
        null !== f2 && Ec(f2);
        f2 = Yc(a, b, c, d);
        null === f2 && hd(a, b, d, id, c);
        if (f2 === e) break;
        e = f2;
      }
      null !== e && d.stopPropagation();
    } else hd(a, b, d, null, c);
  }
}
var id = null;
function Yc(a, b, c, d) {
  id = null;
  a = xb(d);
  a = Wc(a);
  if (null !== a) if (b = Vb(a), null === b) a = null;
  else if (c = b.tag, 13 === c) {
    a = Wb(b);
    if (null !== a) return a;
    a = null;
  } else if (3 === c) {
    if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
    a = null;
  } else b !== a && (a = null);
  id = a;
  return null;
}
function jd(a) {
  switch (a) {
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
    case "resize":
    case "seeked":
    case "submit":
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
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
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
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ec()) {
        case fc:
          return 1;
        case gc:
          return 4;
        case hc:
        case ic:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var kd = null, ld = null, md = null;
function nd() {
  if (md) return md;
  var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f2 = e.length;
  for (a = 0; a < c && b[a] === e[a]; a++) ;
  var g = c - a;
  for (d = 1; d <= g && b[c - d] === e[f2 - d]; d++) ;
  return md = e.slice(a, 1 < d ? 1 - d : void 0);
}
function od(a) {
  var b = a.keyCode;
  "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
  10 === a && (a = 13);
  return 32 <= a || 13 === a ? a : 0;
}
function pd() {
  return true;
}
function qd() {
  return false;
}
function rd(a) {
  function b(b2, d, e, f2, g) {
    this._reactName = b2;
    this._targetInst = e;
    this.type = d;
    this.nativeEvent = f2;
    this.target = g;
    this.currentTarget = null;
    for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
    this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd : qd;
    this.isPropagationStopped = qd;
    return this;
  }
  A(b.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var a2 = this.nativeEvent;
    a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
  }, stopPropagation: function() {
    var a2 = this.nativeEvent;
    a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
  }, persist: function() {
  }, isPersistent: pd });
  return b;
}
var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
  return a.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
  return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
}, movementX: function(a) {
  if ("movementX" in a) return a.movementX;
  a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
  return wd;
}, movementY: function(a) {
  return "movementY" in a ? a.movementY : xd;
} }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
  return "clipboardData" in a ? a.clipboardData : window.clipboardData;
} }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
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
}, Nd = {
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
}, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Pd(a) {
  var b = this.nativeEvent;
  return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, { key: function(a) {
  if (a.key) {
    var b = Md[a.key] || a.key;
    if ("Unidentified" !== b) return b;
  }
  return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
  return "keypress" === a.type ? od(a) : 0;
}, keyCode: function(a) {
  return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
}, which: function(a) {
  return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
} }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
  deltaX: function(a) {
    return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
  },
  deltaY: function(a) {
    return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
function ge(a, b) {
  switch (a) {
    case "keyup":
      return -1 !== $d.indexOf(b.keyCode);
    case "keydown":
      return 229 !== b.keyCode;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function he(a) {
  a = a.detail;
  return "object" === typeof a && "data" in a ? a.data : null;
}
var ie = false;
function je(a, b) {
  switch (a) {
    case "compositionend":
      return he(b);
    case "keypress":
      if (32 !== b.which) return null;
      fe = true;
      return ee;
    case "textInput":
      return a = b.data, a === ee && fe ? null : a;
    default:
      return null;
  }
}
function ke(a, b) {
  if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
  switch (a) {
    case "paste":
      return null;
    case "keypress":
      if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
        if (b.char && 1 < b.char.length) return b.char;
        if (b.which) return String.fromCharCode(b.which);
      }
      return null;
    case "compositionend":
      return de && "ko" !== b.locale ? null : b.data;
    default:
      return null;
  }
}
var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function me(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
}
function ne(a, b, c, d) {
  Eb(d);
  b = oe(b, "onChange");
  0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
}
var pe = null, qe = null;
function re(a) {
  se(a, 0);
}
function te(a) {
  var b = ue(a);
  if (Wa(b)) return a;
}
function ve(a, b) {
  if ("change" === a) return b;
}
var we = false;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;");
      ye = "function" === typeof ze.oninput;
    }
    xe = ye;
  } else xe = false;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
}
function Be(a) {
  if ("value" === a.propertyName && te(qe)) {
    var b = [];
    ne(b, qe, a, xb(a));
    Jb(re, b);
  }
}
function Ce(a, b, c) {
  "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
}
function De(a) {
  if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
}
function Ee(a, b) {
  if ("click" === a) return te(b);
}
function Fe(a, b) {
  if ("input" === a || "change" === a) return te(b);
}
function Ge(a, b) {
  return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
}
var He = "function" === typeof Object.is ? Object.is : Ge;
function Ie(a, b) {
  if (He(a, b)) return true;
  if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
  var c = Object.keys(a), d = Object.keys(b);
  if (c.length !== d.length) return false;
  for (d = 0; d < c.length; d++) {
    var e = c[d];
    if (!ja.call(b, e) || !He(a[e], b[e])) return false;
  }
  return true;
}
function Je(a) {
  for (; a && a.firstChild; ) a = a.firstChild;
  return a;
}
function Ke(a, b) {
  var c = Je(a);
  a = 0;
  for (var d; c; ) {
    if (3 === c.nodeType) {
      d = a + c.textContent.length;
      if (a <= b && d >= b) return { node: c, offset: b - a };
      a = d;
    }
    a: {
      for (; c; ) {
        if (c.nextSibling) {
          c = c.nextSibling;
          break a;
        }
        c = c.parentNode;
      }
      c = void 0;
    }
    c = Je(c);
  }
}
function Le(a, b) {
  return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
}
function Me() {
  for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
    try {
      var c = "string" === typeof b.contentWindow.location.href;
    } catch (d) {
      c = false;
    }
    if (c) a = b.contentWindow;
    else break;
    b = Xa(a.document);
  }
  return b;
}
function Ne(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
}
function Oe(a) {
  var b = Me(), c = a.focusedElem, d = a.selectionRange;
  if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
    if (null !== d && Ne(c)) {
      if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
      else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
        a = a.getSelection();
        var e = c.textContent.length, f2 = Math.min(d.start, e);
        d = void 0 === d.end ? f2 : Math.min(d.end, e);
        !a.extend && f2 > d && (e = d, d = f2, f2 = e);
        e = Ke(c, f2);
        var g = Ke(
          c,
          d
        );
        e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
      }
    }
    b = [];
    for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
    "function" === typeof c.focus && c.focus();
    for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
function Ue(a, b, c) {
  var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
  Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
}
function Ve(a, b) {
  var c = {};
  c[a.toLowerCase()] = b.toLowerCase();
  c["Webkit" + a] = "webkit" + b;
  c["Moz" + a] = "moz" + b;
  return c;
}
var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(a) {
  if (Xe[a]) return Xe[a];
  if (!We[a]) return a;
  var b = We[a], c;
  for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
  return a;
}
var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a, b) {
  df.set(a, b);
  fa(b, [a]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
ff($e, "onAnimationEnd");
ff(af, "onAnimationIteration");
ff(bf, "onAnimationStart");
ff("dblclick", "onDoubleClick");
ff("focusin", "onFocus");
ff("focusout", "onBlur");
ff(cf, "onTransitionEnd");
ha("onMouseEnter", ["mouseout", "mouseover"]);
ha("onMouseLeave", ["mouseout", "mouseover"]);
ha("onPointerEnter", ["pointerout", "pointerover"]);
ha("onPointerLeave", ["pointerout", "pointerover"]);
fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a, b, c) {
  var d = a.type || "unknown-event";
  a.currentTarget = c;
  Ub(d, b, void 0, a);
  a.currentTarget = null;
}
function se(a, b) {
  b = 0 !== (b & 4);
  for (var c = 0; c < a.length; c++) {
    var d = a[c], e = d.event;
    d = d.listeners;
    a: {
      var f2 = void 0;
      if (b) for (var g = d.length - 1; 0 <= g; g--) {
        var h = d[g], k2 = h.instance, l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
      else for (g = 0; g < d.length; g++) {
        h = d[g];
        k2 = h.instance;
        l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
    }
  }
  if (Qb) throw a = Rb, Qb = false, Rb = null, a;
}
function D(a, b) {
  var c = b[of];
  void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
  var d = a + "__bubble";
  c.has(d) || (pf(b, a, 2, false), c.add(d));
}
function qf(a, b, c) {
  var d = 0;
  b && (d |= 4);
  pf(c, a, d, b);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(a) {
  if (!a[rf]) {
    a[rf] = true;
    da.forEach(function(b2) {
      "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
    });
    var b = 9 === a.nodeType ? a : a.ownerDocument;
    null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
  }
}
function pf(a, b, c, d) {
  switch (jd(b)) {
    case 1:
      var e = ed;
      break;
    case 4:
      e = gd;
      break;
    default:
      e = fd;
  }
  c = e.bind(null, b, c, a);
  e = void 0;
  !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
  d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
}
function hd(a, b, c, d, e) {
  var f2 = d;
  if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
    if (null === d) return;
    var g = d.tag;
    if (3 === g || 4 === g) {
      var h = d.stateNode.containerInfo;
      if (h === e || 8 === h.nodeType && h.parentNode === e) break;
      if (4 === g) for (g = d.return; null !== g; ) {
        var k2 = g.tag;
        if (3 === k2 || 4 === k2) {
          if (k2 = g.stateNode.containerInfo, k2 === e || 8 === k2.nodeType && k2.parentNode === e) return;
        }
        g = g.return;
      }
      for (; null !== h; ) {
        g = Wc(h);
        if (null === g) return;
        k2 = g.tag;
        if (5 === k2 || 6 === k2) {
          d = f2 = g;
          continue a;
        }
        h = h.parentNode;
      }
    }
    d = d.return;
  }
  Jb(function() {
    var d2 = f2, e2 = xb(c), g2 = [];
    a: {
      var h2 = df.get(a);
      if (void 0 !== h2) {
        var k3 = td, n2 = a;
        switch (a) {
          case "keypress":
            if (0 === od(c)) break a;
          case "keydown":
          case "keyup":
            k3 = Rd;
            break;
          case "focusin":
            n2 = "focus";
            k3 = Fd;
            break;
          case "focusout":
            n2 = "blur";
            k3 = Fd;
            break;
          case "beforeblur":
          case "afterblur":
            k3 = Fd;
            break;
          case "click":
            if (2 === c.button) break a;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            k3 = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k3 = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k3 = Vd;
            break;
          case $e:
          case af:
          case bf:
            k3 = Hd;
            break;
          case cf:
            k3 = Xd;
            break;
          case "scroll":
            k3 = vd;
            break;
          case "wheel":
            k3 = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            k3 = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k3 = Td;
        }
        var t2 = 0 !== (b & 4), J2 = !t2 && "scroll" === a, x2 = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
        t2 = [];
        for (var w2 = d2, u2; null !== w2; ) {
          u2 = w2;
          var F2 = u2.stateNode;
          5 === u2.tag && null !== F2 && (u2 = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t2.push(tf(w2, F2, u2))));
          if (J2) break;
          w2 = w2.return;
        }
        0 < t2.length && (h2 = new k3(h2, n2, null, c, e2), g2.push({ event: h2, listeners: t2 }));
      }
    }
    if (0 === (b & 7)) {
      a: {
        h2 = "mouseover" === a || "pointerover" === a;
        k3 = "mouseout" === a || "pointerout" === a;
        if (h2 && c !== wb && (n2 = c.relatedTarget || c.fromElement) && (Wc(n2) || n2[uf])) break a;
        if (k3 || h2) {
          h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
          if (k3) {
            if (n2 = c.relatedTarget || c.toElement, k3 = d2, n2 = n2 ? Wc(n2) : null, null !== n2 && (J2 = Vb(n2), n2 !== J2 || 5 !== n2.tag && 6 !== n2.tag)) n2 = null;
          } else k3 = null, n2 = d2;
          if (k3 !== n2) {
            t2 = Bd;
            F2 = "onMouseLeave";
            x2 = "onMouseEnter";
            w2 = "mouse";
            if ("pointerout" === a || "pointerover" === a) t2 = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
            J2 = null == k3 ? h2 : ue(k3);
            u2 = null == n2 ? h2 : ue(n2);
            h2 = new t2(F2, w2 + "leave", k3, c, e2);
            h2.target = J2;
            h2.relatedTarget = u2;
            F2 = null;
            Wc(e2) === d2 && (t2 = new t2(x2, w2 + "enter", n2, c, e2), t2.target = u2, t2.relatedTarget = J2, F2 = t2);
            J2 = F2;
            if (k3 && n2) b: {
              t2 = k3;
              x2 = n2;
              w2 = 0;
              for (u2 = t2; u2; u2 = vf(u2)) w2++;
              u2 = 0;
              for (F2 = x2; F2; F2 = vf(F2)) u2++;
              for (; 0 < w2 - u2; ) t2 = vf(t2), w2--;
              for (; 0 < u2 - w2; ) x2 = vf(x2), u2--;
              for (; w2--; ) {
                if (t2 === x2 || null !== x2 && t2 === x2.alternate) break b;
                t2 = vf(t2);
                x2 = vf(x2);
              }
              t2 = null;
            }
            else t2 = null;
            null !== k3 && wf(g2, h2, k3, t2, false);
            null !== n2 && null !== J2 && wf(g2, J2, n2, t2, true);
          }
        }
      }
      a: {
        h2 = d2 ? ue(d2) : window;
        k3 = h2.nodeName && h2.nodeName.toLowerCase();
        if ("select" === k3 || "input" === k3 && "file" === h2.type) var na = ve;
        else if (me(h2)) if (we) na = Fe;
        else {
          na = De;
          var xa = Ce;
        }
        else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
        if (na && (na = na(a, d2))) {
          ne(g2, na, c, e2);
          break a;
        }
        xa && xa(a, h2, d2);
        "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
      }
      xa = d2 ? ue(d2) : window;
      switch (a) {
        case "focusin":
          if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
          break;
        case "focusout":
          Se = Re = Qe = null;
          break;
        case "mousedown":
          Te = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Te = false;
          Ue(g2, c, e2);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(g2, c, e2);
      }
      var $a;
      if (ae) b: {
        switch (a) {
          case "compositionstart":
            var ba = "onCompositionStart";
            break b;
          case "compositionend":
            ba = "onCompositionEnd";
            break b;
          case "compositionupdate":
            ba = "onCompositionUpdate";
            break b;
        }
        ba = void 0;
      }
      else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
      ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
      if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
    }
    se(g2, b);
  });
}
function tf(a, b, c) {
  return { instance: a, listener: b, currentTarget: c };
}
function oe(a, b) {
  for (var c = b + "Capture", d = []; null !== a; ) {
    var e = a, f2 = e.stateNode;
    5 === e.tag && null !== f2 && (e = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e)));
    a = a.return;
  }
  return d;
}
function vf(a) {
  if (null === a) return null;
  do
    a = a.return;
  while (a && 5 !== a.tag);
  return a ? a : null;
}
function wf(a, b, c, d, e) {
  for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
    var h = c, k2 = h.alternate, l2 = h.stateNode;
    if (null !== k2 && k2 === d) break;
    5 === h.tag && null !== l2 && (h = l2, e ? (k2 = Kb(c, f2), null != k2 && g.unshift(tf(c, k2, h))) : e || (k2 = Kb(c, f2), null != k2 && g.push(tf(c, k2, h))));
    c = c.return;
  }
  0 !== g.length && a.push({ event: b, listeners: g });
}
var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
function zf(a) {
  return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
}
function Af(a, b, c) {
  b = zf(b);
  if (zf(a) !== b && c) throw Error(p(425));
}
function Bf() {
}
var Cf = null, Df = null;
function Ef(a, b) {
  return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
}
var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
  return Hf.resolve(null).then(a).catch(If);
} : Ff;
function If(a) {
  setTimeout(function() {
    throw a;
  });
}
function Kf(a, b) {
  var c = b, d = 0;
  do {
    var e = c.nextSibling;
    a.removeChild(c);
    if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
      if (0 === d) {
        a.removeChild(e);
        bd(b);
        return;
      }
      d--;
    } else "$" !== c && "$?" !== c && "$!" !== c || d++;
    c = e;
  } while (c);
  bd(b);
}
function Lf(a) {
  for (; null != a; a = a.nextSibling) {
    var b = a.nodeType;
    if (1 === b || 3 === b) break;
    if (8 === b) {
      b = a.data;
      if ("$" === b || "$!" === b || "$?" === b) break;
      if ("/$" === b) return null;
    }
  }
  return a;
}
function Mf(a) {
  a = a.previousSibling;
  for (var b = 0; a; ) {
    if (8 === a.nodeType) {
      var c = a.data;
      if ("$" === c || "$!" === c || "$?" === c) {
        if (0 === b) return a;
        b--;
      } else "/$" === c && b++;
    }
    a = a.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
function Wc(a) {
  var b = a[Of];
  if (b) return b;
  for (var c = a.parentNode; c; ) {
    if (b = c[uf] || c[Of]) {
      c = b.alternate;
      if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
        if (c = a[Of]) return c;
        a = Mf(a);
      }
      return b;
    }
    a = c;
    c = a.parentNode;
  }
  return null;
}
function Cb(a) {
  a = a[Of] || a[uf];
  return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
}
function ue(a) {
  if (5 === a.tag || 6 === a.tag) return a.stateNode;
  throw Error(p(33));
}
function Db(a) {
  return a[Pf] || null;
}
var Sf = [], Tf = -1;
function Uf(a) {
  return { current: a };
}
function E(a) {
  0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
}
function G(a, b) {
  Tf++;
  Sf[Tf] = a.current;
  a.current = b;
}
var Vf = {}, H = Uf(Vf), Wf = Uf(false), Xf = Vf;
function Yf(a, b) {
  var c = a.type.contextTypes;
  if (!c) return Vf;
  var d = a.stateNode;
  if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
  var e = {}, f2;
  for (f2 in c) e[f2] = b[f2];
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
  return e;
}
function Zf(a) {
  a = a.childContextTypes;
  return null !== a && void 0 !== a;
}
function $f() {
  E(Wf);
  E(H);
}
function ag(a, b, c) {
  if (H.current !== Vf) throw Error(p(168));
  G(H, b);
  G(Wf, c);
}
function bg(a, b, c) {
  var d = a.stateNode;
  b = b.childContextTypes;
  if ("function" !== typeof d.getChildContext) return c;
  d = d.getChildContext();
  for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
  return A({}, c, d);
}
function cg(a) {
  a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
  Xf = H.current;
  G(H, a);
  G(Wf, Wf.current);
  return true;
}
function dg(a, b, c) {
  var d = a.stateNode;
  if (!d) throw Error(p(169));
  c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
  G(Wf, c);
}
var eg = null, fg = false, gg = false;
function hg(a) {
  null === eg ? eg = [a] : eg.push(a);
}
function ig(a) {
  fg = true;
  hg(a);
}
function jg() {
  if (!gg && null !== eg) {
    gg = true;
    var a = 0, b = C;
    try {
      var c = eg;
      for (C = 1; a < c.length; a++) {
        var d = c[a];
        do
          d = d(true);
        while (null !== d);
      }
      eg = null;
      fg = false;
    } catch (e) {
      throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
    } finally {
      C = b, gg = false;
    }
  }
  return null;
}
var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
function tg(a, b) {
  kg[lg++] = ng;
  kg[lg++] = mg;
  mg = a;
  ng = b;
}
function ug(a, b, c) {
  og[pg++] = rg;
  og[pg++] = sg;
  og[pg++] = qg;
  qg = a;
  var d = rg;
  a = sg;
  var e = 32 - oc(d) - 1;
  d &= ~(1 << e);
  c += 1;
  var f2 = 32 - oc(b) + e;
  if (30 < f2) {
    var g = e - e % 5;
    f2 = (d & (1 << g) - 1).toString(32);
    d >>= g;
    e -= g;
    rg = 1 << 32 - oc(b) + e | c << e | d;
    sg = f2 + a;
  } else rg = 1 << f2 | c << e | d, sg = a;
}
function vg(a) {
  null !== a.return && (tg(a, 1), ug(a, 1, 0));
}
function wg(a) {
  for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
  for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
}
var xg = null, yg = null, I = false, zg = null;
function Ag(a, b) {
  var c = Bg(5, null, null, 0);
  c.elementType = "DELETED";
  c.stateNode = b;
  c.return = a;
  b = a.deletions;
  null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
}
function Cg(a, b) {
  switch (a.tag) {
    case 5:
      var c = a.type;
      b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
      return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
    case 6:
      return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
    case 13:
      return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
    default:
      return false;
  }
}
function Dg(a) {
  return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
}
function Eg(a) {
  if (I) {
    var b = yg;
    if (b) {
      var c = b;
      if (!Cg(a, b)) {
        if (Dg(a)) throw Error(p(418));
        b = Lf(c.nextSibling);
        var d = xg;
        b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
      }
    } else {
      if (Dg(a)) throw Error(p(418));
      a.flags = a.flags & -4097 | 2;
      I = false;
      xg = a;
    }
  }
}
function Fg(a) {
  for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
  xg = a;
}
function Gg(a) {
  if (a !== xg) return false;
  if (!I) return Fg(a), I = true, false;
  var b;
  (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
  if (b && (b = yg)) {
    if (Dg(a)) throw Hg(), Error(p(418));
    for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
  }
  Fg(a);
  if (13 === a.tag) {
    a = a.memoizedState;
    a = null !== a ? a.dehydrated : null;
    if (!a) throw Error(p(317));
    a: {
      a = a.nextSibling;
      for (b = 0; a; ) {
        if (8 === a.nodeType) {
          var c = a.data;
          if ("/$" === c) {
            if (0 === b) {
              yg = Lf(a.nextSibling);
              break a;
            }
            b--;
          } else "$" !== c && "$!" !== c && "$?" !== c || b++;
        }
        a = a.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
  return true;
}
function Hg() {
  for (var a = yg; a; ) a = Lf(a.nextSibling);
}
function Ig() {
  yg = xg = null;
  I = false;
}
function Jg(a) {
  null === zg ? zg = [a] : zg.push(a);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(a, b, c) {
  a = c.ref;
  if (null !== a && "function" !== typeof a && "object" !== typeof a) {
    if (c._owner) {
      c = c._owner;
      if (c) {
        if (1 !== c.tag) throw Error(p(309));
        var d = c.stateNode;
      }
      if (!d) throw Error(p(147, a));
      var e = d, f2 = "" + a;
      if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
      b = function(a2) {
        var b2 = e.refs;
        null === a2 ? delete b2[f2] : b2[f2] = a2;
      };
      b._stringRef = f2;
      return b;
    }
    if ("string" !== typeof a) throw Error(p(284));
    if (!c._owner) throw Error(p(290, a));
  }
  return a;
}
function Mg(a, b) {
  a = Object.prototype.toString.call(b);
  throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
}
function Ng(a) {
  var b = a._init;
  return b(a._payload);
}
function Og(a) {
  function b(b2, c2) {
    if (a) {
      var d2 = b2.deletions;
      null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
    }
  }
  function c(c2, d2) {
    if (!a) return null;
    for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
    return null;
  }
  function d(a2, b2) {
    for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
    return a2;
  }
  function e(a2, b2) {
    a2 = Pg(a2, b2);
    a2.index = 0;
    a2.sibling = null;
    return a2;
  }
  function f2(b2, c2, d2) {
    b2.index = d2;
    if (!a) return b2.flags |= 1048576, c2;
    d2 = b2.alternate;
    if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
    b2.flags |= 2;
    return c2;
  }
  function g(b2) {
    a && null === b2.alternate && (b2.flags |= 2);
    return b2;
  }
  function h(a2, b2, c2, d2) {
    if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function k2(a2, b2, c2, d2) {
    var f3 = c2.type;
    if (f3 === ya) return m2(a2, b2, c2.props.children, d2, c2.key);
    if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha && Ng(f3) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
    d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
    d2.ref = Lg(a2, b2, c2);
    d2.return = a2;
    return d2;
  }
  function l2(a2, b2, c2, d2) {
    if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2.children || []);
    b2.return = a2;
    return b2;
  }
  function m2(a2, b2, c2, d2, f3) {
    if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function q2(a2, b2, c2) {
    if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
    if ("object" === typeof b2 && null !== b2) {
      switch (b2.$$typeof) {
        case va:
          return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
        case wa:
          return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
        case Ha:
          var d2 = b2._init;
          return q2(a2, d2(b2._payload), c2);
      }
      if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
      Mg(a2, b2);
    }
    return null;
  }
  function r2(a2, b2, c2, d2) {
    var e2 = null !== b2 ? b2.key : null;
    if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
    if ("object" === typeof c2 && null !== c2) {
      switch (c2.$$typeof) {
        case va:
          return c2.key === e2 ? k2(a2, b2, c2, d2) : null;
        case wa:
          return c2.key === e2 ? l2(a2, b2, c2, d2) : null;
        case Ha:
          return e2 = c2._init, r2(
            a2,
            b2,
            e2(c2._payload),
            d2
          );
      }
      if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b2, c2, d2, null);
      Mg(a2, c2);
    }
    return null;
  }
  function y2(a2, b2, c2, d2, e2) {
    if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
    if ("object" === typeof d2 && null !== d2) {
      switch (d2.$$typeof) {
        case va:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b2, a2, d2, e2);
        case wa:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e2);
        case Ha:
          var f3 = d2._init;
          return y2(a2, b2, c2, f3(d2._payload), e2);
      }
      if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b2, a2, d2, e2, null);
      Mg(b2, d2);
    }
    return null;
  }
  function n2(e2, g2, h2, k3) {
    for (var l3 = null, m3 = null, u2 = g2, w2 = g2 = 0, x2 = null; null !== u2 && w2 < h2.length; w2++) {
      u2.index > w2 ? (x2 = u2, u2 = null) : x2 = u2.sibling;
      var n3 = r2(e2, u2, h2[w2], k3);
      if (null === n3) {
        null === u2 && (u2 = x2);
        break;
      }
      a && u2 && null === n3.alternate && b(e2, u2);
      g2 = f2(n3, g2, w2);
      null === m3 ? l3 = n3 : m3.sibling = n3;
      m3 = n3;
      u2 = x2;
    }
    if (w2 === h2.length) return c(e2, u2), I && tg(e2, w2), l3;
    if (null === u2) {
      for (; w2 < h2.length; w2++) u2 = q2(e2, h2[w2], k3), null !== u2 && (g2 = f2(u2, g2, w2), null === m3 ? l3 = u2 : m3.sibling = u2, m3 = u2);
      I && tg(e2, w2);
      return l3;
    }
    for (u2 = d(e2, u2); w2 < h2.length; w2++) x2 = y2(u2, e2, w2, h2[w2], k3), null !== x2 && (a && null !== x2.alternate && u2.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m3 ? l3 = x2 : m3.sibling = x2, m3 = x2);
    a && u2.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function t2(e2, g2, h2, k3) {
    var l3 = Ka(h2);
    if ("function" !== typeof l3) throw Error(p(150));
    h2 = l3.call(h2);
    if (null == h2) throw Error(p(151));
    for (var u2 = l3 = null, m3 = g2, w2 = g2 = 0, x2 = null, n3 = h2.next(); null !== m3 && !n3.done; w2++, n3 = h2.next()) {
      m3.index > w2 ? (x2 = m3, m3 = null) : x2 = m3.sibling;
      var t3 = r2(e2, m3, n3.value, k3);
      if (null === t3) {
        null === m3 && (m3 = x2);
        break;
      }
      a && m3 && null === t3.alternate && b(e2, m3);
      g2 = f2(t3, g2, w2);
      null === u2 ? l3 = t3 : u2.sibling = t3;
      u2 = t3;
      m3 = x2;
    }
    if (n3.done) return c(
      e2,
      m3
    ), I && tg(e2, w2), l3;
    if (null === m3) {
      for (; !n3.done; w2++, n3 = h2.next()) n3 = q2(e2, n3.value, k3), null !== n3 && (g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
      I && tg(e2, w2);
      return l3;
    }
    for (m3 = d(e2, m3); !n3.done; w2++, n3 = h2.next()) n3 = y2(m3, e2, w2, n3.value, k3), null !== n3 && (a && null !== n3.alternate && m3.delete(null === n3.key ? w2 : n3.key), g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
    a && m3.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function J2(a2, d2, f3, h2) {
    "object" === typeof f3 && null !== f3 && f3.type === ya && null === f3.key && (f3 = f3.props.children);
    if ("object" === typeof f3 && null !== f3) {
      switch (f3.$$typeof) {
        case va:
          a: {
            for (var k3 = f3.key, l3 = d2; null !== l3; ) {
              if (l3.key === k3) {
                k3 = f3.type;
                if (k3 === ya) {
                  if (7 === l3.tag) {
                    c(a2, l3.sibling);
                    d2 = e(l3, f3.props.children);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  }
                } else if (l3.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha && Ng(k3) === l3.type) {
                  c(a2, l3.sibling);
                  d2 = e(l3, f3.props);
                  d2.ref = Lg(a2, l3, f3);
                  d2.return = a2;
                  a2 = d2;
                  break a;
                }
                c(a2, l3);
                break;
              } else b(a2, l3);
              l3 = l3.sibling;
            }
            f3.type === ya ? (d2 = Tg(f3.props.children, a2.mode, h2, f3.key), d2.return = a2, a2 = d2) : (h2 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f3), h2.return = a2, a2 = h2);
          }
          return g(a2);
        case wa:
          a: {
            for (l3 = f3.key; null !== d2; ) {
              if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                c(a2, d2.sibling);
                d2 = e(d2, f3.children || []);
                d2.return = a2;
                a2 = d2;
                break a;
              } else {
                c(a2, d2);
                break;
              }
              else b(a2, d2);
              d2 = d2.sibling;
            }
            d2 = Sg(f3, a2.mode, h2);
            d2.return = a2;
            a2 = d2;
          }
          return g(a2);
        case Ha:
          return l3 = f3._init, J2(a2, d2, l3(f3._payload), h2);
      }
      if (eb(f3)) return n2(a2, d2, f3, h2);
      if (Ka(f3)) return t2(a2, d2, f3, h2);
      Mg(a2, f3);
    }
    return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
  }
  return J2;
}
var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(a) {
  var b = Wg.current;
  E(Wg);
  a._currentValue = b;
}
function bh(a, b, c) {
  for (; null !== a; ) {
    var d = a.alternate;
    (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
    if (a === c) break;
    a = a.return;
  }
}
function ch(a, b) {
  Xg = a;
  Zg = Yg = null;
  a = a.dependencies;
  null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
}
function eh(a) {
  var b = a._currentValue;
  if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
    if (null === Xg) throw Error(p(308));
    Yg = a;
    Xg.dependencies = { lanes: 0, firstContext: a };
  } else Yg = Yg.next = a;
  return b;
}
var fh = null;
function gh(a) {
  null === fh ? fh = [a] : fh.push(a);
}
function hh(a, b, c, d) {
  var e = b.interleaved;
  null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
  b.interleaved = c;
  return ih(a, d);
}
function ih(a, b) {
  a.lanes |= b;
  var c = a.alternate;
  null !== c && (c.lanes |= b);
  c = a;
  for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
  return 3 === c.tag ? c.stateNode : null;
}
var jh = false;
function kh(a) {
  a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function lh(a, b) {
  a = a.updateQueue;
  b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
}
function mh(a, b) {
  return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
}
function nh(a, b, c) {
  var d = a.updateQueue;
  if (null === d) return null;
  d = d.shared;
  if (0 !== (K & 2)) {
    var e = d.pending;
    null === e ? b.next = b : (b.next = e.next, e.next = b);
    d.pending = b;
    return ih(a, c);
  }
  e = d.interleaved;
  null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
  d.interleaved = b;
  return ih(a, c);
}
function oh(a, b, c) {
  b = b.updateQueue;
  if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
function ph(a, b) {
  var c = a.updateQueue, d = a.alternate;
  if (null !== d && (d = d.updateQueue, c === d)) {
    var e = null, f2 = null;
    c = c.firstBaseUpdate;
    if (null !== c) {
      do {
        var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
        null === f2 ? e = f2 = g : f2 = f2.next = g;
        c = c.next;
      } while (null !== c);
      null === f2 ? e = f2 = b : f2 = f2.next = b;
    } else e = f2 = b;
    c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
    a.updateQueue = c;
    return;
  }
  a = c.lastBaseUpdate;
  null === a ? c.firstBaseUpdate = b : a.next = b;
  c.lastBaseUpdate = b;
}
function qh(a, b, c, d) {
  var e = a.updateQueue;
  jh = false;
  var f2 = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
  if (null !== h) {
    e.shared.pending = null;
    var k2 = h, l2 = k2.next;
    k2.next = null;
    null === g ? f2 = l2 : g.next = l2;
    g = k2;
    var m2 = a.alternate;
    null !== m2 && (m2 = m2.updateQueue, h = m2.lastBaseUpdate, h !== g && (null === h ? m2.firstBaseUpdate = l2 : h.next = l2, m2.lastBaseUpdate = k2));
  }
  if (null !== f2) {
    var q2 = e.baseState;
    g = 0;
    m2 = l2 = k2 = null;
    h = f2;
    do {
      var r2 = h.lane, y2 = h.eventTime;
      if ((d & r2) === r2) {
        null !== m2 && (m2 = m2.next = {
          eventTime: y2,
          lane: 0,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        });
        a: {
          var n2 = a, t2 = h;
          r2 = b;
          y2 = c;
          switch (t2.tag) {
            case 1:
              n2 = t2.payload;
              if ("function" === typeof n2) {
                q2 = n2.call(y2, q2, r2);
                break a;
              }
              q2 = n2;
              break a;
            case 3:
              n2.flags = n2.flags & -65537 | 128;
            case 0:
              n2 = t2.payload;
              r2 = "function" === typeof n2 ? n2.call(y2, q2, r2) : n2;
              if (null === r2 || void 0 === r2) break a;
              q2 = A({}, q2, r2);
              break a;
            case 2:
              jh = true;
          }
        }
        null !== h.callback && 0 !== h.lane && (a.flags |= 64, r2 = e.effects, null === r2 ? e.effects = [h] : r2.push(h));
      } else y2 = { eventTime: y2, lane: r2, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m2 ? (l2 = m2 = y2, k2 = q2) : m2 = m2.next = y2, g |= r2;
      h = h.next;
      if (null === h) if (h = e.shared.pending, null === h) break;
      else r2 = h, h = r2.next, r2.next = null, e.lastBaseUpdate = r2, e.shared.pending = null;
    } while (1);
    null === m2 && (k2 = q2);
    e.baseState = k2;
    e.firstBaseUpdate = l2;
    e.lastBaseUpdate = m2;
    b = e.shared.interleaved;
    if (null !== b) {
      e = b;
      do
        g |= e.lane, e = e.next;
      while (e !== b);
    } else null === f2 && (e.shared.lanes = 0);
    rh |= g;
    a.lanes = g;
    a.memoizedState = q2;
  }
}
function sh(a, b, c) {
  a = b.effects;
  b.effects = null;
  if (null !== a) for (b = 0; b < a.length; b++) {
    var d = a[b], e = d.callback;
    if (null !== e) {
      d.callback = null;
      d = c;
      if ("function" !== typeof e) throw Error(p(191, e));
      e.call(d);
    }
  }
}
var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
function xh(a) {
  if (a === th) throw Error(p(174));
  return a;
}
function yh(a, b) {
  G(wh, b);
  G(vh, a);
  G(uh, th);
  a = b.nodeType;
  switch (a) {
    case 9:
    case 11:
      b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
      break;
    default:
      a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
  }
  E(uh);
  G(uh, b);
}
function zh() {
  E(uh);
  E(vh);
  E(wh);
}
function Ah(a) {
  xh(wh.current);
  var b = xh(uh.current);
  var c = lb(b, a.type);
  b !== c && (G(vh, a), G(uh, c));
}
function Bh(a) {
  vh.current === a && (E(uh), E(vh));
}
var L = Uf(0);
function Ch(a) {
  for (var b = a; null !== b; ) {
    if (13 === b.tag) {
      var c = b.memoizedState;
      if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
    } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
      if (0 !== (b.flags & 128)) return b;
    } else if (null !== b.child) {
      b.child.return = b;
      b = b.child;
      continue;
    }
    if (b === a) break;
    for (; null === b.sibling; ) {
      if (null === b.return || b.return === a) return null;
      b = b.return;
    }
    b.sibling.return = b.return;
    b = b.sibling;
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
function P() {
  throw Error(p(321));
}
function Mh(a, b) {
  if (null === b) return false;
  for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
  return true;
}
function Nh(a, b, c, d, e, f2) {
  Hh = f2;
  M = b;
  b.memoizedState = null;
  b.updateQueue = null;
  b.lanes = 0;
  Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
  a = c(d, e);
  if (Jh) {
    f2 = 0;
    do {
      Jh = false;
      Kh = 0;
      if (25 <= f2) throw Error(p(301));
      f2 += 1;
      O = N = null;
      b.updateQueue = null;
      Fh.current = Qh;
      a = c(d, e);
    } while (Jh);
  }
  Fh.current = Rh;
  b = null !== N && null !== N.next;
  Hh = 0;
  O = N = M = null;
  Ih = false;
  if (b) throw Error(p(300));
  return a;
}
function Sh() {
  var a = 0 !== Kh;
  Kh = 0;
  return a;
}
function Th() {
  var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  null === O ? M.memoizedState = O = a : O = O.next = a;
  return O;
}
function Uh() {
  if (null === N) {
    var a = M.alternate;
    a = null !== a ? a.memoizedState : null;
  } else a = N.next;
  var b = null === O ? M.memoizedState : O.next;
  if (null !== b) O = b, N = a;
  else {
    if (null === a) throw Error(p(310));
    N = a;
    a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
    null === O ? M.memoizedState = O = a : O = O.next = a;
  }
  return O;
}
function Vh(a, b) {
  return "function" === typeof b ? b(a) : b;
}
function Wh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = N, e = d.baseQueue, f2 = c.pending;
  if (null !== f2) {
    if (null !== e) {
      var g = e.next;
      e.next = f2.next;
      f2.next = g;
    }
    d.baseQueue = e = f2;
    c.pending = null;
  }
  if (null !== e) {
    f2 = e.next;
    d = d.baseState;
    var h = g = null, k2 = null, l2 = f2;
    do {
      var m2 = l2.lane;
      if ((Hh & m2) === m2) null !== k2 && (k2 = k2.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
      else {
        var q2 = {
          lane: m2,
          action: l2.action,
          hasEagerState: l2.hasEagerState,
          eagerState: l2.eagerState,
          next: null
        };
        null === k2 ? (h = k2 = q2, g = d) : k2 = k2.next = q2;
        M.lanes |= m2;
        rh |= m2;
      }
      l2 = l2.next;
    } while (null !== l2 && l2 !== f2);
    null === k2 ? g = d : k2.next = h;
    He(d, b.memoizedState) || (dh = true);
    b.memoizedState = d;
    b.baseState = g;
    b.baseQueue = k2;
    c.lastRenderedState = d;
  }
  a = c.interleaved;
  if (null !== a) {
    e = a;
    do
      f2 = e.lane, M.lanes |= f2, rh |= f2, e = e.next;
    while (e !== a);
  } else null === e && (c.lanes = 0);
  return [b.memoizedState, c.dispatch];
}
function Xh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = c.dispatch, e = c.pending, f2 = b.memoizedState;
  if (null !== e) {
    c.pending = null;
    var g = e = e.next;
    do
      f2 = a(f2, g.action), g = g.next;
    while (g !== e);
    He(f2, b.memoizedState) || (dh = true);
    b.memoizedState = f2;
    null === b.baseQueue && (b.baseState = f2);
    c.lastRenderedState = f2;
  }
  return [f2, d];
}
function Yh() {
}
function Zh(a, b) {
  var c = M, d = Uh(), e = b(), f2 = !He(d.memoizedState, e);
  f2 && (d.memoizedState = e, dh = true);
  d = d.queue;
  $h(ai.bind(null, c, d, a), [a]);
  if (d.getSnapshot !== b || f2 || null !== O && O.memoizedState.tag & 1) {
    c.flags |= 2048;
    bi(9, ci.bind(null, c, d, e, b), void 0, null);
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(c, b, e);
  }
  return e;
}
function di(a, b, c) {
  a.flags |= 16384;
  a = { getSnapshot: b, value: c };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
}
function ci(a, b, c, d) {
  b.value = c;
  b.getSnapshot = d;
  ei(b) && fi(a);
}
function ai(a, b, c) {
  return c(function() {
    ei(b) && fi(a);
  });
}
function ei(a) {
  var b = a.getSnapshot;
  a = a.value;
  try {
    var c = b();
    return !He(a, c);
  } catch (d) {
    return true;
  }
}
function fi(a) {
  var b = ih(a, 1);
  null !== b && gi(b, a, 1, -1);
}
function hi(a) {
  var b = Th();
  "function" === typeof a && (a = a());
  b.memoizedState = b.baseState = a;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
  b.queue = a;
  a = a.dispatch = ii.bind(null, M, a);
  return [b.memoizedState, a];
}
function bi(a, b, c, d) {
  a = { tag: a, create: b, destroy: c, deps: d, next: null };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
  return a;
}
function ji() {
  return Uh().memoizedState;
}
function ki(a, b, c, d) {
  var e = Th();
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
}
function li(a, b, c, d) {
  var e = Uh();
  d = void 0 === d ? null : d;
  var f2 = void 0;
  if (null !== N) {
    var g = N.memoizedState;
    f2 = g.destroy;
    if (null !== d && Mh(d, g.deps)) {
      e.memoizedState = bi(b, c, f2, d);
      return;
    }
  }
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, f2, d);
}
function mi(a, b) {
  return ki(8390656, 8, a, b);
}
function $h(a, b) {
  return li(2048, 8, a, b);
}
function ni(a, b) {
  return li(4, 2, a, b);
}
function oi(a, b) {
  return li(4, 4, a, b);
}
function pi(a, b) {
  if ("function" === typeof b) return a = a(), b(a), function() {
    b(null);
  };
  if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
    b.current = null;
  };
}
function qi(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return li(4, 4, pi.bind(null, b, a), c);
}
function ri() {
}
function si(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  c.memoizedState = [a, b];
  return a;
}
function ti(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  a = a();
  c.memoizedState = [a, b];
  return a;
}
function ui(a, b, c) {
  if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
  He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
  return b;
}
function vi(a, b) {
  var c = C;
  C = 0 !== c && 4 > c ? c : 4;
  a(true);
  var d = Gh.transition;
  Gh.transition = {};
  try {
    a(false), b();
  } finally {
    C = c, Gh.transition = d;
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(a, b, c) {
  var d = yi(a);
  c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, c);
  else if (c = hh(a, b, c, d), null !== c) {
    var e = R();
    gi(c, a, d, e);
    Bi(c, b, d);
  }
}
function ii(a, b, c) {
  var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, e);
  else {
    var f2 = a.alternate;
    if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
      var g = b.lastRenderedState, h = f2(g, c);
      e.hasEagerState = true;
      e.eagerState = h;
      if (He(h, g)) {
        var k2 = b.interleaved;
        null === k2 ? (e.next = e, gh(b)) : (e.next = k2.next, k2.next = e);
        b.interleaved = e;
        return;
      }
    } catch (l2) {
    } finally {
    }
    c = hh(a, b, e, d);
    null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
  }
}
function zi(a) {
  var b = a.alternate;
  return a === M || null !== b && b === M;
}
function Ai(a, b) {
  Jh = Ih = true;
  var c = a.pending;
  null === c ? b.next = b : (b.next = c.next, c.next = b);
  a.pending = b;
}
function Bi(a, b, c) {
  if (0 !== (c & 4194240)) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
  Th().memoizedState = [a, void 0 === b ? null : b];
  return a;
}, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return ki(
    4194308,
    4,
    pi.bind(null, b, a),
    c
  );
}, useLayoutEffect: function(a, b) {
  return ki(4194308, 4, a, b);
}, useInsertionEffect: function(a, b) {
  return ki(4, 2, a, b);
}, useMemo: function(a, b) {
  var c = Th();
  b = void 0 === b ? null : b;
  a = a();
  c.memoizedState = [a, b];
  return a;
}, useReducer: function(a, b, c) {
  var d = Th();
  b = void 0 !== c ? c(b) : b;
  d.memoizedState = d.baseState = b;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
  d.queue = a;
  a = a.dispatch = xi.bind(null, M, a);
  return [d.memoizedState, a];
}, useRef: function(a) {
  var b = Th();
  a = { current: a };
  return b.memoizedState = a;
}, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
  return Th().memoizedState = a;
}, useTransition: function() {
  var a = hi(false), b = a[0];
  a = vi.bind(null, a[1]);
  Th().memoizedState = a;
  return [b, a];
}, useMutableSource: function() {
}, useSyncExternalStore: function(a, b, c) {
  var d = M, e = Th();
  if (I) {
    if (void 0 === c) throw Error(p(407));
    c = c();
  } else {
    c = b();
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(d, b, c);
  }
  e.memoizedState = c;
  var f2 = { value: c, getSnapshot: b };
  e.queue = f2;
  mi(ai.bind(
    null,
    d,
    f2,
    a
  ), [a]);
  d.flags |= 2048;
  bi(9, ci.bind(null, d, f2, c, b), void 0, null);
  return c;
}, useId: function() {
  var a = Th(), b = Q.identifierPrefix;
  if (I) {
    var c = sg;
    var d = rg;
    c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
    b = ":" + b + "R" + c;
    c = Kh++;
    0 < c && (b += "H" + c.toString(32));
    b += ":";
  } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
  return a.memoizedState = b;
}, unstable_isNewReconciler: false }, Ph = {
  readContext: eh,
  useCallback: si,
  useContext: eh,
  useEffect: $h,
  useImperativeHandle: qi,
  useInsertionEffect: ni,
  useLayoutEffect: oi,
  useMemo: ti,
  useReducer: Wh,
  useRef: ji,
  useState: function() {
    return Wh(Vh);
  },
  useDebugValue: ri,
  useDeferredValue: function(a) {
    var b = Uh();
    return ui(b, N.memoizedState, a);
  },
  useTransition: function() {
    var a = Wh(Vh)[0], b = Uh().memoizedState;
    return [a, b];
  },
  useMutableSource: Yh,
  useSyncExternalStore: Zh,
  useId: wi,
  unstable_isNewReconciler: false
}, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
  return Xh(Vh);
}, useDebugValue: ri, useDeferredValue: function(a) {
  var b = Uh();
  return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
}, useTransition: function() {
  var a = Xh(Vh)[0], b = Uh().memoizedState;
  return [a, b];
}, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
function Ci(a, b) {
  if (a && a.defaultProps) {
    b = A({}, b);
    a = a.defaultProps;
    for (var c in a) void 0 === b[c] && (b[c] = a[c]);
    return b;
  }
  return b;
}
function Di(a, b, c, d) {
  b = a.memoizedState;
  c = c(d, b);
  c = null === c || void 0 === c ? b : A({}, b, c);
  a.memoizedState = c;
  0 === a.lanes && (a.updateQueue.baseState = c);
}
var Ei = { isMounted: function(a) {
  return (a = a._reactInternals) ? Vb(a) === a : false;
}, enqueueSetState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueReplaceState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.tag = 1;
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueForceUpdate: function(a, b) {
  a = a._reactInternals;
  var c = R(), d = yi(a), e = mh(c, d);
  e.tag = 2;
  void 0 !== b && null !== b && (e.callback = b);
  b = nh(a, e, d);
  null !== b && (gi(b, a, d, c), oh(b, a, d));
} };
function Fi(a, b, c, d, e, f2, g) {
  a = a.stateNode;
  return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f2) : true;
}
function Gi(a, b, c) {
  var d = false, e = Vf;
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
  b = new b(c, f2);
  a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
  b.updater = Ei;
  a.stateNode = b;
  b._reactInternals = a;
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f2);
  return b;
}
function Hi(a, b, c, d) {
  a = b.state;
  "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
  "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
  b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
}
function Ii(a, b, c, d) {
  var e = a.stateNode;
  e.props = c;
  e.state = a.memoizedState;
  e.refs = {};
  kh(a);
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? e.context = eh(f2) : (f2 = Zf(b) ? Xf : H.current, e.context = Yf(a, f2));
  e.state = a.memoizedState;
  f2 = b.getDerivedStateFromProps;
  "function" === typeof f2 && (Di(a, b, f2, c), e.state = a.memoizedState);
  "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
  "function" === typeof e.componentDidMount && (a.flags |= 4194308);
}
function Ji(a, b) {
  try {
    var c = "", d = b;
    do
      c += Pa(d), d = d.return;
    while (d);
    var e = c;
  } catch (f2) {
    e = "\nError generating stack: " + f2.message + "\n" + f2.stack;
  }
  return { value: a, source: b, stack: e, digest: null };
}
function Ki(a, b, c) {
  return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
}
function Li(a, b) {
  try {
    console.error(b.value);
  } catch (c) {
    setTimeout(function() {
      throw c;
    });
  }
}
var Mi = "function" === typeof WeakMap ? WeakMap : Map;
function Ni(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  c.payload = { element: null };
  var d = b.value;
  c.callback = function() {
    Oi || (Oi = true, Pi = d);
    Li(a, b);
  };
  return c;
}
function Qi(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  var d = a.type.getDerivedStateFromError;
  if ("function" === typeof d) {
    var e = b.value;
    c.payload = function() {
      return d(e);
    };
    c.callback = function() {
      Li(a, b);
    };
  }
  var f2 = a.stateNode;
  null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
    Li(a, b);
    "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
    var c2 = b.stack;
    this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
  });
  return c;
}
function Si(a, b, c) {
  var d = a.pingCache;
  if (null === d) {
    d = a.pingCache = new Mi();
    var e = /* @__PURE__ */ new Set();
    d.set(b, e);
  } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
  e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
}
function Ui(a) {
  do {
    var b;
    if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
    if (b) return a;
    a = a.return;
  } while (null !== a);
  return null;
}
function Vi(a, b, c, d, e) {
  if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
  a.flags |= 65536;
  a.lanes = e;
  return a;
}
var Wi = ua.ReactCurrentOwner, dh = false;
function Xi(a, b, c, d) {
  b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
}
function Yi(a, b, c, d, e) {
  c = c.render;
  var f2 = b.ref;
  ch(b, e);
  d = Nh(a, b, c, d, f2, e);
  c = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && c && vg(b);
  b.flags |= 1;
  Xi(a, b, d, e);
  return b.child;
}
function $i(a, b, c, d, e) {
  if (null === a) {
    var f2 = c.type;
    if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e);
    a = Rg(c.type, null, d, b, b.mode, e);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  f2 = a.child;
  if (0 === (a.lanes & e)) {
    var g = f2.memoizedProps;
    c = c.compare;
    c = null !== c ? c : Ie;
    if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
  }
  b.flags |= 1;
  a = Pg(f2, d);
  a.ref = b.ref;
  a.return = b;
  return b.child = a;
}
function bj(a, b, c, d, e) {
  if (null !== a) {
    var f2 = a.memoizedProps;
    if (Ie(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
    else return b.lanes = a.lanes, Zi(a, b, e);
  }
  return cj(a, b, c, d, e);
}
function dj(a, b, c) {
  var d = b.pendingProps, e = d.children, f2 = null !== a ? a.memoizedState : null;
  if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
  else {
    if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
    b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
    d = null !== f2 ? f2.baseLanes : c;
    G(ej, fj);
    fj |= d;
  }
  else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
  Xi(a, b, e, c);
  return b.child;
}
function gj(a, b) {
  var c = b.ref;
  if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
}
function cj(a, b, c, d, e) {
  var f2 = Zf(c) ? Xf : H.current;
  f2 = Yf(b, f2);
  ch(b, e);
  c = Nh(a, b, c, d, f2, e);
  d = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && d && vg(b);
  b.flags |= 1;
  Xi(a, b, c, e);
  return b.child;
}
function hj(a, b, c, d, e) {
  if (Zf(c)) {
    var f2 = true;
    cg(b);
  } else f2 = false;
  ch(b, e);
  if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
  else if (null === a) {
    var g = b.stateNode, h = b.memoizedProps;
    g.props = h;
    var k2 = g.context, l2 = c.contextType;
    "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H.current, l2 = Yf(b, l2));
    var m2 = c.getDerivedStateFromProps, q2 = "function" === typeof m2 || "function" === typeof g.getSnapshotBeforeUpdate;
    q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l2) && Hi(b, g, d, l2);
    jh = false;
    var r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    k2 = b.memoizedState;
    h !== d || r2 !== k2 || Wf.current || jh ? ("function" === typeof m2 && (Di(b, c, m2, d), k2 = b.memoizedState), (h = jh || Fi(b, c, h, d, r2, k2, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l2, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
  } else {
    g = b.stateNode;
    lh(a, b);
    h = b.memoizedProps;
    l2 = b.type === b.elementType ? h : Ci(b.type, h);
    g.props = l2;
    q2 = b.pendingProps;
    r2 = g.context;
    k2 = c.contextType;
    "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c) ? Xf : H.current, k2 = Yf(b, k2));
    var y2 = c.getDerivedStateFromProps;
    (m2 = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q2 || r2 !== k2) && Hi(b, g, d, k2);
    jh = false;
    r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    var n2 = b.memoizedState;
    h !== q2 || r2 !== n2 || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c, y2, d), n2 = b.memoizedState), (l2 = jh || Fi(b, c, l2, d, r2, n2, k2) || false) ? (m2 || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n2, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n2, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n2), g.props = d, g.state = n2, g.context = k2, d = l2) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), d = false);
  }
  return jj(a, b, c, d, f2, e);
}
function jj(a, b, c, d, e, f2) {
  gj(a, b);
  var g = 0 !== (b.flags & 128);
  if (!d && !g) return e && dg(b, c, false), Zi(a, b, f2);
  d = b.stateNode;
  Wi.current = b;
  var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
  b.flags |= 1;
  null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h, f2)) : Xi(a, b, h, f2);
  b.memoizedState = d.state;
  e && dg(b, c, true);
  return b.child;
}
function kj(a) {
  var b = a.stateNode;
  b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
  yh(a, b.containerInfo);
}
function lj(a, b, c, d, e) {
  Ig();
  Jg(e);
  b.flags |= 256;
  Xi(a, b, c, d);
  return b.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(a) {
  return { baseLanes: a, cachePool: null, transitions: null };
}
function oj(a, b, c) {
  var d = b.pendingProps, e = L.current, f2 = false, g = 0 !== (b.flags & 128), h;
  (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
  if (h) f2 = true, b.flags &= -129;
  else if (null === a || null !== a.memoizedState) e |= 1;
  G(L, e & 1);
  if (null === a) {
    Eg(b);
    a = b.memoizedState;
    if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
    g = d.children;
    a = d.fallback;
    return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
  }
  e = a.memoizedState;
  if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
  if (f2) {
    f2 = d.fallback;
    g = b.mode;
    e = a.child;
    h = e.sibling;
    var k2 = { mode: "hidden", children: d.children };
    0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e, k2), d.subtreeFlags = e.subtreeFlags & 14680064);
    null !== h ? f2 = Pg(h, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
    f2.return = b;
    d.return = b;
    d.sibling = f2;
    b.child = d;
    d = f2;
    f2 = b.child;
    g = a.child.memoizedState;
    g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
    f2.memoizedState = g;
    f2.childLanes = a.childLanes & ~c;
    b.memoizedState = mj;
    return d;
  }
  f2 = a.child;
  a = f2.sibling;
  d = Pg(f2, { mode: "visible", children: d.children });
  0 === (b.mode & 1) && (d.lanes = c);
  d.return = b;
  d.sibling = null;
  null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
  b.child = d;
  b.memoizedState = null;
  return d;
}
function qj(a, b) {
  b = pj({ mode: "visible", children: b }, a.mode, 0, null);
  b.return = a;
  return a.child = b;
}
function sj(a, b, c, d) {
  null !== d && Jg(d);
  Ug(b, a.child, null, c);
  a = qj(b, b.pendingProps.children);
  a.flags |= 2;
  b.memoizedState = null;
  return a;
}
function rj(a, b, c, d, e, f2, g) {
  if (c) {
    if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
    if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
    f2 = d.fallback;
    e = b.mode;
    d = pj({ mode: "visible", children: d.children }, e, 0, null);
    f2 = Tg(f2, e, g, null);
    f2.flags |= 2;
    d.return = b;
    f2.return = b;
    d.sibling = f2;
    b.child = d;
    0 !== (b.mode & 1) && Ug(b, a.child, null, g);
    b.child.memoizedState = nj(g);
    b.memoizedState = mj;
    return f2;
  }
  if (0 === (b.mode & 1)) return sj(a, b, g, null);
  if ("$!" === e.data) {
    d = e.nextSibling && e.nextSibling.dataset;
    if (d) var h = d.dgst;
    d = h;
    f2 = Error(p(419));
    d = Ki(f2, d, void 0);
    return sj(a, b, g, d);
  }
  h = 0 !== (g & a.childLanes);
  if (dh || h) {
    d = Q;
    if (null !== d) {
      switch (g & -g) {
        case 4:
          e = 2;
          break;
        case 16:
          e = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          e = 32;
          break;
        case 536870912:
          e = 268435456;
          break;
        default:
          e = 0;
      }
      e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
      0 !== e && e !== f2.retryLane && (f2.retryLane = e, ih(a, e), gi(d, a, e, -1));
    }
    tj();
    d = Ki(Error(p(421)));
    return sj(a, b, g, d);
  }
  if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
  a = f2.treeContext;
  yg = Lf(e.nextSibling);
  xg = b;
  I = true;
  zg = null;
  null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
  b = qj(b, d.children);
  b.flags |= 4096;
  return b;
}
function vj(a, b, c) {
  a.lanes |= b;
  var d = a.alternate;
  null !== d && (d.lanes |= b);
  bh(a.return, b, c);
}
function wj(a, b, c, d, e) {
  var f2 = a.memoizedState;
  null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e);
}
function xj(a, b, c) {
  var d = b.pendingProps, e = d.revealOrder, f2 = d.tail;
  Xi(a, b, d.children, c);
  d = L.current;
  if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
  else {
    if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
      if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
      else if (19 === a.tag) vj(a, c, b);
      else if (null !== a.child) {
        a.child.return = a;
        a = a.child;
        continue;
      }
      if (a === b) break a;
      for (; null === a.sibling; ) {
        if (null === a.return || a.return === b) break a;
        a = a.return;
      }
      a.sibling.return = a.return;
      a = a.sibling;
    }
    d &= 1;
  }
  G(L, d);
  if (0 === (b.mode & 1)) b.memoizedState = null;
  else switch (e) {
    case "forwards":
      c = b.child;
      for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
      c = e;
      null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
      wj(b, false, e, c, f2);
      break;
    case "backwards":
      c = null;
      e = b.child;
      for (b.child = null; null !== e; ) {
        a = e.alternate;
        if (null !== a && null === Ch(a)) {
          b.child = e;
          break;
        }
        a = e.sibling;
        e.sibling = c;
        c = e;
        e = a;
      }
      wj(b, true, c, null, f2);
      break;
    case "together":
      wj(b, false, null, null, void 0);
      break;
    default:
      b.memoizedState = null;
  }
  return b.child;
}
function ij(a, b) {
  0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
}
function Zi(a, b, c) {
  null !== a && (b.dependencies = a.dependencies);
  rh |= b.lanes;
  if (0 === (c & b.childLanes)) return null;
  if (null !== a && b.child !== a.child) throw Error(p(153));
  if (null !== b.child) {
    a = b.child;
    c = Pg(a, a.pendingProps);
    b.child = c;
    for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
    c.sibling = null;
  }
  return b.child;
}
function yj(a, b, c) {
  switch (b.tag) {
    case 3:
      kj(b);
      Ig();
      break;
    case 5:
      Ah(b);
      break;
    case 1:
      Zf(b.type) && cg(b);
      break;
    case 4:
      yh(b, b.stateNode.containerInfo);
      break;
    case 10:
      var d = b.type._context, e = b.memoizedProps.value;
      G(Wg, d._currentValue);
      d._currentValue = e;
      break;
    case 13:
      d = b.memoizedState;
      if (null !== d) {
        if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
        if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
        G(L, L.current & 1);
        a = Zi(a, b, c);
        return null !== a ? a.sibling : null;
      }
      G(L, L.current & 1);
      break;
    case 19:
      d = 0 !== (c & b.childLanes);
      if (0 !== (a.flags & 128)) {
        if (d) return xj(a, b, c);
        b.flags |= 128;
      }
      e = b.memoizedState;
      null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
      G(L, L.current);
      if (d) break;
      else return null;
    case 22:
    case 23:
      return b.lanes = 0, dj(a, b, c);
  }
  return Zi(a, b, c);
}
var zj, Aj, Bj, Cj;
zj = function(a, b) {
  for (var c = b.child; null !== c; ) {
    if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
    else if (4 !== c.tag && null !== c.child) {
      c.child.return = c;
      c = c.child;
      continue;
    }
    if (c === b) break;
    for (; null === c.sibling; ) {
      if (null === c.return || c.return === b) return;
      c = c.return;
    }
    c.sibling.return = c.return;
    c = c.sibling;
  }
};
Aj = function() {
};
Bj = function(a, b, c, d) {
  var e = a.memoizedProps;
  if (e !== d) {
    a = b.stateNode;
    xh(uh.current);
    var f2 = null;
    switch (c) {
      case "input":
        e = Ya(a, e);
        d = Ya(a, d);
        f2 = [];
        break;
      case "select":
        e = A({}, e, { value: void 0 });
        d = A({}, d, { value: void 0 });
        f2 = [];
        break;
      case "textarea":
        e = gb(a, e);
        d = gb(a, d);
        f2 = [];
        break;
      default:
        "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
    }
    ub(c, d);
    var g;
    c = null;
    for (l2 in e) if (!d.hasOwnProperty(l2) && e.hasOwnProperty(l2) && null != e[l2]) if ("style" === l2) {
      var h = e[l2];
      for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
    } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
    for (l2 in d) {
      var k2 = d[l2];
      h = null != e ? e[l2] : void 0;
      if (d.hasOwnProperty(l2) && k2 !== h && (null != k2 || null != h)) if ("style" === l2) if (h) {
        for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
        for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c || (c = {}), c[g] = k2[g]);
      } else c || (f2 || (f2 = []), f2.push(
        l2,
        c
      )), c = k2;
      else "dangerouslySetInnerHTML" === l2 ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f2 = f2 || []).push(l2, k2)) : "children" === l2 ? "string" !== typeof k2 && "number" !== typeof k2 || (f2 = f2 || []).push(l2, "" + k2) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea.hasOwnProperty(l2) ? (null != k2 && "onScroll" === l2 && D("scroll", a), f2 || h === k2 || (f2 = [])) : (f2 = f2 || []).push(l2, k2));
    }
    c && (f2 = f2 || []).push("style", c);
    var l2 = f2;
    if (b.updateQueue = l2) b.flags |= 4;
  }
};
Cj = function(a, b, c, d) {
  c !== d && (b.flags |= 4);
};
function Dj(a, b) {
  if (!I) switch (a.tailMode) {
    case "hidden":
      b = a.tail;
      for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
      null === c ? a.tail = null : c.sibling = null;
      break;
    case "collapsed":
      c = a.tail;
      for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
      null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
  }
}
function S(a) {
  var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
  if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
  else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
  a.subtreeFlags |= d;
  a.childLanes = c;
  return b;
}
function Ej(a, b, c) {
  var d = b.pendingProps;
  wg(b);
  switch (b.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return S(b), null;
    case 1:
      return Zf(b.type) && $f(), S(b), null;
    case 3:
      d = b.stateNode;
      zh();
      E(Wf);
      E(H);
      Eh();
      d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
      if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
      Aj(a, b);
      S(b);
      return null;
    case 5:
      Bh(b);
      var e = xh(wh.current);
      c = b.type;
      if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      else {
        if (!d) {
          if (null === b.stateNode) throw Error(p(166));
          S(b);
          return null;
        }
        a = xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.type;
          var f2 = b.memoizedProps;
          d[Of] = b;
          d[Pf] = f2;
          a = 0 !== (b.mode & 1);
          switch (c) {
            case "dialog":
              D("cancel", d);
              D("close", d);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", d);
              break;
            case "video":
            case "audio":
              for (e = 0; e < lf.length; e++) D(lf[e], d);
              break;
            case "source":
              D("error", d);
              break;
            case "img":
            case "image":
            case "link":
              D(
                "error",
                d
              );
              D("load", d);
              break;
            case "details":
              D("toggle", d);
              break;
            case "input":
              Za(d, f2);
              D("invalid", d);
              break;
            case "select":
              d._wrapperState = { wasMultiple: !!f2.multiple };
              D("invalid", d);
              break;
            case "textarea":
              hb(d, f2), D("invalid", d);
          }
          ub(c, f2);
          e = null;
          for (var g in f2) if (f2.hasOwnProperty(g)) {
            var h = f2[g];
            "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f2.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f2.suppressHydrationWarning && Af(
              d.textContent,
              h,
              a
            ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
          }
          switch (c) {
            case "input":
              Va(d);
              db(d, f2, true);
              break;
            case "textarea":
              Va(d);
              jb(d);
              break;
            case "select":
            case "option":
              break;
            default:
              "function" === typeof f2.onClick && (d.onclick = Bf);
          }
          d = e;
          b.updateQueue = d;
          null !== d && (b.flags |= 4);
        } else {
          g = 9 === e.nodeType ? e : e.ownerDocument;
          "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
          "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
          a[Of] = b;
          a[Pf] = d;
          zj(a, b, false, false);
          b.stateNode = a;
          a: {
            g = vb(c, d);
            switch (c) {
              case "dialog":
                D("cancel", a);
                D("close", a);
                e = d;
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", a);
                e = d;
                break;
              case "video":
              case "audio":
                for (e = 0; e < lf.length; e++) D(lf[e], a);
                e = d;
                break;
              case "source":
                D("error", a);
                e = d;
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  a
                );
                D("load", a);
                e = d;
                break;
              case "details":
                D("toggle", a);
                e = d;
                break;
              case "input":
                Za(a, d);
                e = Ya(a, d);
                D("invalid", a);
                break;
              case "option":
                e = d;
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple };
                e = A({}, d, { value: void 0 });
                D("invalid", a);
                break;
              case "textarea":
                hb(a, d);
                e = gb(a, d);
                D("invalid", a);
                break;
              default:
                e = d;
            }
            ub(c, e);
            h = e;
            for (f2 in h) if (h.hasOwnProperty(f2)) {
              var k2 = h[f2];
              "style" === f2 ? sb(a, k2) : "dangerouslySetInnerHTML" === f2 ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a, k2)) : "children" === f2 ? "string" === typeof k2 ? ("textarea" !== c || "" !== k2) && ob(a, k2) : "number" === typeof k2 && ob(a, "" + k2) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea.hasOwnProperty(f2) ? null != k2 && "onScroll" === f2 && D("scroll", a) : null != k2 && ta(a, f2, k2, g));
            }
            switch (c) {
              case "input":
                Va(a);
                db(a, d, false);
                break;
              case "textarea":
                Va(a);
                jb(a);
                break;
              case "option":
                null != d.value && a.setAttribute("value", "" + Sa(d.value));
                break;
              case "select":
                a.multiple = !!d.multiple;
                f2 = d.value;
                null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  true
                );
                break;
              default:
                "function" === typeof e.onClick && (a.onclick = Bf);
            }
            switch (c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                d = !!d.autoFocus;
                break a;
              case "img":
                d = true;
                break a;
              default:
                d = false;
            }
          }
          d && (b.flags |= 4);
        }
        null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      }
      S(b);
      return null;
    case 6:
      if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
      else {
        if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
        c = xh(wh.current);
        xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.memoizedProps;
          d[Of] = b;
          if (f2 = d.nodeValue !== c) {
            if (a = xg, null !== a) switch (a.tag) {
              case 3:
                Af(d.nodeValue, c, 0 !== (a.mode & 1));
                break;
              case 5:
                true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
            }
          }
          f2 && (b.flags |= 4);
        } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
      }
      S(b);
      return null;
    case 13:
      E(L);
      d = b.memoizedState;
      if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
        if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
        else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
          if (null === a) {
            if (!f2) throw Error(p(318));
            f2 = b.memoizedState;
            f2 = null !== f2 ? f2.dehydrated : null;
            if (!f2) throw Error(p(317));
            f2[Of] = b;
          } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
          S(b);
          f2 = false;
        } else null !== zg && (Fj(zg), zg = null), f2 = true;
        if (!f2) return b.flags & 65536 ? b : null;
      }
      if (0 !== (b.flags & 128)) return b.lanes = c, b;
      d = null !== d;
      d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
      null !== b.updateQueue && (b.flags |= 4);
      S(b);
      return null;
    case 4:
      return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
    case 10:
      return ah(b.type._context), S(b), null;
    case 17:
      return Zf(b.type) && $f(), S(b), null;
    case 19:
      E(L);
      f2 = b.memoizedState;
      if (null === f2) return S(b), null;
      d = 0 !== (b.flags & 128);
      g = f2.rendering;
      if (null === g) if (d) Dj(f2, false);
      else {
        if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
          g = Ch(a);
          if (null !== g) {
            b.flags |= 128;
            Dj(f2, false);
            d = g.updateQueue;
            null !== d && (b.updateQueue = d, b.flags |= 4);
            b.subtreeFlags = 0;
            d = c;
            for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
            G(L, L.current & 1 | 2);
            return b.child;
          }
          a = a.sibling;
        }
        null !== f2.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
      }
      else {
        if (!d) if (a = Ch(g), null !== a) {
          if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I) return S(b), null;
        } else 2 * B() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
        f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
      }
      if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
      S(b);
      return null;
    case 22:
    case 23:
      return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, b.tag));
}
function Ij(a, b) {
  wg(b);
  switch (b.tag) {
    case 1:
      return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 3:
      return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
    case 5:
      return Bh(b), null;
    case 13:
      E(L);
      a = b.memoizedState;
      if (null !== a && null !== a.dehydrated) {
        if (null === b.alternate) throw Error(p(340));
        Ig();
      }
      a = b.flags;
      return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 19:
      return E(L), null;
    case 4:
      return zh(), null;
    case 10:
      return ah(b.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
function Lj(a, b) {
  var c = a.ref;
  if (null !== c) if ("function" === typeof c) try {
    c(null);
  } catch (d) {
    W(a, b, d);
  }
  else c.current = null;
}
function Mj(a, b, c) {
  try {
    c();
  } catch (d) {
    W(a, b, d);
  }
}
var Nj = false;
function Oj(a, b) {
  Cf = dd;
  a = Me();
  if (Ne(a)) {
    if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
    else a: {
      c = (c = a.ownerDocument) && c.defaultView || window;
      var d = c.getSelection && c.getSelection();
      if (d && 0 !== d.rangeCount) {
        c = d.anchorNode;
        var e = d.anchorOffset, f2 = d.focusNode;
        d = d.focusOffset;
        try {
          c.nodeType, f2.nodeType;
        } catch (F2) {
          c = null;
          break a;
        }
        var g = 0, h = -1, k2 = -1, l2 = 0, m2 = 0, q2 = a, r2 = null;
        b: for (; ; ) {
          for (var y2; ; ) {
            q2 !== c || 0 !== e && 3 !== q2.nodeType || (h = g + e);
            q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k2 = g + d);
            3 === q2.nodeType && (g += q2.nodeValue.length);
            if (null === (y2 = q2.firstChild)) break;
            r2 = q2;
            q2 = y2;
          }
          for (; ; ) {
            if (q2 === a) break b;
            r2 === c && ++l2 === e && (h = g);
            r2 === f2 && ++m2 === d && (k2 = g);
            if (null !== (y2 = q2.nextSibling)) break;
            q2 = r2;
            r2 = q2.parentNode;
          }
          q2 = y2;
        }
        c = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
      } else c = null;
    }
    c = c || { start: 0, end: 0 };
  } else c = null;
  Df = { focusedElem: a, selectionRange: c };
  dd = false;
  for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
  else for (; null !== V; ) {
    b = V;
    try {
      var n2 = b.alternate;
      if (0 !== (b.flags & 1024)) switch (b.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (null !== n2) {
            var t2 = n2.memoizedProps, J2 = n2.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J2);
            x2.__reactInternalSnapshotBeforeUpdate = w2;
          }
          break;
        case 3:
          var u2 = b.stateNode.containerInfo;
          1 === u2.nodeType ? u2.textContent = "" : 9 === u2.nodeType && u2.documentElement && u2.removeChild(u2.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(p(163));
      }
    } catch (F2) {
      W(b, b.return, F2);
    }
    a = b.sibling;
    if (null !== a) {
      a.return = b.return;
      V = a;
      break;
    }
    V = b.return;
  }
  n2 = Nj;
  Nj = false;
  return n2;
}
function Pj(a, b, c) {
  var d = b.updateQueue;
  d = null !== d ? d.lastEffect : null;
  if (null !== d) {
    var e = d = d.next;
    do {
      if ((e.tag & a) === a) {
        var f2 = e.destroy;
        e.destroy = void 0;
        void 0 !== f2 && Mj(b, c, f2);
      }
      e = e.next;
    } while (e !== d);
  }
}
function Qj(a, b) {
  b = b.updateQueue;
  b = null !== b ? b.lastEffect : null;
  if (null !== b) {
    var c = b = b.next;
    do {
      if ((c.tag & a) === a) {
        var d = c.create;
        c.destroy = d();
      }
      c = c.next;
    } while (c !== b);
  }
}
function Rj(a) {
  var b = a.ref;
  if (null !== b) {
    var c = a.stateNode;
    switch (a.tag) {
      case 5:
        a = c;
        break;
      default:
        a = c;
    }
    "function" === typeof b ? b(a) : b.current = a;
  }
}
function Sj(a) {
  var b = a.alternate;
  null !== b && (a.alternate = null, Sj(b));
  a.child = null;
  a.deletions = null;
  a.sibling = null;
  5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
  a.stateNode = null;
  a.return = null;
  a.dependencies = null;
  a.memoizedProps = null;
  a.memoizedState = null;
  a.pendingProps = null;
  a.stateNode = null;
  a.updateQueue = null;
}
function Tj(a) {
  return 5 === a.tag || 3 === a.tag || 4 === a.tag;
}
function Uj(a) {
  a: for (; ; ) {
    for (; null === a.sibling; ) {
      if (null === a.return || Tj(a.return)) return null;
      a = a.return;
    }
    a.sibling.return = a.return;
    for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
      if (a.flags & 2) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      else a.child.return = a, a = a.child;
    }
    if (!(a.flags & 2)) return a.stateNode;
  }
}
function Vj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
  else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
}
function Wj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
  else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
}
var X = null, Xj = false;
function Yj(a, b, c) {
  for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
}
function Zj(a, b, c) {
  if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
    lc.onCommitFiberUnmount(kc, c);
  } catch (h) {
  }
  switch (c.tag) {
    case 5:
      U || Lj(c, b);
    case 6:
      var d = X, e = Xj;
      X = null;
      Yj(a, b, c);
      X = d;
      Xj = e;
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
      break;
    case 18:
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
      break;
    case 4:
      d = X;
      e = Xj;
      X = c.stateNode.containerInfo;
      Xj = true;
      Yj(a, b, c);
      X = d;
      Xj = e;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
        e = d = d.next;
        do {
          var f2 = e, g = f2.destroy;
          f2 = f2.tag;
          void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
          e = e.next;
        } while (e !== d);
      }
      Yj(a, b, c);
      break;
    case 1:
      if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
        d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
      } catch (h) {
        W(c, b, h);
      }
      Yj(a, b, c);
      break;
    case 21:
      Yj(a, b, c);
      break;
    case 22:
      c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
      break;
    default:
      Yj(a, b, c);
  }
}
function ak(a) {
  var b = a.updateQueue;
  if (null !== b) {
    a.updateQueue = null;
    var c = a.stateNode;
    null === c && (c = a.stateNode = new Kj());
    b.forEach(function(b2) {
      var d = bk.bind(null, a, b2);
      c.has(b2) || (c.add(b2), b2.then(d, d));
    });
  }
}
function ck(a, b) {
  var c = b.deletions;
  if (null !== c) for (var d = 0; d < c.length; d++) {
    var e = c[d];
    try {
      var f2 = a, g = b, h = g;
      a: for (; null !== h; ) {
        switch (h.tag) {
          case 5:
            X = h.stateNode;
            Xj = false;
            break a;
          case 3:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
          case 4:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
        }
        h = h.return;
      }
      if (null === X) throw Error(p(160));
      Zj(f2, g, e);
      X = null;
      Xj = false;
      var k2 = e.alternate;
      null !== k2 && (k2.return = null);
      e.return = null;
    } catch (l2) {
      W(e, b, l2);
    }
  }
  if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
}
function dk(a, b) {
  var c = a.alternate, d = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      ck(b, a);
      ek(a);
      if (d & 4) {
        try {
          Pj(3, a, a.return), Qj(3, a);
        } catch (t2) {
          W(a, a.return, t2);
        }
        try {
          Pj(5, a, a.return);
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 1:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      break;
    case 5:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      if (a.flags & 32) {
        var e = a.stateNode;
        try {
          ob(e, "");
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      if (d & 4 && (e = a.stateNode, null != e)) {
        var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h = a.type, k2 = a.updateQueue;
        a.updateQueue = null;
        if (null !== k2) try {
          "input" === h && "radio" === f2.type && null != f2.name && ab(e, f2);
          vb(h, g);
          var l2 = vb(h, f2);
          for (g = 0; g < k2.length; g += 2) {
            var m2 = k2[g], q2 = k2[g + 1];
            "style" === m2 ? sb(e, q2) : "dangerouslySetInnerHTML" === m2 ? nb(e, q2) : "children" === m2 ? ob(e, q2) : ta(e, m2, q2, l2);
          }
          switch (h) {
            case "input":
              bb(e, f2);
              break;
            case "textarea":
              ib(e, f2);
              break;
            case "select":
              var r2 = e._wrapperState.wasMultiple;
              e._wrapperState.wasMultiple = !!f2.multiple;
              var y2 = f2.value;
              null != y2 ? fb(e, !!f2.multiple, y2, false) : r2 !== !!f2.multiple && (null != f2.defaultValue ? fb(
                e,
                !!f2.multiple,
                f2.defaultValue,
                true
              ) : fb(e, !!f2.multiple, f2.multiple ? [] : "", false));
          }
          e[Pf] = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 6:
      ck(b, a);
      ek(a);
      if (d & 4) {
        if (null === a.stateNode) throw Error(p(162));
        e = a.stateNode;
        f2 = a.memoizedProps;
        try {
          e.nodeValue = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 3:
      ck(b, a);
      ek(a);
      if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
        bd(b.containerInfo);
      } catch (t2) {
        W(a, a.return, t2);
      }
      break;
    case 4:
      ck(b, a);
      ek(a);
      break;
    case 13:
      ck(b, a);
      ek(a);
      e = a.child;
      e.flags & 8192 && (f2 = null !== e.memoizedState, e.stateNode.isHidden = f2, !f2 || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
      d & 4 && ak(a);
      break;
    case 22:
      m2 = null !== c && null !== c.memoizedState;
      a.mode & 1 ? (U = (l2 = U) || m2, ck(b, a), U = l2) : ck(b, a);
      ek(a);
      if (d & 8192) {
        l2 = null !== a.memoizedState;
        if ((a.stateNode.isHidden = l2) && !m2 && 0 !== (a.mode & 1)) for (V = a, m2 = a.child; null !== m2; ) {
          for (q2 = V = m2; null !== V; ) {
            r2 = V;
            y2 = r2.child;
            switch (r2.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Pj(4, r2, r2.return);
                break;
              case 1:
                Lj(r2, r2.return);
                var n2 = r2.stateNode;
                if ("function" === typeof n2.componentWillUnmount) {
                  d = r2;
                  c = r2.return;
                  try {
                    b = d, n2.props = b.memoizedProps, n2.state = b.memoizedState, n2.componentWillUnmount();
                  } catch (t2) {
                    W(d, c, t2);
                  }
                }
                break;
              case 5:
                Lj(r2, r2.return);
                break;
              case 22:
                if (null !== r2.memoizedState) {
                  gk(q2);
                  continue;
                }
            }
            null !== y2 ? (y2.return = r2, V = y2) : gk(q2);
          }
          m2 = m2.sibling;
        }
        a: for (m2 = null, q2 = a; ; ) {
          if (5 === q2.tag) {
            if (null === m2) {
              m2 = q2;
              try {
                e = q2.stateNode, l2 ? (f2 = e.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h = q2.stateNode, k2 = q2.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
          } else if (6 === q2.tag) {
            if (null === m2) try {
              q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
            } catch (t2) {
              W(a, a.return, t2);
            }
          } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
            q2.child.return = q2;
            q2 = q2.child;
            continue;
          }
          if (q2 === a) break a;
          for (; null === q2.sibling; ) {
            if (null === q2.return || q2.return === a) break a;
            m2 === q2 && (m2 = null);
            q2 = q2.return;
          }
          m2 === q2 && (m2 = null);
          q2.sibling.return = q2.return;
          q2 = q2.sibling;
        }
      }
      break;
    case 19:
      ck(b, a);
      ek(a);
      d & 4 && ak(a);
      break;
    case 21:
      break;
    default:
      ck(
        b,
        a
      ), ek(a);
  }
}
function ek(a) {
  var b = a.flags;
  if (b & 2) {
    try {
      a: {
        for (var c = a.return; null !== c; ) {
          if (Tj(c)) {
            var d = c;
            break a;
          }
          c = c.return;
        }
        throw Error(p(160));
      }
      switch (d.tag) {
        case 5:
          var e = d.stateNode;
          d.flags & 32 && (ob(e, ""), d.flags &= -33);
          var f2 = Uj(a);
          Wj(a, f2, e);
          break;
        case 3:
        case 4:
          var g = d.stateNode.containerInfo, h = Uj(a);
          Vj(a, h, g);
          break;
        default:
          throw Error(p(161));
      }
    } catch (k2) {
      W(a, a.return, k2);
    }
    a.flags &= -3;
  }
  b & 4096 && (a.flags &= -4097);
}
function hk(a, b, c) {
  V = a;
  ik(a);
}
function ik(a, b, c) {
  for (var d = 0 !== (a.mode & 1); null !== V; ) {
    var e = V, f2 = e.child;
    if (22 === e.tag && d) {
      var g = null !== e.memoizedState || Jj;
      if (!g) {
        var h = e.alternate, k2 = null !== h && null !== h.memoizedState || U;
        h = Jj;
        var l2 = U;
        Jj = g;
        if ((U = k2) && !l2) for (V = e; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k2 ? (k2.return = g, V = k2) : jk(e);
        for (; null !== f2; ) V = f2, ik(f2), f2 = f2.sibling;
        V = e;
        Jj = h;
        U = l2;
      }
      kk(a);
    } else 0 !== (e.subtreeFlags & 8772) && null !== f2 ? (f2.return = e, V = f2) : kk(a);
  }
}
function kk(a) {
  for (; null !== V; ) {
    var b = V;
    if (0 !== (b.flags & 8772)) {
      var c = b.alternate;
      try {
        if (0 !== (b.flags & 8772)) switch (b.tag) {
          case 0:
          case 11:
          case 15:
            U || Qj(5, b);
            break;
          case 1:
            var d = b.stateNode;
            if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
            else {
              var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
              d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
            }
            var f2 = b.updateQueue;
            null !== f2 && sh(b, f2, d);
            break;
          case 3:
            var g = b.updateQueue;
            if (null !== g) {
              c = null;
              if (null !== b.child) switch (b.child.tag) {
                case 5:
                  c = b.child.stateNode;
                  break;
                case 1:
                  c = b.child.stateNode;
              }
              sh(b, g, c);
            }
            break;
          case 5:
            var h = b.stateNode;
            if (null === c && b.flags & 4) {
              c = h;
              var k2 = b.memoizedProps;
              switch (b.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  k2.autoFocus && c.focus();
                  break;
                case "img":
                  k2.src && (c.src = k2.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (null === b.memoizedState) {
              var l2 = b.alternate;
              if (null !== l2) {
                var m2 = l2.memoizedState;
                if (null !== m2) {
                  var q2 = m2.dehydrated;
                  null !== q2 && bd(q2);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(p(163));
        }
        U || b.flags & 512 && Rj(b);
      } catch (r2) {
        W(b, b.return, r2);
      }
    }
    if (b === a) {
      V = null;
      break;
    }
    c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function gk(a) {
  for (; null !== V; ) {
    var b = V;
    if (b === a) {
      V = null;
      break;
    }
    var c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function jk(a) {
  for (; null !== V; ) {
    var b = V;
    try {
      switch (b.tag) {
        case 0:
        case 11:
        case 15:
          var c = b.return;
          try {
            Qj(4, b);
          } catch (k2) {
            W(b, c, k2);
          }
          break;
        case 1:
          var d = b.stateNode;
          if ("function" === typeof d.componentDidMount) {
            var e = b.return;
            try {
              d.componentDidMount();
            } catch (k2) {
              W(b, e, k2);
            }
          }
          var f2 = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, f2, k2);
          }
          break;
        case 5:
          var g = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, g, k2);
          }
      }
    } catch (k2) {
      W(b, b.return, k2);
    }
    if (b === a) {
      V = null;
      break;
    }
    var h = b.sibling;
    if (null !== h) {
      h.return = b.return;
      V = h;
      break;
    }
    V = b.return;
  }
}
var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
function R() {
  return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
}
function yi(a) {
  if (0 === (a.mode & 1)) return 1;
  if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
  if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
  a = C;
  if (0 !== a) return a;
  a = window.event;
  a = void 0 === a ? 16 : jd(a.type);
  return a;
}
function gi(a, b, c, d) {
  if (50 < yk) throw yk = 0, zk = null, Error(p(185));
  Ac(a, c, d);
  if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
}
function Dk(a, b) {
  var c = a.callbackNode;
  wc(a, b);
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
  else if (b = d & -d, a.callbackPriority !== b) {
    null != c && bc(c);
    if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
      0 === (K & 6) && jg();
    }), c = null;
    else {
      switch (Dc(d)) {
        case 1:
          c = fc;
          break;
        case 4:
          c = gc;
          break;
        case 16:
          c = hc;
          break;
        case 536870912:
          c = jc;
          break;
        default:
          c = hc;
      }
      c = Fk(c, Gk.bind(null, a));
    }
    a.callbackPriority = b;
    a.callbackNode = c;
  }
}
function Gk(a, b) {
  Ak = -1;
  Bk = 0;
  if (0 !== (K & 6)) throw Error(p(327));
  var c = a.callbackNode;
  if (Hk() && a.callbackNode !== c) return null;
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) return null;
  if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
  else {
    b = d;
    var e = K;
    K |= 2;
    var f2 = Jk();
    if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
    do
      try {
        Lk();
        break;
      } catch (h) {
        Mk(a, h);
      }
    while (1);
    $g();
    mk.current = f2;
    K = e;
    null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
  }
  if (0 !== b) {
    2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
    if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
    if (6 === b) Ck(a, d);
    else {
      e = a.current.alternate;
      if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f2 = xc(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
      a.finishedWork = e;
      a.finishedLanes = d;
      switch (b) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(a, tk, uk);
          break;
        case 3:
          Ck(a, d);
          if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
            if (0 !== uc(a, 0)) break;
            e = a.suspendedLanes;
            if ((e & d) !== d) {
              R();
              a.pingedLanes |= a.suspendedLanes & e;
              break;
            }
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 4:
          Ck(a, d);
          if ((d & 4194240) === d) break;
          b = a.eventTimes;
          for (e = -1; 0 < d; ) {
            var g = 31 - oc(d);
            f2 = 1 << g;
            g = b[g];
            g > e && (e = g);
            d &= ~f2;
          }
          d = e;
          d = B() - d;
          d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
          if (10 < d) {
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 5:
          Pk(a, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  Dk(a, B());
  return a.callbackNode === c ? Gk.bind(null, a) : null;
}
function Nk(a, b) {
  var c = sk;
  a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
  a = Ik(a, b);
  2 !== a && (b = tk, tk = c, null !== b && Fj(b));
  return a;
}
function Fj(a) {
  null === tk ? tk = a : tk.push.apply(tk, a);
}
function Ok(a) {
  for (var b = a; ; ) {
    if (b.flags & 16384) {
      var c = b.updateQueue;
      if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
        var e = c[d], f2 = e.getSnapshot;
        e = e.value;
        try {
          if (!He(f2(), e)) return false;
        } catch (g) {
          return false;
        }
      }
    }
    c = b.child;
    if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
    else {
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return true;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
  }
  return true;
}
function Ck(a, b) {
  b &= ~rk;
  b &= ~qk;
  a.suspendedLanes |= b;
  a.pingedLanes &= ~b;
  for (a = a.expirationTimes; 0 < b; ) {
    var c = 31 - oc(b), d = 1 << c;
    a[c] = -1;
    b &= ~d;
  }
}
function Ek(a) {
  if (0 !== (K & 6)) throw Error(p(327));
  Hk();
  var b = uc(a, 0);
  if (0 === (b & 1)) return Dk(a, B()), null;
  var c = Ik(a, b);
  if (0 !== a.tag && 2 === c) {
    var d = xc(a);
    0 !== d && (b = d, c = Nk(a, d));
  }
  if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
  if (6 === c) throw Error(p(345));
  a.finishedWork = a.current.alternate;
  a.finishedLanes = b;
  Pk(a, tk, uk);
  Dk(a, B());
  return null;
}
function Qk(a, b) {
  var c = K;
  K |= 1;
  try {
    return a(b);
  } finally {
    K = c, 0 === K && (Gj = B() + 500, fg && jg());
  }
}
function Rk(a) {
  null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
  var b = K;
  K |= 1;
  var c = ok.transition, d = C;
  try {
    if (ok.transition = null, C = 1, a) return a();
  } finally {
    C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
  }
}
function Hj() {
  fj = ej.current;
  E(ej);
}
function Kk(a, b) {
  a.finishedWork = null;
  a.finishedLanes = 0;
  var c = a.timeoutHandle;
  -1 !== c && (a.timeoutHandle = -1, Gf(c));
  if (null !== Y) for (c = Y.return; null !== c; ) {
    var d = c;
    wg(d);
    switch (d.tag) {
      case 1:
        d = d.type.childContextTypes;
        null !== d && void 0 !== d && $f();
        break;
      case 3:
        zh();
        E(Wf);
        E(H);
        Eh();
        break;
      case 5:
        Bh(d);
        break;
      case 4:
        zh();
        break;
      case 13:
        E(L);
        break;
      case 19:
        E(L);
        break;
      case 10:
        ah(d.type._context);
        break;
      case 22:
      case 23:
        Hj();
    }
    c = c.return;
  }
  Q = a;
  Y = a = Pg(a.current, null);
  Z = fj = b;
  T = 0;
  pk = null;
  rk = qk = rh = 0;
  tk = sk = null;
  if (null !== fh) {
    for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
      c.interleaved = null;
      var e = d.next, f2 = c.pending;
      if (null !== f2) {
        var g = f2.next;
        f2.next = e;
        d.next = g;
      }
      c.pending = d;
    }
    fh = null;
  }
  return a;
}
function Mk(a, b) {
  do {
    var c = Y;
    try {
      $g();
      Fh.current = Rh;
      if (Ih) {
        for (var d = M.memoizedState; null !== d; ) {
          var e = d.queue;
          null !== e && (e.pending = null);
          d = d.next;
        }
        Ih = false;
      }
      Hh = 0;
      O = N = M = null;
      Jh = false;
      Kh = 0;
      nk.current = null;
      if (null === c || null === c.return) {
        T = 1;
        pk = b;
        Y = null;
        break;
      }
      a: {
        var f2 = a, g = c.return, h = c, k2 = b;
        b = Z;
        h.flags |= 32768;
        if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
          var l2 = k2, m2 = h, q2 = m2.tag;
          if (0 === (m2.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
            var r2 = m2.alternate;
            r2 ? (m2.updateQueue = r2.updateQueue, m2.memoizedState = r2.memoizedState, m2.lanes = r2.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
          }
          var y2 = Ui(g);
          if (null !== y2) {
            y2.flags &= -257;
            Vi(y2, g, h, f2, b);
            y2.mode & 1 && Si(f2, l2, b);
            b = y2;
            k2 = l2;
            var n2 = b.updateQueue;
            if (null === n2) {
              var t2 = /* @__PURE__ */ new Set();
              t2.add(k2);
              b.updateQueue = t2;
            } else n2.add(k2);
            break a;
          } else {
            if (0 === (b & 1)) {
              Si(f2, l2, b);
              tj();
              break a;
            }
            k2 = Error(p(426));
          }
        } else if (I && h.mode & 1) {
          var J2 = Ui(g);
          if (null !== J2) {
            0 === (J2.flags & 65536) && (J2.flags |= 256);
            Vi(J2, g, h, f2, b);
            Jg(Ji(k2, h));
            break a;
          }
        }
        f2 = k2 = Ji(k2, h);
        4 !== T && (T = 2);
        null === sk ? sk = [f2] : sk.push(f2);
        f2 = g;
        do {
          switch (f2.tag) {
            case 3:
              f2.flags |= 65536;
              b &= -b;
              f2.lanes |= b;
              var x2 = Ni(f2, k2, b);
              ph(f2, x2);
              break a;
            case 1:
              h = k2;
              var w2 = f2.type, u2 = f2.stateNode;
              if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u2 && "function" === typeof u2.componentDidCatch && (null === Ri || !Ri.has(u2)))) {
                f2.flags |= 65536;
                b &= -b;
                f2.lanes |= b;
                var F2 = Qi(f2, h, b);
                ph(f2, F2);
                break a;
              }
          }
          f2 = f2.return;
        } while (null !== f2);
      }
      Sk(c);
    } catch (na) {
      b = na;
      Y === c && null !== c && (Y = c = c.return);
      continue;
    }
    break;
  } while (1);
}
function Jk() {
  var a = mk.current;
  mk.current = Rh;
  return null === a ? Rh : a;
}
function tj() {
  if (0 === T || 3 === T || 2 === T) T = 4;
  null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
}
function Ik(a, b) {
  var c = K;
  K |= 2;
  var d = Jk();
  if (Q !== a || Z !== b) uk = null, Kk(a, b);
  do
    try {
      Tk();
      break;
    } catch (e) {
      Mk(a, e);
    }
  while (1);
  $g();
  K = c;
  mk.current = d;
  if (null !== Y) throw Error(p(261));
  Q = null;
  Z = 0;
  return T;
}
function Tk() {
  for (; null !== Y; ) Uk(Y);
}
function Lk() {
  for (; null !== Y && !cc(); ) Uk(Y);
}
function Uk(a) {
  var b = Vk(a.alternate, a, fj);
  a.memoizedProps = a.pendingProps;
  null === b ? Sk(a) : Y = b;
  nk.current = null;
}
function Sk(a) {
  var b = a;
  do {
    var c = b.alternate;
    a = b.return;
    if (0 === (b.flags & 32768)) {
      if (c = Ej(c, b, fj), null !== c) {
        Y = c;
        return;
      }
    } else {
      c = Ij(c, b);
      if (null !== c) {
        c.flags &= 32767;
        Y = c;
        return;
      }
      if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
      else {
        T = 6;
        Y = null;
        return;
      }
    }
    b = b.sibling;
    if (null !== b) {
      Y = b;
      return;
    }
    Y = b = a;
  } while (null !== b);
  0 === T && (T = 5);
}
function Pk(a, b, c) {
  var d = C, e = ok.transition;
  try {
    ok.transition = null, C = 1, Wk(a, b, c, d);
  } finally {
    ok.transition = e, C = d;
  }
  return null;
}
function Wk(a, b, c, d) {
  do
    Hk();
  while (null !== wk);
  if (0 !== (K & 6)) throw Error(p(327));
  c = a.finishedWork;
  var e = a.finishedLanes;
  if (null === c) return null;
  a.finishedWork = null;
  a.finishedLanes = 0;
  if (c === a.current) throw Error(p(177));
  a.callbackNode = null;
  a.callbackPriority = 0;
  var f2 = c.lanes | c.childLanes;
  Bc(a, f2);
  a === Q && (Y = Q = null, Z = 0);
  0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
    Hk();
    return null;
  }));
  f2 = 0 !== (c.flags & 15990);
  if (0 !== (c.subtreeFlags & 15990) || f2) {
    f2 = ok.transition;
    ok.transition = null;
    var g = C;
    C = 1;
    var h = K;
    K |= 4;
    nk.current = null;
    Oj(a, c);
    dk(c, a);
    Oe(Df);
    dd = !!Cf;
    Df = Cf = null;
    a.current = c;
    hk(c);
    dc();
    K = h;
    C = g;
    ok.transition = f2;
  } else a.current = c;
  vk && (vk = false, wk = a, xk = e);
  f2 = a.pendingLanes;
  0 === f2 && (Ri = null);
  mc(c.stateNode);
  Dk(a, B());
  if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
  if (Oi) throw Oi = false, a = Pi, Pi = null, a;
  0 !== (xk & 1) && 0 !== a.tag && Hk();
  f2 = a.pendingLanes;
  0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
  jg();
  return null;
}
function Hk() {
  if (null !== wk) {
    var a = Dc(xk), b = ok.transition, c = C;
    try {
      ok.transition = null;
      C = 16 > a ? 16 : a;
      if (null === wk) var d = false;
      else {
        a = wk;
        wk = null;
        xk = 0;
        if (0 !== (K & 6)) throw Error(p(331));
        var e = K;
        K |= 4;
        for (V = a.current; null !== V; ) {
          var f2 = V, g = f2.child;
          if (0 !== (V.flags & 16)) {
            var h = f2.deletions;
            if (null !== h) {
              for (var k2 = 0; k2 < h.length; k2++) {
                var l2 = h[k2];
                for (V = l2; null !== V; ) {
                  var m2 = V;
                  switch (m2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(8, m2, f2);
                  }
                  var q2 = m2.child;
                  if (null !== q2) q2.return = m2, V = q2;
                  else for (; null !== V; ) {
                    m2 = V;
                    var r2 = m2.sibling, y2 = m2.return;
                    Sj(m2);
                    if (m2 === l2) {
                      V = null;
                      break;
                    }
                    if (null !== r2) {
                      r2.return = y2;
                      V = r2;
                      break;
                    }
                    V = y2;
                  }
                }
              }
              var n2 = f2.alternate;
              if (null !== n2) {
                var t2 = n2.child;
                if (null !== t2) {
                  n2.child = null;
                  do {
                    var J2 = t2.sibling;
                    t2.sibling = null;
                    t2 = J2;
                  } while (null !== t2);
                }
              }
              V = f2;
            }
          }
          if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V = g;
          else b: for (; null !== V; ) {
            f2 = V;
            if (0 !== (f2.flags & 2048)) switch (f2.tag) {
              case 0:
              case 11:
              case 15:
                Pj(9, f2, f2.return);
            }
            var x2 = f2.sibling;
            if (null !== x2) {
              x2.return = f2.return;
              V = x2;
              break b;
            }
            V = f2.return;
          }
        }
        var w2 = a.current;
        for (V = w2; null !== V; ) {
          g = V;
          var u2 = g.child;
          if (0 !== (g.subtreeFlags & 2064) && null !== u2) u2.return = g, V = u2;
          else b: for (g = w2; null !== V; ) {
            h = V;
            if (0 !== (h.flags & 2048)) try {
              switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Qj(9, h);
              }
            } catch (na) {
              W(h, h.return, na);
            }
            if (h === g) {
              V = null;
              break b;
            }
            var F2 = h.sibling;
            if (null !== F2) {
              F2.return = h.return;
              V = F2;
              break b;
            }
            V = h.return;
          }
        }
        K = e;
        jg();
        if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
          lc.onPostCommitFiberRoot(kc, a);
        } catch (na) {
        }
        d = true;
      }
      return d;
    } finally {
      C = c, ok.transition = b;
    }
  }
  return false;
}
function Xk(a, b, c) {
  b = Ji(c, b);
  b = Ni(a, b, 1);
  a = nh(a, b, 1);
  b = R();
  null !== a && (Ac(a, 1, b), Dk(a, b));
}
function W(a, b, c) {
  if (3 === a.tag) Xk(a, a, c);
  else for (; null !== b; ) {
    if (3 === b.tag) {
      Xk(b, a, c);
      break;
    } else if (1 === b.tag) {
      var d = b.stateNode;
      if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
        a = Ji(c, a);
        a = Qi(b, a, 1);
        b = nh(b, a, 1);
        a = R();
        null !== b && (Ac(b, 1, a), Dk(b, a));
        break;
      }
    }
    b = b.return;
  }
}
function Ti(a, b, c) {
  var d = a.pingCache;
  null !== d && d.delete(b);
  b = R();
  a.pingedLanes |= a.suspendedLanes & c;
  Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
  Dk(a, b);
}
function Yk(a, b) {
  0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
  var c = R();
  a = ih(a, b);
  null !== a && (Ac(a, b, c), Dk(a, c));
}
function uj(a) {
  var b = a.memoizedState, c = 0;
  null !== b && (c = b.retryLane);
  Yk(a, c);
}
function bk(a, b) {
  var c = 0;
  switch (a.tag) {
    case 13:
      var d = a.stateNode;
      var e = a.memoizedState;
      null !== e && (c = e.retryLane);
      break;
    case 19:
      d = a.stateNode;
      break;
    default:
      throw Error(p(314));
  }
  null !== d && d.delete(b);
  Yk(a, c);
}
var Vk;
Vk = function(a, b, c) {
  if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
  else {
    if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
    dh = 0 !== (a.flags & 131072) ? true : false;
  }
  else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
  b.lanes = 0;
  switch (b.tag) {
    case 2:
      var d = b.type;
      ij(a, b);
      a = b.pendingProps;
      var e = Yf(b, H.current);
      ch(b, c);
      e = Nh(null, b, d, a, e, c);
      var f2 = Sh();
      b.flags |= 1;
      "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I && f2 && vg(b), Xi(null, b, e, c), b = b.child);
      return b;
    case 16:
      d = b.elementType;
      a: {
        ij(a, b);
        a = b.pendingProps;
        e = d._init;
        d = e(d._payload);
        b.type = d;
        e = b.tag = Zk(d);
        a = Ci(d, a);
        switch (e) {
          case 0:
            b = cj(null, b, d, a, c);
            break a;
          case 1:
            b = hj(null, b, d, a, c);
            break a;
          case 11:
            b = Yi(null, b, d, a, c);
            break a;
          case 14:
            b = $i(null, b, d, Ci(d.type, a), c);
            break a;
        }
        throw Error(p(
          306,
          d,
          ""
        ));
      }
      return b;
    case 0:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
    case 1:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
    case 3:
      a: {
        kj(b);
        if (null === a) throw Error(p(387));
        d = b.pendingProps;
        f2 = b.memoizedState;
        e = f2.element;
        lh(a, b);
        qh(b, d, null, c);
        var g = b.memoizedState;
        d = g.element;
        if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
          e = Ji(Error(p(423)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else if (d !== e) {
          e = Ji(Error(p(424)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
        else {
          Ig();
          if (d === e) {
            b = Zi(a, b, c);
            break a;
          }
          Xi(a, b, d, c);
        }
        b = b.child;
      }
      return b;
    case 5:
      return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
    case 6:
      return null === a && Eg(b), null;
    case 13:
      return oj(a, b, c);
    case 4:
      return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
    case 11:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
    case 7:
      return Xi(a, b, b.pendingProps, c), b.child;
    case 8:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 12:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 10:
      a: {
        d = b.type._context;
        e = b.pendingProps;
        f2 = b.memoizedProps;
        g = e.value;
        G(Wg, d._currentValue);
        d._currentValue = g;
        if (null !== f2) if (He(f2.value, g)) {
          if (f2.children === e.children && !Wf.current) {
            b = Zi(a, b, c);
            break a;
          }
        } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
          var h = f2.dependencies;
          if (null !== h) {
            g = f2.child;
            for (var k2 = h.firstContext; null !== k2; ) {
              if (k2.context === d) {
                if (1 === f2.tag) {
                  k2 = mh(-1, c & -c);
                  k2.tag = 2;
                  var l2 = f2.updateQueue;
                  if (null !== l2) {
                    l2 = l2.shared;
                    var m2 = l2.pending;
                    null === m2 ? k2.next = k2 : (k2.next = m2.next, m2.next = k2);
                    l2.pending = k2;
                  }
                }
                f2.lanes |= c;
                k2 = f2.alternate;
                null !== k2 && (k2.lanes |= c);
                bh(
                  f2.return,
                  c,
                  b
                );
                h.lanes |= c;
                break;
              }
              k2 = k2.next;
            }
          } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
          else if (18 === f2.tag) {
            g = f2.return;
            if (null === g) throw Error(p(341));
            g.lanes |= c;
            h = g.alternate;
            null !== h && (h.lanes |= c);
            bh(g, c, b);
            g = f2.sibling;
          } else g = f2.child;
          if (null !== g) g.return = f2;
          else for (g = f2; null !== g; ) {
            if (g === b) {
              g = null;
              break;
            }
            f2 = g.sibling;
            if (null !== f2) {
              f2.return = g.return;
              g = f2;
              break;
            }
            g = g.return;
          }
          f2 = g;
        }
        Xi(a, b, e.children, c);
        b = b.child;
      }
      return b;
    case 9:
      return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
    case 14:
      return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
    case 15:
      return bj(a, b, b.type, b.pendingProps, c);
    case 17:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
    case 19:
      return xj(a, b, c);
    case 22:
      return dj(a, b, c);
  }
  throw Error(p(156, b.tag));
};
function Fk(a, b) {
  return ac(a, b);
}
function $k(a, b, c, d) {
  this.tag = a;
  this.key = c;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.ref = null;
  this.pendingProps = b;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = d;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function Bg(a, b, c, d) {
  return new $k(a, b, c, d);
}
function aj(a) {
  a = a.prototype;
  return !(!a || !a.isReactComponent);
}
function Zk(a) {
  if ("function" === typeof a) return aj(a) ? 1 : 0;
  if (void 0 !== a && null !== a) {
    a = a.$$typeof;
    if (a === Da) return 11;
    if (a === Ga) return 14;
  }
  return 2;
}
function Pg(a, b) {
  var c = a.alternate;
  null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
  c.flags = a.flags & 14680064;
  c.childLanes = a.childLanes;
  c.lanes = a.lanes;
  c.child = a.child;
  c.memoizedProps = a.memoizedProps;
  c.memoizedState = a.memoizedState;
  c.updateQueue = a.updateQueue;
  b = a.dependencies;
  c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
  c.sibling = a.sibling;
  c.index = a.index;
  c.ref = a.ref;
  return c;
}
function Rg(a, b, c, d, e, f2) {
  var g = 2;
  d = a;
  if ("function" === typeof a) aj(a) && (g = 1);
  else if ("string" === typeof a) g = 5;
  else a: switch (a) {
    case ya:
      return Tg(c.children, e, f2, b);
    case za:
      g = 8;
      e |= 8;
      break;
    case Aa:
      return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f2, a;
    case Ea:
      return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f2, a;
    case Fa:
      return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f2, a;
    case Ia:
      return pj(c, e, f2, b);
    default:
      if ("object" === typeof a && null !== a) switch (a.$$typeof) {
        case Ba:
          g = 10;
          break a;
        case Ca:
          g = 9;
          break a;
        case Da:
          g = 11;
          break a;
        case Ga:
          g = 14;
          break a;
        case Ha:
          g = 16;
          d = null;
          break a;
      }
      throw Error(p(130, null == a ? a : typeof a, ""));
  }
  b = Bg(g, c, b, e);
  b.elementType = a;
  b.type = d;
  b.lanes = f2;
  return b;
}
function Tg(a, b, c, d) {
  a = Bg(7, a, d, b);
  a.lanes = c;
  return a;
}
function pj(a, b, c, d) {
  a = Bg(22, a, d, b);
  a.elementType = Ia;
  a.lanes = c;
  a.stateNode = { isHidden: false };
  return a;
}
function Qg(a, b, c) {
  a = Bg(6, a, null, b);
  a.lanes = c;
  return a;
}
function Sg(a, b, c) {
  b = Bg(4, null !== a.children ? a.children : [], a.key, b);
  b.lanes = c;
  b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
  return b;
}
function al(a, b, c, d, e) {
  this.tag = b;
  this.containerInfo = a;
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.pendingContext = this.context = null;
  this.callbackPriority = 0;
  this.eventTimes = zc(0);
  this.expirationTimes = zc(-1);
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = zc(0);
  this.identifierPrefix = d;
  this.onRecoverableError = e;
  this.mutableSourceEagerHydrationData = null;
}
function bl(a, b, c, d, e, f2, g, h, k2) {
  a = new al(a, b, c, h, k2);
  1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
  f2 = Bg(3, null, null, b);
  a.current = f2;
  f2.stateNode = a;
  f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
  kh(f2);
  return a;
}
function cl(a, b, c) {
  var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
}
function dl(a) {
  if (!a) return Vf;
  a = a._reactInternals;
  a: {
    if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
    var b = a;
    do {
      switch (b.tag) {
        case 3:
          b = b.stateNode.context;
          break a;
        case 1:
          if (Zf(b.type)) {
            b = b.stateNode.__reactInternalMemoizedMergedChildContext;
            break a;
          }
      }
      b = b.return;
    } while (null !== b);
    throw Error(p(171));
  }
  if (1 === a.tag) {
    var c = a.type;
    if (Zf(c)) return bg(a, c, b);
  }
  return b;
}
function el(a, b, c, d, e, f2, g, h, k2) {
  a = bl(c, d, true, a, e, f2, g, h, k2);
  a.context = dl(null);
  c = a.current;
  d = R();
  e = yi(c);
  f2 = mh(d, e);
  f2.callback = void 0 !== b && null !== b ? b : null;
  nh(c, f2, e);
  a.current.lanes = e;
  Ac(a, e, d);
  Dk(a, d);
  return a;
}
function fl(a, b, c, d) {
  var e = b.current, f2 = R(), g = yi(e);
  c = dl(c);
  null === b.context ? b.context = c : b.pendingContext = c;
  b = mh(f2, g);
  b.payload = { element: a };
  d = void 0 === d ? null : d;
  null !== d && (b.callback = d);
  a = nh(e, b, g);
  null !== a && (gi(a, e, g, f2), oh(a, e, g));
  return g;
}
function gl(a) {
  a = a.current;
  if (!a.child) return null;
  switch (a.child.tag) {
    case 5:
      return a.child.stateNode;
    default:
      return a.child.stateNode;
  }
}
function hl(a, b) {
  a = a.memoizedState;
  if (null !== a && null !== a.dehydrated) {
    var c = a.retryLane;
    a.retryLane = 0 !== c && c < b ? c : b;
  }
}
function il(a, b) {
  hl(a, b);
  (a = a.alternate) && hl(a, b);
}
function jl() {
  return null;
}
var kl = "function" === typeof reportError ? reportError : function(a) {
  console.error(a);
};
function ll(a) {
  this._internalRoot = a;
}
ml.prototype.render = ll.prototype.render = function(a) {
  var b = this._internalRoot;
  if (null === b) throw Error(p(409));
  fl(a, b, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function() {
  var a = this._internalRoot;
  if (null !== a) {
    this._internalRoot = null;
    var b = a.containerInfo;
    Rk(function() {
      fl(null, a, null, null);
    });
    b[uf] = null;
  }
};
function ml(a) {
  this._internalRoot = a;
}
ml.prototype.unstable_scheduleHydration = function(a) {
  if (a) {
    var b = Hc();
    a = { blockedOn: null, target: a, priority: b };
    for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
    Qc.splice(c, 0, a);
    0 === c && Vc(a);
  }
};
function nl(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
}
function ol(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
}
function pl() {
}
function ql(a, b, c, d, e) {
  if (e) {
    if ("function" === typeof d) {
      var f2 = d;
      d = function() {
        var a2 = gl(g);
        f2.call(a2);
      };
    }
    var g = el(b, d, a, 0, null, false, false, "", pl);
    a._reactRootContainer = g;
    a[uf] = g.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    Rk();
    return g;
  }
  for (; e = a.lastChild; ) a.removeChild(e);
  if ("function" === typeof d) {
    var h = d;
    d = function() {
      var a2 = gl(k2);
      h.call(a2);
    };
  }
  var k2 = bl(a, 0, false, null, null, false, false, "", pl);
  a._reactRootContainer = k2;
  a[uf] = k2.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  Rk(function() {
    fl(b, k2, c, d);
  });
  return k2;
}
function rl(a, b, c, d, e) {
  var f2 = c._reactRootContainer;
  if (f2) {
    var g = f2;
    if ("function" === typeof e) {
      var h = e;
      e = function() {
        var a2 = gl(g);
        h.call(a2);
      };
    }
    fl(b, g, a, e);
  } else g = ql(c, b, a, e, d);
  return gl(g);
}
Ec = function(a) {
  switch (a.tag) {
    case 3:
      var b = a.stateNode;
      if (b.current.memoizedState.isDehydrated) {
        var c = tc(b.pendingLanes);
        0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
      }
      break;
    case 13:
      Rk(function() {
        var b2 = ih(a, 1);
        if (null !== b2) {
          var c2 = R();
          gi(b2, a, 1, c2);
        }
      }), il(a, 1);
  }
};
Fc = function(a) {
  if (13 === a.tag) {
    var b = ih(a, 134217728);
    if (null !== b) {
      var c = R();
      gi(b, a, 134217728, c);
    }
    il(a, 134217728);
  }
};
Gc = function(a) {
  if (13 === a.tag) {
    var b = yi(a), c = ih(a, b);
    if (null !== c) {
      var d = R();
      gi(c, a, b, d);
    }
    il(a, b);
  }
};
Hc = function() {
  return C;
};
Ic = function(a, b) {
  var c = C;
  try {
    return C = a, b();
  } finally {
    C = c;
  }
};
yb = function(a, b, c) {
  switch (b) {
    case "input":
      bb(a, c);
      b = c.name;
      if ("radio" === c.type && null != b) {
        for (c = a; c.parentNode; ) c = c.parentNode;
        c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
        for (b = 0; b < c.length; b++) {
          var d = c[b];
          if (d !== a && d.form === a.form) {
            var e = Db(d);
            if (!e) throw Error(p(90));
            Wa(d);
            bb(d, e);
          }
        }
      }
      break;
    case "textarea":
      ib(a, c);
      break;
    case "select":
      b = c.value, null != b && fb(a, !!c.multiple, b, false);
  }
};
Gb = Qk;
Hb = Rk;
var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
  a = Zb(a);
  return null === a ? null : a.stateNode;
}, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber) try {
    kc = vl.inject(ul), lc = vl;
  } catch (a) {
  }
}
reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
reactDom_production_min.createPortal = function(a, b) {
  var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
  if (!nl(b)) throw Error(p(200));
  return cl(a, b, null, c);
};
reactDom_production_min.createRoot = function(a, b) {
  if (!nl(a)) throw Error(p(299));
  var c = false, d = "", e = kl;
  null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
  b = bl(a, 1, false, null, null, c, false, d, e);
  a[uf] = b.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  return new ll(b);
};
reactDom_production_min.findDOMNode = function(a) {
  if (null == a) return null;
  if (1 === a.nodeType) return a;
  var b = a._reactInternals;
  if (void 0 === b) {
    if ("function" === typeof a.render) throw Error(p(188));
    a = Object.keys(a).join(",");
    throw Error(p(268, a));
  }
  a = Zb(b);
  a = null === a ? null : a.stateNode;
  return a;
};
reactDom_production_min.flushSync = function(a) {
  return Rk(a);
};
reactDom_production_min.hydrate = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, true, c);
};
reactDom_production_min.hydrateRoot = function(a, b, c) {
  if (!nl(a)) throw Error(p(405));
  var d = null != c && c.hydratedSources || null, e = false, f2 = "", g = kl;
  null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
  b = el(b, null, a, 1, null != c ? c : null, e, false, f2, g);
  a[uf] = b.current;
  sf(a);
  if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
    c,
    e
  );
  return new ml(b);
};
reactDom_production_min.render = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, false, c);
};
reactDom_production_min.unmountComponentAtNode = function(a) {
  if (!ol(a)) throw Error(p(40));
  return a._reactRootContainer ? (Rk(function() {
    rl(null, null, a, false, function() {
      a._reactRootContainer = null;
      a[uf] = null;
    });
  }), true) : false;
};
reactDom_production_min.unstable_batchedUpdates = Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
  if (!ol(c)) throw Error(p(200));
  if (null == a || void 0 === a._reactInternals) throw Error(p(38));
  return rl(a, b, c, false, d);
};
reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
function checkDCE() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
    return;
  }
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    console.error(err);
  }
}
{
  checkDCE();
  reactDom.exports = reactDom_production_min;
}
var reactDomExports = reactDom.exports;
var m = reactDomExports;
{
  client.createRoot = m.createRoot;
  client.hydrateRoot = m.hydrateRoot;
}
function DetailBadge({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.4rem] border border-white/80 bg-white/80 p-4 shadow-soft", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-400", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-lg font-semibold text-ink", children: value })
  ] });
}
function FileUploader({
  sourceFile,
  validation,
  onFileSelected,
  onTransform,
  isTransforming,
  actionTone = "idle"
}) {
  var _a, _b;
  const canTransform = Boolean(sourceFile && (validation == null ? void 0 : validation.isValid) && sourceFile.rows.length > 0 && !isTransforming);
  const previewHeaders = ((_a = sourceFile == null ? void 0 : sourceFile.headers) == null ? void 0 : _a.slice(0, 8)) ?? [];
  const nextStepCopy = actionTone === "ready" ? "El archivo quedó validado. El siguiente foco es ejecutar la transformación." : actionTone === "processing" ? "La transformación está corriendo. En cuanto termine, el resumen final se centrará en pantalla." : actionTone === "error" ? "La carga necesita corrección antes de continuar." : "Carga un libro para activar el flujo guiado.";
  const handleDrop = (event) => {
    var _a2;
    event.preventDefault();
    const file = (_a2 = event.dataTransfer.files) == null ? void 0 : _a2[0];
    if (file) {
      onFileSelected(file);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-[2rem] border border-white/70 bg-white/95 p-6 shadow-panel backdrop-blur sm:p-7", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.26em] text-slate-400", children: "Paso 1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 text-2xl font-semibold text-ink", children: "Carga el libro de remuneraciones" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-6 text-slate-500", children: "La app procesa la primera hoja del Excel, valida las columnas mínimas y genera el archivo de carga histórica para BUK sin enviar datos a ningún servidor." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700", children: "Formatos permitidos: .xls / .xlsx" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "label",
      {
        onDragOver: (event) => event.preventDefault(),
        onDrop: handleDrop,
        className: "mt-8 flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-[2rem] border border-dashed border-brand-300 bg-gradient-to-br from-brand-50 to-white px-6 py-10 text-center transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-soft",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border border-white/80 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-brand-700", children: "Drag & Drop" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-6 text-2xl font-semibold tracking-[-0.03em] text-ink", children: "Arrastra tu libro histórico aquí" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-2xl text-sm leading-6 text-slate-500", children: "También puedes hacer clic para seleccionarlo. La herramienta validará las columnas clave antes de habilitar la transformación." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "file",
              accept: ".xls,.xlsx",
              className: "sr-only",
              onChange: (event) => {
                var _a2;
                return onFileSelected((_a2 = event.target.files) == null ? void 0 : _a2[0]);
              }
            }
          )
        ]
      }
    ),
    (validation == null ? void 0 : validation.message) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `mt-6 rounded-[1.6rem] border px-5 py-4 text-sm ${validation.isValid ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-rose-200 bg-rose-50 text-rose-700"}`,
        children: validation.message
      }
    ) : null,
    ((_b = validation == null ? void 0 : validation.missingColumns) == null ? void 0 : _b.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 rounded-[1.6rem] border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700", children: [
      "Faltan columnas requeridas: ",
      validation.missingColumns.join(", ")
    ] }) : null,
    sourceFile ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 grid gap-4 md:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DetailBadge, { label: "Archivo", value: sourceFile.fileName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DetailBadge, { label: "Periodo", value: sourceFile.periodLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DetailBadge, { label: "Empresa / Filas", value: `${sourceFile.companyRut || "Sin RUT"} · ${sourceFile.rows.length}` })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 overflow-hidden rounded-[1.6rem] border border-slate-200", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-slate-200 bg-slate-50 px-5 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-ink", children: "Preview de entrada" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-slate-500", children: "Primeras 3 filas y primeras 8 columnas detectadas." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full divide-y divide-slate-200 text-left text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: previewHeaders.map((header) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-semibold text-slate-700", children: header }, header)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-slate-100 bg-white", children: sourceFile.previewRows.map((row, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: previewHeaders.map((header) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: String(row[header] ?? "—") || "—" }, header)) }, `${sourceFile.fileName}-${index}`)) })
        ] }) })
      ] })
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onTransform,
          disabled: !canTransform,
          className: `inline-flex min-w-56 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-slate-300 ${actionTone === "ready" ? "bg-brand-500 shadow-[0_0_0_10px_rgba(27,180,216,0.14)] hover:bg-brand-700" : "bg-ink hover:bg-brand-700"}`,
          children: isTransforming ? "Transformando..." : "Transformar libro histórico"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "flex items-center text-sm text-slate-500", children: "Se generarán 5 hojas: liquidaciones, haberes imponibles, haberes no imponibles, descuentos y líneas de finiquito." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 rounded-[1.4rem] border border-brand-100 bg-brand-50/70 px-5 py-4 text-sm text-brand-900", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-brand-700", children: "Siguiente paso guiado" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-medium", children: nextStepCopy })
    ] })
  ] });
}
function formatAmount(value) {
  return new Intl.NumberFormat("es-CL", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0
  }).format(value);
}
function ValidationSummary({ checks, rows = [] }) {
  const passedCount = checks.filter((check) => check.passed).length;
  const failedRows = checks.flatMap(
    (check) => (check.failedRows ?? []).map((row) => ({
      ruleLabel: check.label,
      ruleText: check.rule,
      ...row
    }))
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-[2rem] border border-white/70 bg-white/95 p-6 shadow-panel backdrop-blur", id: "validaciones", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.26em] text-slate-400", children: "Cuadratura" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 text-2xl font-semibold text-ink", children: [
          checks.length,
          " reglas de consistencia"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-6 text-slate-500", children: "Para cada RUT se compara el valor fuente contra la salida en Liquidaciones usando exactamente las reglas de cuadratura definidas." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.4rem] border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700", children: "Resumen rápido" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 font-semibold text-emerald-900", children: [
          passedCount,
          " de ",
          checks.length,
          " reglas aprobadas"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-emerald-800/80", children: [
          rows.length,
          " RUT revisados"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-3", children: checks.map((check) => {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "article",
        {
          className: `rounded-[1.6rem] border p-5 shadow-soft ${check.passed ? "border-emerald-100 bg-emerald-50/70" : "border-amber-200 bg-amber-50/80"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-500", children: "Regla" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 text-lg font-semibold text-ink", children: check.label })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `inline-flex rounded-full px-3 py-1 text-xs font-semibold ${check.passed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-800"}`,
                  children: check.passed ? "OK" : `${check.failedCount} con diferencia`
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm leading-6 text-slate-600", children: check.rule }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-3 sm:grid-cols-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-white/80 p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400", children: "RUT OK" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-sm font-semibold text-ink", children: [
                  check.passedCount,
                  " / ",
                  check.totalRows
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-white/80 p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400", children: "RUT con diferencia" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm font-semibold text-ink", children: check.failedCount })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-white/80 p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400", children: "Diferencia total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `mt-2 text-sm font-semibold ${check.passed ? "text-emerald-700" : "text-amber-700"}`, children: formatAmount(check.diff) })
              ] })
            ] })
          ]
        },
        `${check.id}-rule`
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full divide-y divide-slate-200 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-slate-50 text-left text-slate-500", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Check" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Regla" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "OK" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Con diferencia" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Diferencia" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Estado" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-slate-100 bg-white", children: checks.map((check) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: check.passed ? "bg-white" : "bg-amber-50/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-ink", children: check.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: check.rule }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: check.passedCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: check.failedCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: `px-4 py-3 font-medium ${check.passed ? "text-emerald-700" : "text-amber-700"}`, children: formatAmount(check.diff) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `inline-flex rounded-full px-3 py-1 text-xs font-semibold ${check.passed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-800"}`,
            children: check.passed ? "✅ OK" : "⚠️ Revisar"
          }
        ) })
      ] }, check.id)) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-slate-200 bg-slate-50 px-5 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-500", children: "Detalle por RUT" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 text-lg font-semibold text-ink", children: "RUT con diferencias detectadas" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full divide-y divide-slate-200 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-white text-left text-slate-500", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Número de Documento" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Ficha" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Regla" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Fuente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Salida" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Diferencia" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-slate-100 bg-white", children: failedRows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-slate-600", colSpan: 6, children: "No se detectaron diferencias por RUT en esta cuadratura." }) }) : failedRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-ink", children: row.documentNumber }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: row.contractCode }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: row.ruleLabel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: formatAmount(row.sourceValue) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: formatAmount(row.outputValue) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-amber-700", children: formatAmount(row.diff) })
        ] }, `${row.documentNumber}-${row.ruleLabel}`)) })
      ] }) })
    ] })
  ] });
}
function ResultMetric({ label, value, tone = "default" }) {
  const toneClass = {
    default: "bg-white text-ink",
    accent: "bg-brand-50 text-brand-700",
    success: "bg-emerald-50 text-emerald-700"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-[1.6rem] border border-white/80 p-5 shadow-soft ${toneClass[tone]}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-400", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-3xl font-semibold tracking-[-0.04em]", children: value })
  ] });
}
function ActionRail({ result }) {
  const displayChecks = result.reconciliationChecks ?? result.checks;
  const passedChecks = displayChecks.filter((check) => check.passed).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-[2rem] border border-white/70 bg-white/95 p-6 shadow-panel backdrop-blur", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.26em] text-slate-400", children: "Resumen visual" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 text-2xl font-semibold text-ink", children: "Qué pasó y qué sigue" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-6 text-slate-500", children: "El foco queda puesto en el resultado principal para que la siguiente decisión sea obvia y visible." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-4 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.6rem] border border-brand-100 bg-brand-50/80 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-brand-700", children: "Acción ejecutada" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xl font-semibold text-brand-900", children: "Transformación completada" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-6 text-brand-900/80", children: "Se construyó el workbook completo con hojas, encabezados y checks." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.6rem] border border-emerald-100 bg-emerald-50/80 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700", children: "Resultado visible" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-xl font-semibold text-emerald-900", children: [
          passedChecks,
          "/",
          displayChecks.length,
          " checks aprobados"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-6 text-emerald-900/80", children: passedChecks === displayChecks.length ? "Todo quedó consistente y listo para descarga." : "Hay diferencias que conviene revisar antes de exportar." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.6rem] border border-slate-200 bg-slate-50/90 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-500", children: "Siguiente foco" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xl font-semibold text-ink", children: "Descargar o revisar checks" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-6 text-slate-600", children: "Usa la descarga si ya estás conforme, o baja al panel de checks para una revisión rápida." })
      ] })
    ] })
  ] });
}
function SheetSummaryTable({ sheets }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-[2rem] border border-white/70 bg-white/95 p-6 shadow-panel backdrop-blur", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.26em] text-slate-400", children: "Resultado" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 text-2xl font-semibold text-ink", children: "Hojas generadas" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full divide-y divide-slate-200 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-slate-50 text-left text-slate-500", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Hoja" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Filas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 font-medium", children: "Estado" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-slate-100 bg-white", children: sheets.map((sheet) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-ink", children: sheet.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: sheet.rows.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600", children: sheet.rows.length === 0 ? "Estructura lista" : "Con datos" })
      ] }, sheet.key)) })
    ] }) }) })
  ] });
}
function TransformResult({ result, onDownload, onRestart }) {
  const displayChecks = result.reconciliationChecks ?? result.checks;
  const allDisplayChecksPassed = displayChecks.every((check) => check.passed);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", id: "resultado", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ActionRail, { result }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "overflow-hidden rounded-[2rem] border border-white/70 bg-white/95 shadow-panel backdrop-blur", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-0 lg:grid-cols-[1fr_1.02fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-ink px-6 py-8 text-white sm:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.26em] text-brand-100", children: "Transformación completa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 text-3xl font-semibold tracking-[-0.04em]", children: "Archivo listo para importar en BUK" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-xl text-sm leading-7 text-slate-200", children: "Se generó el workbook con 5 hojas y se validó la consistencia de los principales totales de liquidación." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResultMetric, { label: "Liquidaciones", value: result.summary.liquidaciones }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResultMetric, { label: "Haberes imponibles", value: result.summary.haberesImponibles, tone: "accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResultMetric, { label: "Haberes no imponibles", value: result.summary.haberesNoImponibles, tone: "accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResultMetric, { label: "Descuentos", value: result.summary.descuentos })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-8 sm:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResultMetric, { label: "Periodo", value: result.summary.period, tone: "accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResultMetric, { label: "Empresa", value: result.summary.companyRut }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResultMetric,
            {
              label: "Checks",
              value: `${displayChecks.filter((check) => check.passed).length}/${displayChecks.length}`,
              tone: allDisplayChecksPassed ? "success" : "accent"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onDownload,
              className: "inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_0_10px_rgba(27,180,216,0.14)] transition hover:bg-brand-700",
              children: "Descargar Liquidaciones_Historicas.xlsx"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onRestart,
              className: "inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700",
              children: "Procesar otro archivo"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 rounded-[1.6rem] border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600", children: [
          "El archivo se genera completamente en el navegador y queda listo con las hojas:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-ink", children: "Liquidaciones, Haberes Imponibles, Haberes No Imponibles, Descuentos y Líneas de Finiquito." })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SheetSummaryTable, { sheets: result.sheets }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ValidationSummary, { checks: displayChecks, rows: result.reconciliationRows ?? [] })
  ] });
}
const COLUMNAS_REQUERIDAS = [
  "Rut del Trabajador",
  "Rut de la Empresa",
  "Año",
  "Mes",
  "Código de Contrato",
  "Sueldo Base",
  "Días Trabajados",
  "Días Licencia",
  "Días Ausencia",
  "HHs. Extra 50%",
  "Remuneración Imponible",
  "Remuneración No Imponible",
  "Descuentos Legales",
  "Otros Descuentos",
  "Sueldo Liquido A Pago",
  "Renta Tributable",
  "Impuestos",
  "AFP",
  "Salud 7% (Fonasa)",
  "Seguro Cesantia Trabajador",
  "Remuneración Total"
];
const LIQUIDACIONES_HEADERS = [
  "Número de Documento",
  "Código de Ficha",
  "RUT Empresa",
  "Sueldo Base",
  "Días Laborales",
  "Días Trabajados",
  "Días Licencias",
  "Días Permisos",
  "Días Ausencias",
  "Días Suspendidos",
  "Número Horas No Trabajadas",
  "Sobretiempo horas extras",
  "Costo Empresa",
  "Total Haberes Imponibles",
  "Total Haberes No Imponibles No Tributables",
  "Total Haberes No Imponibles Tributables",
  "Total Descuentos Legales",
  "Total Otros Descuentos",
  "Sueldo Líquido",
  "Base Tributable",
  "Rebaja Zona Extrema",
  "Impuesto",
  "Pago Previsión",
  "Pago Salud Obligatoria",
  "Pago Salud Voluntaria",
  "Pago Previsión Voluntaria",
  "Seguro Cesantía (Trabajador)",
  "Trabajo Pesado (Trabajador)",
  "Seguro Cesantia (Empleador)",
  "Mutual Empleador",
  "Pago SIS (Empleador)",
  "Trabajo Pesado (Empleador)",
  "AFP prevision empleador",
  "Cotización Expectativa de Vida",
  "Previsión (Ley protección empleo)",
  "Salud Obligatoria (Ley protección empleo)",
  "Salud Voluntaria (Ley protección empleo)",
  "Seguro Cesantía Trabajador (Ley protección empleo)",
  "Seguro Cesantía Empleador (Ley protección empleo)",
  "Ley Sanna (Ley protección empleo)",
  "Trabajo Pesado Trabajador (Ley protección empleo)",
  "Trabajo Pesado Empleador (Ley protección empleo)",
  "SIS (Ley protección empleo)",
  "Otros Aportes Patronales",
  "Saldo Sobregiro"
];
const DETALLE_HEADERS = [
  "Número de Documento",
  "Código de Ficha",
  "Rut empresa",
  "Nombre",
  "Monto",
  "Codigo item"
];
const HABERES_IMPONIBLES_MAP = [
  ["Sueldo Base", "Sueldo Base", "sueldo_base"],
  ["Gratificación Mensual", "Gratificación Mensual Mpa", "gratificacion_mensual_mpa"],
  ["Horas Extra 50%", "Horas Extra 50%", "hhee50"],
  ["Aguinaldo navidad", "Aguinaldo Navidad", "aguinaldo_navidad"],
  ["Bono Reemplazo", "Bono Reemplazo", "bono_reemplazo"],
  ["Bono Noche", "Bono Noche", "bono_noche"],
  ["Bono Mpa Pae/Pap", "Bono Mpa Pae/Pap", "bono_mpa_paepap"],
  ["Anticipo de Gratificación", "Anticipo De Gratificación", "anticipo_de_gratificacion"],
  ["Junji-Integra-BONO", "Bono Junji-Integra", "bono_junji_integra"],
  ["Asig Sala Cuna", "Asignación Sala Cuna", "aignacion_sala_cuna"],
  ["Bono Matrimonio", "Bono Matrimonio", "bono_matrimonio"],
  ["Bono Indice Raciones", "Bono Índice Raciones", "bono_indice_raciones"],
  ["Bono Defuncion", "Bono Defunción", "bono_defuncion"],
  ["Bono Natalidad", "Bono Natalidad", "bono_natalidad"],
  ["Bono Mes", "Bono Mes", "bono_mes"],
  ["Bono Especial", "Bono Especial", "bono_especial"],
  ["Bono Variable", "Bono Variable", "bono_variable"],
  ["Bono Variable Asegurado", "Bono Variable Asegurado", "bono_variable_asegurado"]
];
const HABERES_NO_IMPONIBLES_MAP = [
  ["Colación", "Colación", "colacion"],
  ["Movilización", "Movilización", "movilizacion"],
  ["Desgaste Materiales", "Desgaste Materiales", "desgaste_materiales"],
  ["Asignación familiar y Maternal", "Asignación Familiar y Maternal", "asfam"],
  ["Asignación Familiar Retroactiva", "Asignación Familiar Retroactiva", "asignacion_familiar_retroactiva"],
  ["Viáticos", "Viáticos", "buk_viaticos"],
  ["Asignación Especial", "Asignación Especial", "asignacion_especial"],
  ["Viáticos Relatorias", "Viáticos Relatorías", "viaticos_relatorias"],
  ["Asignación Extraordinaria", "Asignación Extraordinaria", "asignacion_extraordinaria"]
];
const DESCUENTOS_MAP = [
  ["Prestamo Fonasa", "Préstamo Fonasa", "dcto_prestamo_fonasa"],
  ["Descuento Sobregiro Mes Anterior", "Descuento Sobregiro Mes Anterior", "dcto_sobregiro_mes_anterior"],
  ["Vale De Gas", "Vale De Gas", "dcto_vale_de_gas"],
  ["Dcto Compra Celular", "Descuento Compra Celular", "dcto_compra_celular"],
  ["Retencion Judicial 1", "Retención Judicial", "dcto_retencion_judicial"],
  ["Retencion Judicial 2", "Retención Judicial 2", "dcto_retencion_judicial_2"],
  ["Descuento Falp", "Descuento FALP", "descuento_falp"],
  ["Descuento Chilena Consolidada", "Descuento Chilena Consolidada", "descuento_chilena_consolidada"],
  ["Descuento Dental", "Descuento Dental", "descuento_dental"],
  ["Optica Roccelli", "Óptica Roccelli", "dcto_optica_roccelli"],
  ["Colecta Solidaria", "Colecta Solidaria", "colecta_solidaria"],
  ["Prestamo Coopeuch", "Préstamo Coopeuch", "dcto_prestamo_coopeuch"],
  ["Seguro Complementario", "Seguro Complementario", "dcto_seguro_complementario"],
  ["Descuento Adicional Sindicato", "Descuento Adicional Sindicato", "descuento_adicional_sindicato"],
  ["Descuento Cuenta Dos AFP", "Cuenta 2 Pesos", "buk_cuenta2_pesos"],
  ["Descuento Anticipo", "Descuento Anticipo", "dcto_anticipo"],
  ["Cuota Sindical", "Cuota Sindical", "cuota_sindical"],
  ["Descuento Crédito Personal CCAF", "Crédito Personal CCAF", "credito_los_heroes"],
  ["Descuento por Leasing o Ahorro CCAF", "Leasing o Ahorro CCAF", "dcto_leasing_ahorro_ccaf"],
  ["Retención Préstamo Solidario SII", "Retención Préstamo Solidario SII", "retencion_prestamo_solidario_sii"],
  ["Descuento préstamo N°1", "Préstamo N°1", "descuento_prestamo_n1"],
  ["Descuento préstamo N°2", "Préstamo N°2", "descuento_prestamo_n2"],
  ["Óptica Double Visión SPA", "Óptica Double Visión", "dcto_optica_double_vision_spa"],
  ["Dcto Ahorro Voluntario MPA", "Ahorro Voluntario MPA", "dcto_ahorro_voluntario_mpa"],
  ["Dcto AhorroCoop", "Ahorro Coop", "dcto_ahorrocoop"],
  ["Descuento Crédito Personal CCAF Los Héroes", "Crédito CCAF Los Héroes", "credito_los_heroes"],
  ["Cuota Sindical 2", "Cuota Sindical 2", "cuota_sindical_2"]
];
const AJUSTE_CONCEPTOS = {
  haberesNoImponibles: ["Otro Haber No Imponible", "otro_haber_no_imponible"],
  descuentos: ["Otro Descuento", "otro_descuento"],
  haberesCuadratura: ["Otro Haber No Imponible", "otro_haber_no_imponible"]
};
const RECONCILIATION_CHECK_CONFIG = [
  {
    id: "total-haberes",
    label: "Total Haberes",
    rule: "TOTAL HABERES = Remuneración Total",
    sourceColumn: "Remuneración Total",
    outputColumns: ["Total Haberes Imponibles", "Total Haberes No Imponibles No Tributables", "Total Haberes No Imponibles Tributables"]
  },
  {
    id: "liquido-a-recibir",
    label: "Líquido a Recibir",
    rule: "LÍQUIDO A RECIBIR = Sueldo Liquido A Pago",
    sourceColumn: "Sueldo Liquido A Pago",
    outputColumn: "Sueldo Líquido"
  },
  {
    id: "haberes-imponibles",
    label: "Haberes Imponibles",
    rule: "HABERES IMPONIBLES = suma de haberes imponibles",
    outputColumn: "Total Haberes Imponibles"
  },
  {
    id: "haberes-no-imponibles",
    label: "Haberes No Imponibles",
    rule: "HABERES NO IMPONIBLES = Remuneración No Imponible",
    sourceColumn: "Remuneración No Imponible",
    outputColumn: "Total Haberes No Imponibles No Tributables"
  },
  {
    id: "descuentos-legales",
    label: "Descuentos Legales",
    rule: "DESCUENTOS LEGALES = Descuentos Legales",
    sourceColumn: "Descuentos Legales",
    outputColumn: "Total Descuentos Legales"
  },
  {
    id: "impuesto",
    label: "Impuesto",
    rule: "IMPUESTO = Impuestos",
    sourceColumn: "Impuestos",
    outputColumn: "Impuesto"
  }
];
const SHEET_NAMES = {
  liquidaciones: "Liquidaciones",
  haberesImponibles: "Haberes Imponibles",
  haberesNoImponibles: "Haberes No Imponibles",
  descuentos: "Descuentos",
  lineasFiniquito: "Líneas de Finiquito"
};
const MAESTRO_FICHA_LOOKUP = {
  "10000467-4": "F1",
  "10002491-8": "F1",
  "10005328-4": "F1",
  "10005518-K": "F1",
  "10006750-1": "F1",
  "10006828-1": "F2",
  "10006851-6": "F1",
  "10007027-8": "F1",
  "10007684-5": "F1",
  "10007857-0": "F1",
  "10007994-1": "F1",
  "10009225-5": "F1",
  "10009464-9": "F1",
  "10009526-2": "F1",
  "10010045-2": "F1",
  "10010508-K": "F1",
  "10010903-4": "F1",
  "10010940-9": "F1",
  "10011258-2": "F1",
  "10014225-2": "F1",
  "10014411-5": "F1",
  "10015725-K": "F1",
  "10015855-8": "F2",
  "10016469-8": "F1",
  "10017238-0": "F1",
  "10017574-6": "F2",
  "10017947-4": "F1",
  "10018436-2": "F1",
  "10018779-5": "F1",
  "10018793-0": "F1",
  "10020343-K": "F2",
  "10021496-2": "F1",
  "10022396-1": "F1",
  "10022450-K": "F1",
  "10022832-7": "F1",
  "10025071-3": "F1",
  "10025223-6": "F1",
  "10026692-K": "F2",
  "10026704-7": "F1",
  "10026908-2": "F1",
  "10028136-8": "F1",
  "10028853-2": "F1",
  "10028893-1": "F1",
  "10028970-9": "F1",
  "10029837-6": "F1",
  "10035484-5": "F1",
  "10035969-3": "F1",
  "10036685-1": "F1",
  "10036993-1": "F1",
  "10039625-4": "F1",
  "10040305-6": "F1",
  "10040811-2": "F1",
  "10042786-9": "F1",
  "10043671-K": "F1",
  "10044802-5": "F1",
  "10045828-4": "F1",
  "10045931-0": "F1",
  "10046499-3": "F1",
  "10047999-0": "F1",
  "10048510-9": "F2",
  "10048597-4": "F1",
  "10051308-0": "F1",
  "10051347-1": "F2",
  "10053202-6": "F1",
  "10053430-4": "F1",
  "10055714-2": "F1",
  "10056458-0": "F1",
  "10056587-0": "F2",
  "10056681-8": "F1",
  "10059428-5": "F1",
  "10061381-6": "F1",
  "10063818-5": "F1",
  "10064749-4": "F1",
  "10068255-9": "F1",
  "10068482-9": "F1",
  "10070968-6": "F1",
  "10071752-2": "F1",
  "10073905-4": "F1",
  "10074537-2": "F1",
  "10074758-8": "F1",
  "10075194-1": "F1",
  "10075809-1": "F1",
  "10080212-0": "F1",
  "10080474-3": "F1",
  "10082193-1": "F1",
  "10082315-2": "F1",
  "10083587-8": "F1",
  "10085292-6": "F1",
  "10085354-K": "F1",
  "10089041-0": "F1",
  "10090887-5": "F1",
  "10093121-4": "F1",
  "10093446-9": "F1",
  "10094158-9": "F1",
  "10094877-K": "F1",
  "10095855-4": "F2",
  "10102683-3": "F1",
  "10103424-0": "F2",
  "10103916-1": "F1",
  "10104683-4": "F1",
  "10105463-2": "F1",
  "10105562-0": "F1",
  "10105677-5": "F1",
  "10106487-5": "F1",
  "10109139-2": "F1",
  "10110546-6": "F1",
  "10112287-5": "F1",
  "10112985-3": "F1",
  "10113404-0": "F1",
  "10114053-9": "F1",
  "10114618-9": "F1",
  "10116018-1": "F1",
  "10116287-7": "F1",
  "10116909-K": "F1",
  "10116916-2": "F1",
  "10118407-2": "F1",
  "10119413-2": "F1",
  "10120075-2": "F1",
  "10121994-1": "F1",
  "10123038-4": "F1",
  "10124788-0": "F1",
  "10125075-K": "F1",
  "10129189-8": "F1",
  "10130906-1": "F1",
  "10133012-5": "F1",
  "10133452-K": "F1",
  "10133565-8": "F1",
  "10134861-K": "F1",
  "10134988-8": "F1",
  "10137249-9": "F1",
  "10137913-2": "F1",
  "10138331-8": "F1",
  "10139127-2": "F1",
  "10141238-5": "F1",
  "10141787-5": "F1",
  "10142137-6": "F1",
  "10143147-9": "F1",
  "10143174-6": "F1",
  "10144872-K": "F1",
  "10145006-6": "F1",
  "10145050-3": "F1",
  "10145612-9": "F1",
  "10146172-6": "F1",
  "10146449-0": "F1",
  "10146540-3": "F1",
  "10152970-3": "F1",
  "10153681-5": "F1",
  "10155581-K": "F1",
  "10158222-1": "F1",
  "10160551-5": "F1",
  "10160964-2": "F1",
  "10161951-6": "F1",
  "10162535-4": "F1",
  "10162993-7": "F1",
  "10163374-8": "F2",
  "10164489-8": "F1",
  "10166102-4": "F1",
  "10167649-8": "F1",
  "10168877-1": "F1",
  "10169541-7": "F1",
  "10169636-7": "F1",
  "10174741-7": "F1",
  "10176389-7": "F1",
  "10176498-2": "F1",
  "10177885-1": "F1",
  "10178647-1": "F1",
  "10179162-9": "F1",
  "10180612-K": "F1",
  "10182832-8": "F1",
  "10183831-5": "F1",
  "10184998-8": "F1",
  "10185286-5": "F1",
  "10188140-7": "F2",
  "10188346-9": "F1",
  "10190387-7": "F1",
  "10190566-7": "F1",
  "10190892-5": "F1",
  "10191270-1": "F1",
  "10192439-4": "F1",
  "10192451-3": "F1",
  "10193963-4": "F1",
  "10194853-6": "F1",
  "10196336-5": "F1",
  "10200337-3": "F1",
  "10202742-6": "F1",
  "10204522-K": "F2",
  "10205299-4": "F1",
  "10207989-2": "F1",
  "10209397-6": "F1",
  "10209496-4": "F1",
  "10212770-6": "F1",
  "10213637-3": "F1",
  "10214073-7": "F1",
  "10215696-K": "F1",
  "10216399-0": "F1",
  "10218654-0": "F1",
  "10218937-K": "F1",
  "10220064-0": "F1",
  "10223807-9": "F1",
  "10226513-0": "F1",
  "10226624-2": "F1",
  "10227275-7": "F1",
  "10230279-6": "F1",
  "10233010-2": "F2",
  "10237988-8": "F1",
  "10238457-1": "F1",
  "10240197-2": "F1",
  "10240407-6": "F1",
  "10240674-5": "F1",
  "10240717-2": "F1",
  "10241680-5": "F2",
  "10242723-8": "F1",
  "10243935-K": "F1",
  "10245299-2": "F1",
  "10245898-2": "F1",
  "10245957-1": "F1",
  "10246106-1": "F1",
  "10246461-3": "F1",
  "10248032-5": "F1",
  "10249820-8": "F1",
  "10249920-4": "F1",
  "10251558-7": "F1",
  "10251670-2": "F1",
  "10252691-0": "F1",
  "10252854-9": "F1",
  "10254465-K": "F1",
  "10255880-4": "F1",
  "10258044-3": "F1",
  "10260663-9": "F1",
  "10261057-1": "F1",
  "10262040-2": "F1",
  "10262237-5": "F1",
  "10262672-9": "F1",
  "10264287-2": "F1",
  "10264379-8": "F1",
  "10264881-1": "F1",
  "10267215-1": "F1",
  "10269542-9": "F1",
  "10269618-2": "F1",
  "10269658-1": "F1",
  "10269880-0": "F1",
  "10270366-9": "F1",
  "10278548-7": "F1",
  "10279233-5": "F1",
  "10279586-5": "F1",
  "10280176-8": "F1",
  "10280861-4": "F1",
  "10285978-2": "F1",
  "10286052-7": "F1",
  "10287419-6": "F1",
  "10289294-1": "F1",
  "10290248-3": "F1",
  "10290951-8": "F1",
  "10292373-1": "F1",
  "10293711-2": "F1",
  "10296150-1": "F1",
  "10296769-0": "F1",
  "10297503-0": "F1",
  "10299617-8": "F1",
  "10300434-9": "F1",
  "10303691-7": "F1",
  "10304301-8": "F2",
  "10304529-0": "F1",
  "10306582-8": "F1",
  "10308750-3": "F1",
  "10314005-6": "F1",
  "10316102-9": "F2",
  "10316724-8": "F2",
  "10318632-3": "F1",
  "10320010-5": "F1",
  "10321910-8": "F1",
  "10323061-6": "F1",
  "10323465-4": "F1",
  "10324224-K": "F1",
  "10324261-4": "F1",
  "10326374-3": "F1",
  "10326434-0": "F1",
  "10326462-6": "F1",
  "10326594-0": "F1",
  "10329462-2": "F1",
  "10329731-1": "F1",
  "10331281-7": "F1",
  "10333022-K": "F1",
  "10333547-7": "F1",
  "10333718-6": "F1",
  "10334791-2": "F1",
  "10335065-4": "F1",
  "10335281-9": "F1",
  "10337083-3": "F1",
  "10337110-4": "F1",
  "10337235-6": "F2",
  "10337327-1": "F1",
  "10341567-5": "F1",
  "10341705-8": "F1",
  "10341746-5": "F1",
  "10342932-3": "F1",
  "10353472-0": "F1",
  "10353580-8": "F1",
  "10355422-5": "F1",
  "10355918-9": "F1",
  "10356062-4": "F1",
  "10358048-K": "F1",
  "10358169-9": "F1",
  "10360381-1": "F1",
  "10364652-9": "F1",
  "10365191-3": "F1",
  "10369031-5": "F1",
  "10370245-3": "F1",
  "10371769-8": "F1",
  "10371774-4": "F1",
  "10372242-K": "F2",
  "10372335-3": "F1",
  "10372469-4": "F1",
  "10375349-K": "F1",
  "10375376-7": "F1",
  "10378282-1": "F1",
  "10378530-8": "F1",
  "10378899-4": "F1",
  "10382435-4": "F1",
  "10383362-0": "F1",
  "10383943-2": "F1",
  "10385251-K": "F1",
  "10385486-5": "F1",
  "10385766-K": "F1",
  "10385970-0": "F1",
  "10386505-0": "F1",
  "10389638-K": "F1",
  "10389946-K": "F1",
  "10389962-1": "F1",
  "10390753-5": "F1",
  "10392911-3": "F1",
  "10393744-2": "F1",
  "10396390-7": "F1",
  "10396836-4": "F1",
  "10400137-8": "F1",
  "10402311-8": "F1",
  "10402414-9": "F1",
  "10403480-2": "F1",
  "10403736-4": "F1",
  "10403791-7": "F1",
  "10408268-8": "F1",
  "10408371-4": "F1",
  "10409089-3": "F1",
  "10411302-8": "F1",
  "10412349-K": "F1",
  "10412507-7": "F1",
  "10414522-1": "F1",
  "10416970-8": "F2",
  "10417049-8": "F1",
  "10417094-3": "F1",
  "10419275-0": "F1",
  "10423186-1": "F1",
  "10423516-6": "F1",
  "10425745-3": "F1",
  "10426465-4": "F1",
  "10429055-8": "F1",
  "10431704-9": "F1",
  "10434979-K": "F1",
  "10435433-5": "F1",
  "10435613-3": "F1",
  "10436595-7": "F1",
  "10438481-1": "F1",
  "10438945-7": "F1",
  "10440122-8": "F1",
  "10440730-7": "F2",
  "10442579-8": "F1",
  "10447368-7": "F1",
  "10447653-8": "F1",
  "10450215-6": "F1",
  "10450359-4": "F1",
  "10450538-4": "F1",
  "10453480-5": "F1",
  "10453501-1": "F2",
  "10455684-1": "F1",
  "10456165-9": "F1",
  "10457757-1": "F2",
  "10458673-2": "F1",
  "10458766-6": "F1",
  "10461359-4": "F1",
  "10462804-4": "F1",
  "10464723-5": "F1",
  "10464945-9": "F1",
  "10464994-7": "F1",
  "10465800-8": "F1",
  "10465899-7": "F1",
  "10466514-4": "F1",
  "10467206-K": "F1",
  "10468209-K": "F1",
  "10469237-0": "F1",
  "10470930-3": "F1",
  "10472124-9": "F1",
  "10473622-K": "F1",
  "10475438-4": "F1",
  "10475803-7": "F1",
  "10476022-8": "F1",
  "10476954-3": "F1",
  "10477169-6": "F1",
  "10477267-6": "F2",
  "10479323-1": "F2",
  "10479371-1": "F1",
  "10479624-9": "F1",
  "10481282-1": "F1",
  "10482488-9": "F1",
  "10486089-3": "F1",
  "10486272-1": "F1",
  "10487980-2": "F1",
  "10489701-0": "F1",
  "10491384-9": "F1",
  "10491666-K": "F1",
  "10492307-0": "F1",
  "10492711-4": "F1",
  "10493512-5": "F1",
  "10493692-K": "F1",
  "10498240-9": "F1",
  "10499176-9": "F1",
  "10502629-3": "F1",
  "10502793-1": "F1",
  "10503060-6": "F1",
  "10503972-7": "F1",
  "10504119-5": "F1",
  "10504167-5": "F1",
  "10504963-3": "F1",
  "10505812-8": "F1",
  "10505937-K": "F1",
  "10508464-1": "F1",
  "10508818-3": "F1",
  "10510054-K": "F1",
  "10511283-1": "F1",
  "10511751-5": "F1",
  "10512634-4": "F1",
  "10513037-6": "F1",
  "10513589-0": "F1",
  "10518839-0": "F1",
  "10519062-K": "F1",
  "10519998-8": "F1",
  "10521179-1": "F1",
  "10521308-5": "F1",
  "10522014-6": "F1",
  "10523470-8": "F1",
  "10523660-3": "F1",
  "10527160-3": "F1",
  "10527417-3": "F1",
  "10527538-2": "F1",
  "10529803-K": "F1",
  "10533560-1": "F1",
  "10534162-8": "F1",
  "10534298-5": "F2",
  "10538282-0": "F1",
  "10538642-7": "F1",
  "10538647-8": "F1",
  "10539319-9": "F1",
  "10540041-1": "F1",
  "10540220-1": "F1",
  "10543649-1": "F1",
  "10544152-5": "F1",
  "10544425-7": "F1",
  "10545977-7": "F1",
  "10548429-1": "F1",
  "10548581-6": "F1",
  "10550652-K": "F1",
  "10550660-0": "F1",
  "10551543-K": "F2",
  "10552069-7": "F1",
  "10553585-6": "F1",
  "10554274-7": "F1",
  "10554730-7": "F1",
  "10555576-8": "F1",
  "10556137-7": "F1",
  "10556172-5": "F1",
  "10556472-4": "F1",
  "10556810-K": "F1",
  "10557076-7": "F1",
  "10557182-8": "F1",
  "10558494-6": "F1",
  "10560547-1": "F1",
  "10561240-0": "F1",
  "10563803-5": "F1",
  "10564353-5": "F1",
  "10564937-1": "F2",
  "10566098-7": "F1",
  "10566851-1": "F1",
  "10567017-6": "F1",
  "10567861-4": "F1",
  "10571285-5": "F1",
  "10571642-7": "F1",
  "10574480-3": "F1",
  "10577793-0": "F1",
  "10580351-6": "F1",
  "10581083-0": "F1",
  "10581881-5": "F1",
  "10583061-0": "F1",
  "10585727-6": "F1",
  "10586761-1": "F1",
  "10588149-5": "F2",
  "10590295-6": "F1",
  "10590643-9": "F1",
  "10591331-1": "F1",
  "10591497-0": "F1",
  "10592519-0": "F2",
  "10592971-4": "F1",
  "10593910-8": "F1",
  "10594472-1": "F1",
  "10595954-0": "F1",
  "10598027-2": "F1",
  "10598300-K": "F1",
  "10599017-0": "F1",
  "10601089-7": "F1",
  "10601919-3": "F1",
  "10603890-2": "F1",
  "10606556-K": "F1",
  "10606900-K": "F1",
  "10609039-4": "F1",
  "10610050-0": "F1",
  "10610708-4": "F1",
  "10610755-6": "F1",
  "10611567-2": "F1",
  "10611751-9": "F1",
  "10611789-6": "F1",
  "10612178-8": "F1",
  "10612406-K": "F2",
  "10612694-1": "F1",
  "10614267-K": "F1",
  "10614889-9": "F1",
  "10615257-8": "F1",
  "10616104-6": "F1",
  "10617281-1": "F1",
  "10619155-7": "F1",
  "10619370-3": "F1",
  "10619775-K": "F1",
  "10621429-8": "F1",
  "10621605-3": "F1",
  "10622792-6": "F1",
  "10623496-5": "F1",
  "10625240-8": "F1",
  "10626142-3": "F1",
  "10626491-0": "F1",
  "10631755-0": "F1",
  "10632761-0": "F1",
  "10633116-2": "F1",
  "10633526-5": "F1",
  "10634650-K": "F1",
  "10635921-0": "F1",
  "10637163-6": "F1",
  "10637713-8": "F1",
  "10640490-9": "F1",
  "10642146-3": "F1",
  "10644907-4": "F1",
  "10648089-3": "F1",
  "10651143-8": "F1",
  "10651189-6": "F1",
  "10655146-4": "F1",
  "10655323-8": "F1",
  "10655498-6": "F1",
  "10655833-7": "F1",
  "10656249-0": "F1",
  "10656402-7": "F1",
  "10657269-0": "F1",
  "10659202-0": "F1",
  "10660395-2": "F1",
  "10661234-K": "F1",
  "10662728-2": "F1",
  "10663830-6": "F1",
  "10664335-0": "F1",
  "10664525-6": "F1",
  "10664581-7": "F1",
  "10664985-5": "F1",
  "10666234-7": "F1",
  "10666791-8": "F1",
  "10667419-1": "F1",
  "10667935-5": "F1",
  "10670183-0": "F1",
  "10673155-1": "F1",
  "10674599-4": "F1",
  "10674868-3": "F1",
  "10675518-3": "F2",
  "10676556-1": "F1",
  "10676742-4": "F1",
  "10678468-K": "F1",
  "10678499-K": "F1",
  "10679752-8": "F1",
  "10680367-6": "F1",
  "10680773-6": "F1",
  "10680792-2": "F1",
  "10682714-1": "F1",
  "10682933-0": "F1",
  "10683079-7": "F1",
  "10683589-6": "F1",
  "10684932-3": "F1",
  "10686267-2": "F1",
  "10688090-5": "F1",
  "10690318-2": "F1",
  "10690529-0": "F1",
  "10694221-8": "F1",
  "10694839-9": "F1",
  "10694970-0": "F1",
  "10696510-2": "F1",
  "10697004-1": "F2",
  "10698723-8": "F1",
  "10699350-5": "F1",
  "10699722-5": "F1",
  "10700001-1": "F1",
  "10700505-6": "F1",
  "10701780-1": "F1",
  "10703913-9": "F1",
  "10703938-4": "F1",
  "10704721-2": "F1",
  "10704934-7": "F1",
  "10707064-8": "F1",
  "10707990-4": "F1",
  "10708953-5": "F1",
  "10711127-1": "F1",
  "10711216-2": "F1",
  "10711297-9": "F2",
  "10711486-6": "F1",
  "10711495-5": "F1",
  "10711836-5": "F1",
  "10712172-2": "F1",
  "10713058-6": "F1",
  "10713294-5": "F1",
  "10713424-7": "F1",
  "10713447-6": "F1",
  "10713912-5": "F1",
  "10715096-K": "F1",
  "10715683-6": "F1",
  "10715786-7": "F1",
  "10716229-1": "F1",
  "10716236-4": "F1",
  "10716376-K": "F1",
  "10716806-0": "F1",
  "10717784-1": "F1",
  "10718305-1": "F2",
  "10718747-2": "F1",
  "10718879-7": "F1",
  "10719504-1": "F1",
  "10720752-K": "F1",
  "10722353-3": "F1",
  "10723109-9": "F1",
  "10723860-3": "F1",
  "10724156-6": "F1",
  "10724263-5": "F1",
  "10725482-K": "F1",
  "10726743-3": "F1",
  "10726745-K": "F1",
  "10727849-4": "F1",
  "10729490-2": "F2",
  "10731309-5": "F1",
  "10733603-6": "F1",
  "10734265-6": "F1",
  "10735201-5": "F1",
  "10736065-4": "F1",
  "10736193-6": "F1",
  "10736410-2": "F1",
  "10737241-5": "F1",
  "10740249-7": "F1",
  "10740280-2": "F2",
  "10741430-4": "F1",
  "10748848-0": "F1",
  "10749039-6": "F1",
  "10749486-3": "F1",
  "10749744-7": "F1",
  "10750231-9": "F1",
  "10750498-2": "F1",
  "10752654-4": "F2",
  "10753055-K": "F1",
  "10754016-4": "F1",
  "10754491-7": "F1",
  "10754761-4": "F1",
  "10756002-5": "F1",
  "10756564-7": "F1",
  "10758105-7": "F1",
  "10758208-8": "F1",
  "10759362-4": "F1",
  "10759554-6": "F1",
  "10762657-3": "F1",
  "10763966-7": "F1",
  "10765676-6": "F1",
  "10766176-K": "F1",
  "10766367-3": "F1",
  "10766988-4": "F1",
  "10767168-4": "F2",
  "10767825-5": "F1",
  "10768007-1": "F1",
  "10769700-4": "F1",
  "10771472-3": "F2",
  "10772776-0": "F1",
  "10773811-8": "F1",
  "10774343-K": "F1",
  "10777249-9": "F1",
  "10778452-7": "F1",
  "10780171-5": "F1",
  "10780737-3": "F1",
  "10783090-1": "F1",
  "10783837-6": "F1",
  "10785020-1": "F1",
  "10785207-7": "F1",
  "10785367-7": "F1",
  "10786890-9": "F2",
  "10787328-7": "F2",
  "10787544-1": "F1",
  "10787897-1": "F1",
  "10788645-1": "F1",
  "10789861-1": "F1",
  "10791233-9": "F1",
  "10791629-6": "F1",
  "10791646-6": "F1",
  "10793051-5": "F1",
  "10793960-1": "F1",
  "10795045-1": "F1",
  "10800258-1": "F2",
  "10801110-6": "F1",
  "10801111-4": "F1",
  "10802222-1": "F1",
  "10803598-6": "F1",
  "10804670-8": "F1",
  "10804997-9": "F1",
  "10805190-6": "F1",
  "10805300-3": "F1",
  "10806815-9": "F1",
  "10807185-0": "F1",
  "10808674-2": "F1",
  "10809674-8": "F1",
  "10810127-K": "F1",
  "10811706-0": "F1",
  "10812346-K": "F1",
  "10812400-8": "F2",
  "10812498-9": "F1",
  "10812748-1": "F1",
  "10813485-2": "F1",
  "10814426-2": "F2",
  "10815544-2": "F1",
  "10815597-3": "F1",
  "10817980-5": "F1",
  "10818623-2": "F1",
  "10820056-1": "F1",
  "10821221-7": "F1",
  "10822175-5": "F2",
  "10822754-0": "F1",
  "10822759-1": "F1",
  "10825223-5": "F1",
  "10827036-5": "F1",
  "10827691-6": "F1",
  "10828182-0": "F1",
  "10829537-6": "F1",
  "10830178-3": "F1",
  "10830938-5": "F1",
  "10832009-5": "F2",
  "10832103-2": "F1",
  "10835851-3": "F1",
  "10838082-9": "F1",
  "10838379-8": "F1",
  "10838633-9": "F1",
  "10838748-3": "F1",
  "10840248-2": "F1",
  "10841156-2": "F1",
  "10844941-1": "F2",
  "10845171-8": "F2",
  "10845282-K": "F1",
  "10845579-9": "F1",
  "10846272-8": "F1",
  "10847102-6": "F1",
  "10848539-6": "F1",
  "10852631-9": "F1",
  "10860010-1": "F1",
  "10861213-4": "F1",
  "10861815-9": "F1",
  "10863738-2": "F1",
  "10865993-9": "F1",
  "10867944-1": "F1",
  "10870436-5": "F1",
  "10871250-3": "F1",
  "10875797-3": "F1",
  "10876473-2": "F1",
  "10877039-2": "F1",
  "10877244-1": "F1",
  "10877570-K": "F1",
  "10877572-6": "F1",
  "10878461-K": "F1",
  "10879081-4": "F1",
  "10880093-3": "F1",
  "10881720-8": "F1",
  "10883947-3": "F2",
  "10884562-7": "F1",
  "10886561-K": "F1",
  "10888407-K": "F1",
  "10889053-3": "F2",
  "10891648-6": "F1",
  "10891715-6": "F1",
  "10891953-1": "F1",
  "10893809-9": "F1",
  "10894374-2": "F1",
  "10896263-1": "F1",
  "10897384-6": "F1",
  "10898888-6": "F1",
  "10899571-8": "F1",
  "10901530-K": "F1",
  "10901797-3": "F1",
  "10903084-8": "F1",
  "10903085-6": "F1",
  "10903260-3": "F1",
  "10903507-6": "F1",
  "10903818-0": "F1",
  "10906160-3": "F1",
  "10907536-1": "F1",
  "10907664-3": "F1",
  "10907697-K": "F1",
  "10907803-4": "F1",
  "10907971-5": "F1",
  "10908722-K": "F1",
  "10909414-5": "F1",
  "10910511-2": "F1",
  "10910647-K": "F1",
  "10912362-5": "F1",
  "10913441-4": "F1",
  "10913750-2": "F1",
  "10914720-6": "F1",
  "10915773-2": "F1",
  "10916388-0": "F1",
  "10917922-1": "F2",
  "10920929-5": "F1",
  "10922142-2": "F2",
  "10922284-4": "F1",
  "10924615-8": "F1",
  "10926176-9": "F1",
  "10926577-2": "F1",
  "10927266-3": "F1",
  "10927272-8": "F1",
  "10927733-9": "F1",
  "10927785-1": "F1",
  "10928651-6": "F1",
  "10929650-3": "F1",
  "10931246-0": "F1",
  "10931963-5": "F1",
  "10932400-0": "F1",
  "10932774-3": "F1",
  "10932970-3": "F1",
  "10933261-5": "F1",
  "10933460-K": "F1",
  "10935863-0": "F1",
  "10938692-8": "F1",
  "10939857-8": "F1",
  "10940555-8": "F1",
  "10940884-0": "F1",
  "10941197-3": "F1",
  "10941535-9": "F1",
  "10941703-3": "F1",
  "10942096-4": "F1",
  "10942285-1": "F1",
  "10942549-4": "F1",
  "10943599-6": "F1",
  "10944034-5": "F1",
  "10945380-3": "F1",
  "10945854-6": "F1",
  "10946188-1": "F1",
  "10946312-4": "F1",
  "10946324-8": "F1",
  "10946454-6": "F1",
  "10948093-2": "F2",
  "10949156-K": "F1",
  "10949335-K": "F1",
  "10952205-8": "F1",
  "10954683-6": "F1",
  "10954825-1": "F1",
  "10955647-5": "F2",
  "10957239-K": "F1",
  "10961702-4": "F1",
  "10962590-6": "F2",
  "10964047-6": "F1",
  "10964248-7": "F1",
  "10966822-2": "F2",
  "10968626-3": "F1",
  "10968675-1": "F2",
  "10968695-6": "F2",
  "10969337-5": "F1",
  "10969534-3": "F1",
  "10970482-2": "F1",
  "10971138-1": "F1",
  "10971244-2": "F2",
  "10972093-3": "F1",
  "10974682-7": "F1",
  "10975063-8": "F2",
  "10976559-7": "F1",
  "10978152-5": "F1",
  "10978624-1": "F1",
  "10982248-5": "F1",
  "10983554-4": "F1",
  "10984121-8": "F1",
  "10999020-5": "F1",
  "11000452-4": "F1",
  "11000635-7": "F2",
  "11005831-4": "F1",
  "11014461-K": "F1",
  "11015280-9": "F1",
  "11015458-5": "F1",
  "11015666-9": "F1",
  "11018532-4": "F1",
  "11028750-K": "F1",
  "11030617-2": "F1",
  "11031466-3": "F1",
  "11032111-2": "F1",
  "11032834-6": "F1",
  "11042386-1": "F1",
  "11047544-6": "F1",
  "11048319-8": "F1",
  "11049236-7": "F1",
  "11050258-3": "F1",
  "11057260-3": "F1",
  "11057389-8": "F1",
  "11057499-1": "F1",
  "11057789-3": "F1",
  "11059058-K": "F1",
  "11059232-9": "F1",
  "11059863-7": "F1",
  "11059905-6": "F1",
  "11060979-5": "F1",
  "11062735-1": "F1",
  "11062849-8": "F1",
  "11064323-3": "F1",
  "11064407-8": "F1",
  "11067599-2": "F1",
  "11067600-K": "F1",
  "11067937-8": "F1",
  "11068007-4": "F1",
  "11068370-7": "F1",
  "11068509-2": "F1",
  "11068579-3": "F1",
  "11068898-9": "F1",
  "11069158-0": "F1",
  "11069190-4": "F1",
  "11069196-3": "F1",
  "11069312-5": "F1",
  "11070269-8": "F1",
  "11070329-5": "F1",
  "11071455-6": "F1",
  "11071767-9": "F1",
  "11071787-3": "F1",
  "11071921-3": "F1",
  "11072247-8": "F1",
  "11072679-1": "F1",
  "11072939-1": "F1",
  "11073135-3": "F1",
  "11073480-8": "F1",
  "11073501-4": "F1",
  "11074033-6": "F1",
  "11074961-9": "F1",
  "11076870-2": "F2",
  "11077111-8": "F2",
  "11077155-K": "F1",
  "11077562-8": "F1",
  "11078005-2": "F1",
  "11079817-2": "F1",
  "11080517-9": "F1",
  "11080725-2": "F1",
  "11080726-0": "F1",
  "11081014-8": "F1",
  "11081044-K": "F1",
  "11081857-2": "F1",
  "11083625-2": "F1",
  "11083784-4": "F1",
  "11083818-2": "F1",
  "11087741-2": "F1",
  "11087751-K": "F1",
  "11087752-8": "F1",
  "11088558-K": "F1",
  "11089039-7": "F1",
  "11089495-3": "F1",
  "11090171-2": "F1",
  "11090295-6": "F1",
  "11095078-0": "F2",
  "11095137-K": "F1",
  "11096332-7": "F1",
  "11096438-2": "F1",
  "11104503-8": "F2",
  "11104606-9": "F1",
  "11110275-9": "F1",
  "11110413-1": "F1",
  "11110572-3": "F1",
  "11110654-1": "F1",
  "11110901-K": "F1",
  "11110998-2": "F1",
  "11112748-4": "F1",
  "11113036-1": "F1",
  "11113707-2": "F1",
  "11115784-7": "F1",
  "11123243-1": "F1",
  "11127916-0": "F1",
  "11128224-2": "F1",
  "11128722-8": "F1",
  "11128823-2": "F1",
  "11129444-5": "F1",
  "11132330-5": "F1",
  "11132459-K": "F1",
  "11132587-1": "F1",
  "11132676-2": "F1",
  "11132724-6": "F1",
  "11132759-9": "F1",
  "11132904-4": "F1",
  "11132961-3": "F1",
  "11133280-0": "F1",
  "11133333-5": "F1",
  "11133737-3": "F1",
  "11133775-6": "F1",
  "11133840-K": "F1",
  "11134176-1": "F1",
  "11134245-8": "F1",
  "11135325-5": "F1",
  "11138470-3": "F1",
  "11138958-6": "F1",
  "11139017-7": "F1",
  "11139399-0": "F1",
  "11139612-4": "F1",
  "11141425-4": "F1",
  "11142568-K": "F1",
  "11142940-5": "F1",
  "11143479-4": "F1",
  "11143702-5": "F1",
  "11143785-8": "F1",
  "11143866-8": "F1",
  "11144635-0": "F1",
  "11144677-6": "F1",
  "11144686-5": "F1",
  "11144881-7": "F1",
  "11144898-1": "F1",
  "11145549-K": "F1",
  "11145632-1": "F1",
  "11145994-0": "F1",
  "11146009-4": "F1",
  "11146042-6": "F1",
  "11146082-5": "F1",
  "11149428-2": "F1",
  "11151639-1": "F1",
  "11153926-K": "F1",
  "11154931-1": "F1",
  "11155079-4": "F1",
  "11155422-6": "F1",
  "11155967-8": "F1",
  "11156232-6": "F1",
  "11156786-7": "F1",
  "11159795-2": "F1",
  "11160161-5": "F2",
  "11160235-2": "F2",
  "11160857-1": "F1",
  "11160908-K": "F1",
  "11163741-5": "F2",
  "11171261-1": "F1",
  "11171426-6": "F1",
  "11171491-6": "F1",
  "11171654-4": "F1",
  "11171850-4": "F1",
  "11171996-9": "F1",
  "11172143-2": "F1",
  "11172148-3": "F1",
  "11172336-2": "F1",
  "11172721-K": "F1",
  "11172787-2": "F1",
  "11173053-9": "F1",
  "11174320-7": "F1",
  "11174562-5": "F1",
  "11174795-4": "F1",
  "11174827-6": "F1",
  "11175115-3": "F1",
  "11175133-1": "F1",
  "11175607-4": "F1",
  "11176051-9": "F1",
  "11176198-1": "F1",
  "11176200-7": "F1",
  "11176401-8": "F1",
  "11176405-0": "F1",
  "11176554-5": "F1",
  "11176583-9": "F1",
  "11176821-8": "F1",
  "11176886-2": "F1",
  "11176894-3": "F1",
  "11176978-8": "F1",
  "11178147-8": "F1",
  "11179910-5": "F2",
  "11180034-0": "F1",
  "11180086-3": "F1",
  "11184114-4": "F1",
  "11184344-9": "F1",
  "11187781-5": "F2",
  "11187883-8": "F2",
  "11194591-8": "F2",
  "11194616-7": "F2",
  "11198335-6": "F1",
  "11199691-1": "F1",
  "11199720-9": "F1",
  "11200756-3": "F1",
  "11205753-6": "F1",
  "11210917-K": "F1",
  "11215867-7": "F1",
  "11216080-9": "F2",
  "11218129-6": "F1",
  "11231988-3": "F1",
  "11231989-1": "F1",
  "11232719-3": "F1",
  "11233067-4": "F1",
  "11233193-K": "F1",
  "11233223-5": "F1",
  "11233699-0": "F1",
  "11237918-5": "F1",
  "11240679-4": "F1",
  "11240818-5": "F1",
  "11241761-3": "F1",
  "11241945-4": "F1",
  "11242693-0": "F1",
  "11243042-3": "F1",
  "11243312-0": "F1",
  "11243694-4": "F1",
  "11244034-8": "F1",
  "11244071-2": "F1",
  "11244102-6": "F1",
  "11244536-6": "F1",
  "11244754-7": "F1",
  "11244877-2": "F1",
  "11245106-4": "F1",
  "11245542-6": "F1",
  "11246177-9": "F1",
  "11246217-1": "F1",
  "11246467-0": "F1",
  "11246652-5": "F1",
  "11247907-4": "F1",
  "11248247-4": "F1",
  "11248564-3": "F1",
  "11249768-4": "F1",
  "11250801-5": "F1",
  "11254481-K": "F1",
  "11258981-3": "F1",
  "11259395-0": "F2",
  "11259445-0": "F2",
  "11264127-0": "F1",
  "11274091-0": "F1",
  "11274584-K": "F1",
  "11274653-6": "F1",
  "11275090-8": "F1",
  "11275329-K": "F1",
  "11276020-2": "F1",
  "11276065-2": "F1",
  "11276089-K": "F1",
  "11276177-2": "F1",
  "11276190-K": "F1",
  "11276226-4": "F1",
  "11276269-8": "F1",
  "11276522-0": "F1",
  "11276792-4": "F1",
  "11276835-1": "F1",
  "11276987-0": "F1",
  "11277265-0": "F1",
  "11277280-4": "F1",
  "11277855-1": "F1",
  "11277893-4": "F1",
  "11278349-0": "F1",
  "11278608-2": "F1",
  "11278613-9": "F1",
  "11278779-8": "F1",
  "11278819-0": "F1",
  "11278888-3": "F1",
  "11278926-K": "F1",
  "11278932-4": "F1",
  "11279802-1": "F1",
  "11280074-3": "F1",
  "11280226-6": "F1",
  "11280659-8": "F1",
  "11281080-3": "F1",
  "11281373-K": "F1",
  "11281931-2": "F1",
  "11282029-9": "F1",
  "11282070-1": "F1",
  "11282189-9": "F1",
  "11282193-7": "F1",
  "11282194-5": "F1",
  "11282485-5": "F1",
  "11283134-7": "F1",
  "11283148-7": "F1",
  "11283418-4": "F1",
  "11283661-6": "F1",
  "11285021-K": "F1",
  "11285980-2": "F1",
  "11286020-7": "F1",
  "11286081-9": "F1",
  "11286951-4": "F1",
  "11287139-K": "F1",
  "11287419-4": "F1",
  "11287440-2": "F1",
  "11287537-9": "F1",
  "11288471-8": "F1",
  "11288502-1": "F1",
  "11288663-K": "F1",
  "11290727-0": "F1",
  "11293343-3": "F1",
  "11293490-1": "F1",
  "11293643-2": "F1",
  "11295527-5": "F1",
  "11296762-1": "F1",
  "11297080-0": "F1",
  "11298237-K": "F1",
  "11299782-2": "F1",
  "11300093-7": "F1",
  "11300096-1": "F1",
  "11300281-6": "F1",
  "11300326-K": "F1",
  "11301412-1": "F2",
  "11302217-5": "F2",
  "11303545-5": "F1",
  "11303766-0": "F1",
  "11303861-6": "F1",
  "11304340-7": "F1",
  "11304366-0": "F1",
  "11304863-8": "F1",
  "11305138-8": "F1",
  "11306128-6": "F1",
  "11306250-9": "F1",
  "11306853-1": "F1",
  "11315854-9": "F1",
  "11320368-4": "F1",
  "11320873-2": "F1",
  "11322107-0": "F1",
  "11322215-8": "F1",
  "11323385-0": "F2",
  "11323461-K": "F1",
  "11323692-2": "F1",
  "11335292-2": "F1",
  "11335353-8": "F1",
  "11335381-3": "F1",
  "11336748-2": "F1",
  "11337402-0": "F1",
  "11340173-7": "F1",
  "11340195-8": "F1",
  "11340286-5": "F1",
  "11349262-7": "F1",
  "11349300-3": "F1",
  "11351611-9": "F1",
  "11353191-6": "F1",
  "11354859-2": "F1",
  "11355097-K": "F1",
  "11355243-3": "F1",
  "11355493-2": "F1",
  "11355974-8": "F1",
  "11360682-7": "F1",
  "11361061-1": "F1",
  "11362083-8": "F1",
  "11362960-6": "F1",
  "11363741-2": "F1",
  "11364623-3": "F1",
  "11364849-K": "F1",
  "11364956-9": "F1",
  "11365045-1": "F1",
  "11365219-5": "F1",
  "11365369-8": "F1",
  "11365607-7": "F1",
  "11365609-3": "F1",
  "11366221-2": "F1",
  "11366436-3": "F1",
  "11366481-9": "F1",
  "11366677-3": "F1",
  "11366807-5": "F1",
  "11367454-7": "F1",
  "11367705-8": "F1",
  "11367855-0": "F1",
  "11368611-1": "F1",
  "11368696-0": "F1",
  "11368818-1": "F1",
  "11369292-8": "F1",
  "11369434-3": "F1",
  "11369590-0": "F1",
  "11369857-8": "F1",
  "11370413-6": "F1",
  "11370622-8": "F1",
  "11371263-5": "F1",
  "11372026-3": "F1",
  "11372125-1": "F1",
  "11372427-7": "F1",
  "11372558-3": "F1",
  "11372745-4": "F1",
  "11372883-3": "F1",
  "11373262-8": "F1",
  "11373297-0": "F1",
  "11374646-7": "F1",
  "11382139-6": "F1",
  "11385092-2": "F1",
  "11391638-9": "F1",
  "11393715-7": "F1",
  "11393989-3": "F1",
  "11394725-K": "F1",
  "11398048-6": "F1",
  "11398122-9": "F1",
  "11398153-9": "F1",
  "11398376-0": "F1",
  "11398638-7": "F1",
  "11399040-6": "F1",
  "11399109-7": "F1",
  "11402338-8": "F1",
  "11402411-2": "F1",
  "11406277-4": "F1",
  "11406471-8": "F1",
  "11406974-4": "F1",
  "11407353-9": "F1",
  "11407390-3": "F1",
  "11407534-5": "F1",
  "11407573-6": "F1",
  "11407668-6": "F1",
  "11408120-5": "F1",
  "11408533-2": "F2",
  "11409153-7": "F1",
  "11409183-9": "F1",
  "11410595-3": "F1",
  "11411888-5": "F1",
  "11416804-1": "F1",
  "11416832-7": "F1",
  "11416937-4": "F1",
  "11419187-6": "F1",
  "11419230-9": "F1",
  "11419270-8": "F1",
  "11419813-7": "F2",
  "11420107-3": "F2",
  "11420262-2": "F2",
  "11420820-5": "F2",
  "11425231-K": "F1",
  "11427095-4": "F1",
  "11427465-8": "F1",
  "11427594-8": "F1",
  "11430117-5": "F1",
  "11433934-2": "F1",
  "11435001-K": "F1",
  "11435385-K": "F1",
  "11435394-9": "F1",
  "11435502-K": "F1",
  "11437365-6": "F1",
  "11438321-K": "F1",
  "11438419-4": "F1",
  "11438525-5": "F1",
  "11440935-9": "F1",
  "11441344-5": "F1",
  "11442574-5": "F1",
  "11442789-6": "F1",
  "11443233-4": "F1",
  "11447670-6": "F1",
  "11448354-0": "F1",
  "11448563-2": "F1",
  "11448667-1": "F1",
  "11449522-0": "F1",
  "11449550-6": "F1",
  "11450849-7": "F1",
  "11451036-K": "F2",
  "11451739-9": "F2",
  "11452097-7": "F2",
  "11452425-5": "F2",
  "11453077-8": "F1",
  "11453359-9": "F1",
  "11454416-7": "F1",
  "11454490-6": "F1",
  "11454719-0": "F1",
  "11454742-5": "F1",
  "11454807-3": "F1",
  "11454961-4": "F1",
  "11455051-5": "F1",
  "11455152-K": "F1",
  "11455232-1": "F1",
  "11455341-7": "F1",
  "11455564-9": "F1",
  "11455964-4": "F1",
  "11456131-2": "F1",
  "11456163-0": "F1",
  "11456168-1": "F1",
  "11456301-3": "F1",
  "11456418-4": "F1",
  "11456947-K": "F1",
  "11457157-1": "F1",
  "11468573-9": "F1",
  "11484670-8": "F1",
  "11485429-8": "F1",
  "11493876-9": "F1",
  "11495163-3": "F1",
  "11500231-7": "F1",
  "11500637-1": "F1",
  "11501166-9": "F1",
  "11501601-6": "F1",
  "11516200-4": "F1",
  "11518300-1": "F1",
  "11518697-3": "F1",
  "11523650-4": "F1",
  "11525091-4": "F1",
  "11526074-K": "F2",
  "11528478-9": "F1",
  "11528624-2": "F1",
  "11528863-6": "F1",
  "11529142-4": "F1",
  "11529406-7": "F1",
  "11529749-K": "F1",
  "11529938-7": "F1",
  "11530185-3": "F1",
  "11530833-5": "F1",
  "11531064-K": "F1",
  "11531712-1": "F1",
  "11532602-3": "F1",
  "11532696-1": "F1",
  "11532931-6": "F1",
  "11533006-3": "F1",
  "11534074-3": "F1",
  "11536280-1": "F1",
  "11538315-9": "F1",
  "11538504-6": "F1",
  "11538761-8": "F1",
  "11539392-8": "F1",
  "11539669-2": "F2",
  "11539755-9": "F2",
  "11539869-5": "F1",
  "11540139-4": "F2",
  "11540173-4": "F2",
  "11540209-9": "F1",
  "11540326-5": "F1",
  "11540878-K": "F1",
  "11541118-7": "F1",
  "11541141-1": "F1",
  "11541150-0": "F1",
  "11541424-0": "F1",
  "11541803-3": "F1",
  "11541823-8": "F1",
  "11542168-9": "F1",
  "11542833-0": "F2",
  "11553852-7": "F1",
  "11553993-0": "F1",
  "11553996-5": "F1",
  "11554062-9": "F1",
  "11554378-4": "F1",
  "11554473-K": "F1",
  "11554524-8": "F1",
  "11554587-6": "F1",
  "11554635-K": "F1",
  "11554843-3": "F1",
  "11554858-1": "F1",
  "11554911-1": "F1",
  "11554921-9": "F1",
  "11554968-5": "F1",
  "11555173-6": "F1",
  "11555320-8": "F1",
  "11555344-5": "F1",
  "11555454-9": "F1",
  "11555477-8": "F1",
  "11555579-0": "F1",
  "11555743-2": "F1",
  "11555773-4": "F1",
  "11556021-2": "F1",
  "11556202-9": "F1",
  "11556271-1": "F1",
  "11556436-6": "F1",
  "11556504-4": "F1",
  "11556817-5": "F1",
  "11557063-3": "F1",
  "11557117-6": "F1",
  "11557201-6": "F1",
  "11557394-2": "F1",
  "11557448-5": "F1",
  "11557676-3": "F1",
  "11558017-5": "F1",
  "11559344-7": "F1",
  "11559361-7": "F1",
  "11559570-9": "F1",
  "11559579-2": "F1",
  "11559768-K": "F1",
  "11559850-3": "F1",
  "11561055-4": "F1",
  "11561336-7": "F1",
  "11561786-9": "F1",
  "11561838-5": "F1",
  "11562036-3": "F1",
  "11563109-8": "F1",
  "11563857-2": "F1",
  "11563858-0": "F1",
  "11564480-7": "F1",
  "11564489-0": "F1",
  "11566111-6": "F1",
  "11566447-6": "F1",
  "11566463-8": "F1",
  "11566987-7": "F1",
  "11567064-6": "F1",
  "11572323-5": "F1",
  "11574246-9": "F1",
  "11574435-6": "F1",
  "11575017-8": "F1",
  "11575376-2": "F1",
  "11575604-4": "F1",
  "11576097-1": "F1",
  "11576581-7": "F1",
  "11576632-5": "F1",
  "11578138-3": "F1",
  "11578190-1": "F1",
  "11578286-K": "F1",
  "11578341-6": "F1",
  "11578425-0": "F1",
  "11578687-3": "F1",
  "11578895-7": "F1",
  "11579026-9": "F1",
  "11579120-6": "F1",
  "11579360-8": "F1",
  "11579774-3": "F1",
  "11580070-1": "F1",
  "11580272-0": "F1",
  "11580427-8": "F2",
  "11580490-1": "F1",
  "11580845-1": "F1",
  "11581300-5": "F1",
  "11581431-1": "F1",
  "11582082-6": "F1",
  "11583667-6": "F2",
  "11583848-2": "F2",
  "11583966-7": "F1",
  "11585155-1": "F2",
  "11585367-8": "F1",
  "11585592-1": "F1",
  "11585688-K": "F1",
  "11585926-9": "F1",
  "11586689-3": "F1",
  "11586912-4": "F2",
  "11587220-6": "F1",
  "11587389-K": "F1",
  "11587810-7": "F1",
  "11588693-2": "F1",
  "11588720-3": "F1",
  "11589182-0": "F1",
  "11590358-6": "F1",
  "11592592-K": "F1",
  "11593190-3": "F1",
  "11593358-2": "F1",
  "11593548-8": "F1",
  "11593576-3": "F1",
  "11595018-5": "F1",
  "11596347-3": "F1",
  "11597151-4": "F1",
  "11603064-0": "F1",
  "11603187-6": "F1",
  "11603361-5": "F1",
  "11606582-7": "F1",
  "11607014-6": "F1",
  "11607615-2": "F2",
  "11627948-7": "F1",
  "11628806-0": "F1",
  "11628807-9": "F1",
  "11630173-3": "F1",
  "11634645-1": "F1",
  "11634839-K": "F1",
  "11636032-2": "F1",
  "11637051-4": "F1",
  "11638272-5": "F1",
  "11638461-2": "F1",
  "11638499-K": "F1",
  "11641113-K": "F1",
  "11649684-4": "F2",
  "11663046-K": "F1",
  "11669824-2": "F1",
  "11670232-0": "F1",
  "11670240-1": "F1",
  "11670529-K": "F1",
  "11670636-9": "F1",
  "11671151-6": "F1",
  "11671350-0": "F1",
  "11671450-7": "F1",
  "11671912-6": "F1",
  "11672273-9": "F1",
  "11672281-K": "F1",
  "11672509-6": "F1",
  "11672557-6": "F1",
  "11673637-3": "F1",
  "11673701-9": "F1",
  "11674174-1": "F1",
  "11675085-6": "F1",
  "11675264-6": "F1",
  "11675459-2": "F1",
  "11675760-5": "F1",
  "11675796-6": "F1",
  "11675916-0": "F1",
  "11676208-0": "F1",
  "11676594-2": "F1",
  "11676712-0": "F1",
  "11676733-3": "F1",
  "11677606-5": "F1",
  "11684989-5": "F1",
  "11685785-5": "F2",
  "11686070-8": "F2",
  "11686726-5": "F1",
  "11686823-7": "F1",
  "11686976-4": "F1",
  "11687186-6": "F2",
  "11687972-7": "F1",
  "11688152-7": "F2",
  "11688364-3": "F1",
  "11688388-0": "F1",
  "11688534-4": "F2",
  "11688690-1": "F2",
  "11689581-1": "F1",
  "11690402-0": "F1",
  "11694116-3": "F1",
  "11698135-1": "F1",
  "11698294-3": "F1",
  "11698370-2": "F1",
  "11698443-1": "F1",
  "11698824-0": "F1",
  "11699165-9": "F1",
  "11699645-6": "F1",
  "11699853-K": "F1",
  "11700130-K": "F1",
  "11700182-2": "F1",
  "11700600-K": "F1",
  "11700897-5": "F1",
  "11700900-9": "F1",
  "11701106-2": "F1",
  "11701118-6": "F2",
  "11701262-K": "F1",
  "11701399-5": "F1",
  "11701443-6": "F1",
  "11701449-5": "F1",
  "11701861-K": "F1",
  "11701949-7": "F1",
  "11701980-2": "F1",
  "11702086-K": "F1",
  "11702115-7": "F2",
  "11702189-0": "F2",
  "11702347-8": "F1",
  "11702390-7": "F1",
  "11702407-5": "F1",
  "11703361-9": "F1",
  "11705271-0": "F1",
  "11705768-2": "F1",
  "11705771-2": "F1",
  "11705929-4": "F1",
  "11706439-5": "F1",
  "11706496-4": "F1",
  "11706624-K": "F1",
  "11706711-4": "F1",
  "11706786-6": "F1",
  "11706886-2": "F1",
  "11707707-1": "F1",
  "11711131-8": "F1",
  "11734216-6": "F1",
  "11738244-3": "F1",
  "11742924-5": "F1",
  "11742979-2": "F1",
  "11743594-6": "F1",
  "11744143-1": "F1",
  "11744211-K": "F1",
  "11744463-5": "F1",
  "11745784-2": "F1",
  "11747396-1": "F1",
  "11747498-4": "F1",
  "11747623-5": "F1",
  "11749060-2": "F1",
  "11753779-K": "F1",
  "11755978-5": "F1",
  "11756987-K": "F1",
  "11757147-5": "F1",
  "11757600-0": "F1",
  "11757650-7": "F1",
  "11758360-0": "F1",
  "11758616-2": "F1",
  "11758763-0": "F1",
  "11759091-7": "F1",
  "11759376-2": "F1",
  "11761189-2": "F1",
  "11761235-K": "F1",
  "11761443-3": "F1",
  "11761470-0": "F1",
  "11761626-6": "F1",
  "11761679-7": "F1",
  "11761737-8": "F1",
  "11761925-7": "F1",
  "11761961-3": "F1",
  "11762956-2": "F1",
  "11763468-K": "F1",
  "11764048-5": "F1",
  "11764520-7": "F1",
  "11764558-4": "F1",
  "11764700-5": "F1",
  "11765385-4": "F1",
  "11765455-9": "F1",
  "11765457-5": "F1",
  "11765467-2": "F1",
  "11765726-4": "F1",
  "11765822-8": "F1",
  "11767295-6": "F1",
  "11767524-6": "F1",
  "11767942-K": "F1",
  "11768051-7": "F1",
  "11768152-1": "F1",
  "11768346-K": "F1",
  "11768540-3": "F1",
  "11768888-7": "F1",
  "11769274-4": "F1",
  "11769368-6": "F1",
  "11769480-1": "F1",
  "11769672-3": "F1",
  "11769818-1": "F1",
  "11773153-7": "F1",
  "11775983-0": "F1",
  "11776315-3": "F1",
  "11776400-1": "F1",
  "11777129-6": "F1",
  "11777610-7": "F1",
  "11777791-K": "F1",
  "11778235-2": "F1",
  "11778458-4": "F1",
  "11778800-8": "F1",
  "11778887-3": "F1",
  "11779086-K": "F1",
  "11779111-4": "F1",
  "11779547-0": "F1",
  "11780625-1": "F1",
  "11781018-6": "F2",
  "11781220-0": "F1",
  "11781251-0": "F2",
  "11781375-4": "F2",
  "11782147-1": "F2",
  "11782297-4": "F2",
  "11784154-5": "F1",
  "11786293-3": "F1",
  "11786561-4": "F1",
  "11786566-5": "F1",
  "11786579-7": "F1",
  "11786779-K": "F1",
  "11787261-0": "F1",
  "11787584-9": "F1",
  "11787617-9": "F1",
  "11787696-9": "F1",
  "11787908-9": "F1",
  "11788571-2": "F1",
  "11792437-8": "F1",
  "11792478-5": "F1",
  "11792916-7": "F1",
  "11793022-K": "F1",
  "11793420-9": "F1",
  "11793503-5": "F1",
  "11793612-0": "F1",
  "11793820-4": "F1",
  "11794073-K": "F1",
  "11794094-2": "F1",
  "11794398-4": "F1",
  "11794482-4": "F1",
  "11794578-2": "F1",
  "11794690-8": "F1",
  "11794747-5": "F1",
  "11794877-3": "F1",
  "11794906-0": "F1",
  "11794940-0": "F1",
  "11795066-2": "F1",
  "11795198-7": "F1",
  "11795200-2": "F1",
  "11795326-2": "F1",
  "11795559-1": "F1",
  "11795585-0": "F1",
  "11796074-9": "F1",
  "11796404-3": "F1",
  "11796597-K": "F1",
  "11796647-K": "F1",
  "11796942-8": "F1",
  "11797085-K": "F1",
  "11797125-2": "F2",
  "11797529-0": "F2",
  "11797625-4": "F2",
  "11797739-0": "F2",
  "11797778-1": "F2",
  "11797800-1": "F1",
  "11798314-5": "F2",
  "11799233-0": "F1",
  "11799290-K": "F1",
  "11799416-3": "F1",
  "11799641-7": "F1",
  "11799975-0": "F1",
  "11800319-5": "F1",
  "11800649-6": "F1",
  "11801129-5": "F2",
  "11801144-9": "F2",
  "11802404-4": "F1",
  "11802678-0": "F1",
  "11802784-1": "F1",
  "11803105-9": "F1",
  "11803337-K": "F1",
  "11804471-1": "F1",
  "11808785-2": "F1",
  "11811457-4": "F1",
  "11811591-0": "F1",
  "11812191-0": "F1",
  "11812264-K": "F1",
  "11812440-5": "F1",
  "11812561-4": "F1",
  "11812789-7": "F1",
  "11812806-0": "F1",
  "11812833-8": "F1",
  "11812897-4": "F1",
  "11835784-1": "F1",
  "11844622-4": "F1",
  "11849338-9": "F1",
  "11854650-4": "F1",
  "11857934-8": "F2",
  "11858847-9": "F2",
  "11858936-K": "F1",
  "11860112-2": "F1",
  "11860861-5": "F1",
  "11869679-4": "F1",
  "11873184-0": "F1",
  "11873502-1": "F1",
  "11876246-0": "F1",
  "11877306-3": "F1",
  "11879448-6": "F1",
  "11881340-5": "F1",
  "11882881-K": "F1",
  "11886249-K": "F1",
  "11888130-3": "F1",
  "11888462-0": "F1",
  "11888526-0": "F1",
  "11888540-6": "F1",
  "11888824-3": "F1",
  "11888902-9": "F1",
  "11889045-0": "F1",
  "11889136-8": "F1",
  "11889734-K": "F1",
  "11890073-1": "F1",
  "11890257-2": "F1",
  "11890569-5": "F1",
  "11890860-0": "F1",
  "11891218-7": "F1",
  "11891306-K": "F1",
  "11891377-9": "F1",
  "11891484-8": "F1",
  "11891579-8": "F1",
  "11892067-8": "F1",
  "11892068-6": "F1",
  "11893051-7": "F1",
  "11893110-6": "F1",
  "11893495-4": "F1",
  "11893713-9": "F1",
  "11894624-3": "F1",
  "11894815-7": "F1",
  "11895314-2": "F1",
  "11895421-1": "F1",
  "11897676-2": "F1",
  "11901765-3": "F2",
  "11902476-5": "F1",
  "11904850-8": "F1",
  "11905859-7": "F2",
  "11906026-5": "F2",
  "11906145-8": "F2",
  "11906223-3": "F2",
  "11906550-K": "F2",
  "11907467-3": "F1",
  "11908262-5": "F1",
  "11908734-1": "F1",
  "11908933-6": "F1",
  "11909062-8": "F1",
  "11909221-3": "F1",
  "11909330-9": "F1",
  "11909395-3": "F1",
  "11909922-6": "F2",
  "11909970-6": "F2",
  "11910019-4": "F1",
  "11913141-3": "F2",
  "11914593-7": "F1",
  "11914794-8": "F1",
  "11914987-8": "F1",
  "11915236-4": "F1",
  "11915338-7": "F1",
  "11915940-7": "F1",
  "11915945-8": "F1",
  "11916119-3": "F1",
  "11917056-7": "F1",
  "11917100-8": "F1",
  "11917210-1": "F1",
  "11917223-3": "F1",
  "11917506-2": "F1",
  "11917825-8": "F1",
  "11918408-8": "F1",
  "11920390-2": "F1",
  "11920673-1": "F2",
  "11920946-3": "F1",
  "11921409-2": "F1",
  "11921539-0": "F1",
  "11923334-8": "F1",
  "11924717-9": "F1",
  "11924973-2": "F1",
  "11946596-6": "F1",
  "11949634-9": "F1",
  "11949831-7": "F1",
  "11949842-2": "F1",
  "11949936-4": "F1",
  "11950245-4": "F1",
  "11950313-2": "F1",
  "11950592-5": "F1",
  "11950833-9": "F1",
  "11951466-5": "F1",
  "11951644-7": "F1",
  "11951752-4": "F1",
  "11951957-8": "F1",
  "11952126-2": "F1",
  "11952197-1": "F1",
  "11952203-K": "F1",
  "11952971-9": "F1",
  "11953000-8": "F1",
  "11953019-9": "F1",
  "11953131-4": "F1",
  "11953400-3": "F1",
  "11954151-4": "F1",
  "11954420-3": "F1",
  "11955005-K": "F1",
  "11955191-9": "F1",
  "11955514-0": "F1",
  "11959049-3": "F1",
  "11959244-5": "F1",
  "11959857-5": "F1",
  "11960401-K": "F1",
  "11960462-1": "F1",
  "11960638-1": "F1",
  "11960684-5": "F1",
  "11960936-4": "F1",
  "11960939-9": "F1",
  "11961175-K": "F1",
  "11961264-0": "F1",
  "11961397-3": "F1",
  "11961774-K": "F1",
  "11962357-K": "F1",
  "11962678-1": "F1",
  "11962852-0": "F1",
  "11963589-6": "F1",
  "11964168-3": "F1",
  "11964267-1": "F1",
  "11964989-7": "F1",
  "11965193-K": "F1",
  "11965206-5": "F1",
  "11965255-3": "F1",
  "11966987-1": "F2",
  "11967028-4": "F2",
  "11967461-1": "F2",
  "11967570-7": "F2",
  "11967620-7": "F2",
  "11967847-1": "F2",
  "11967910-9": "F1",
  "11967985-0": "F1",
  "11968077-8": "F1",
  "11968756-K": "F2",
  "11969119-2": "F1",
  "11969168-0": "F1",
  "11969548-1": "F1",
  "11969608-9": "F1",
  "11969635-6": "F1",
  "11969787-5": "F1",
  "11970306-9": "F1",
  "11970643-2": "F1",
  "11975088-1": "F1",
  "11975619-7": "F1",
  "11979724-1": "F1",
  "11980302-0": "F1",
  "11980365-9": "F1",
  "11981483-9": "F1",
  "11981981-4": "F1",
  "11982090-1": "F1",
  "11982103-7": "F1",
  "11982161-4": "F1",
  "11982450-8": "F1",
  "11982689-6": "F1",
  "11982732-9": "F1",
  "11983661-1": "F1",
  "11984034-1": "F1",
  "11984107-0": "F1",
  "11984816-4": "F1",
  "11987106-9": "F1",
  "11987240-5": "F1",
  "11987448-3": "F1",
  "11987509-9": "F1",
  "11987863-2": "F1",
  "11987939-6": "F1",
  "11988409-8": "F2",
  "11988429-2": "F2",
  "11988569-8": "F2",
  "11988670-8": "F2",
  "11989667-3": "F1",
  "11989695-9": "F1",
  "11989698-3": "F1",
  "11989808-0": "F1",
  "11994128-8": "F1",
  "11994389-2": "F1",
  "11994837-1": "F1",
  "11995372-3": "F1",
  "11995524-6": "F1",
  "11995530-0": "F1",
  "11995702-8": "F1",
  "11995982-9": "F1",
  "11996047-9": "F1",
  "11996051-7": "F1",
  "11996144-0": "F1",
  "11997251-5": "F1",
  "11997467-4": "F1",
  "11997798-3": "F1",
  "11997936-6": "F1",
  "11998127-1": "F1",
  "11998198-0": "F1",
  "11998206-5": "F1",
  "11998229-4": "F1",
  "11998618-4": "F1",
  "11998848-9": "F1",
  "11999468-3": "F1",
  "12001364-5": "F2",
  "12001949-K": "F1",
  "12003160-0": "F1",
  "12003965-2": "F1",
  "12008118-7": "F1",
  "12008161-6": "F1",
  "12008795-9": "F1",
  "12008880-7": "F1",
  "12009333-9": "F1",
  "12010926-K": "F1",
  "12011234-1": "F1",
  "12012643-1": "F1",
  "12014315-8": "F1",
  "12014945-8": "F1",
  "12015173-8": "F1",
  "12016050-8": "F1",
  "12017531-9": "F2",
  "12020254-5": "F1",
  "12022880-3": "F1",
  "12023312-2": "F1",
  "12025326-3": "F1",
  "12025749-8": "F1",
  "12026674-8": "F2",
  "12029219-6": "F1",
  "12029615-9": "F1",
  "12031331-2": "F1",
  "12032053-K": "F2",
  "12032413-6": "F1",
  "12032841-7": "F1",
  "12033623-1": "F1",
  "12033826-9": "F1",
  "12034136-7": "F1",
  "12035079-K": "F1",
  "12036020-5": "F1",
  "12036370-0": "F1",
  "12037159-2": "F1",
  "12039212-3": "F1",
  "12040271-4": "F1",
  "12040316-8": "F1",
  "12040362-1": "F1",
  "12040620-5": "F1",
  "12047893-1": "F1",
  "12048386-2": "F1",
  "12049214-4": "F1",
  "12051580-2": "F1",
  "12052614-6": "F1",
  "12054427-6": "F1",
  "12055578-2": "F1",
  "12058154-6": "F1",
  "12058679-3": "F1",
  "12059486-9": "F1",
  "12059735-3": "F1",
  "12059838-4": "F1",
  "12060132-6": "F1",
  "12061010-4": "F1",
  "12061650-1": "F1",
  "12064337-1": "F1",
  "12064521-8": "F2",
  "12064601-K": "F1",
  "12065032-7": "F1",
  "12066487-5": "F1",
  "12067248-7": "F1",
  "12070033-2": "F1",
  "12070111-8": "F1",
  "12070412-5": "F1",
  "12071247-0": "F1",
  "12072566-1": "F1",
  "12073320-6": "F1",
  "12073621-3": "F1",
  "12075810-1": "F1",
  "12078814-0": "F2",
  "12080991-1": "F1",
  "12081253-K": "F1",
  "12081349-8": "F1",
  "12082937-8": "F1",
  "12083250-6": "F1",
  "12083565-3": "F1",
  "12084912-3": "F1",
  "12085761-4": "F1",
  "12086040-2": "F1",
  "12087298-2": "F1",
  "12088115-9": "F1",
  "12089389-0": "F1",
  "12089696-2": "F1",
  "12090817-0": "F1",
  "12091238-0": "F1",
  "12093894-0": "F1",
  "12094248-4": "F1",
  "12094608-0": "F1",
  "12095407-5": "F1",
  "12095424-5": "F2",
  "12097240-5": "F1",
  "12097331-2": "F1",
  "12097893-4": "F1",
  "12098050-5": "F1",
  "12098347-4": "F1",
  "12099515-4": "F2",
  "12101188-3": "F1",
  "12101441-6": "F1",
  "12103136-1": "F1",
  "12103234-1": "F1",
  "12104518-4": "F1",
  "12106682-3": "F1",
  "12107469-9": "F1",
  "12109207-7": "F1",
  "12109409-6": "F2",
  "12110763-5": "F1",
  "12113404-7": "F1",
  "12113426-8": "F1",
  "12113450-0": "F1",
  "12113838-7": "F1",
  "12115268-1": "F1",
  "12115537-0": "F1",
  "12116492-2": "F1",
  "12117679-3": "F1",
  "12121079-7": "F1",
  "12123055-0": "F1",
  "12126543-5": "F1",
  "12126989-9": "F1",
  "12128252-6": "F1",
  "12137707-1": "F1",
  "12138358-6": "F1",
  "12138435-3": "F1",
  "12139016-7": "F1",
  "12139150-3": "F1",
  "12139730-7": "F1",
  "12141257-8": "F2",
  "12141617-4": "F1",
  "12141992-0": "F1",
  "12146068-8": "F1",
  "12146246-K": "F1",
  "12146277-K": "F2",
  "12146680-5": "F1",
  "12146833-6": "F1",
  "12147943-5": "F1",
  "12148509-5": "F1",
  "12149907-K": "F1",
  "12150906-7": "F1",
  "12151027-8": "F1",
  "12151924-0": "F1",
  "12153139-9": "F1",
  "12157069-6": "F1",
  "12157280-K": "F1",
  "12159720-9": "F1",
  "12159915-5": "F1",
  "12160087-0": "F1",
  "12160600-3": "F1",
  "12160656-9": "F1",
  "12161781-1": "F1",
  "12162658-6": "F1",
  "12163003-6": "F1",
  "12163121-0": "F1",
  "12163535-6": "F1",
  "12163559-3": "F1",
  "12163724-3": "F1",
  "12179625-2": "F1",
  "12179807-7": "F1",
  "12179941-3": "F1",
  "12179971-5": "F1",
  "12180029-2": "F1",
  "12183738-2": "F1",
  "12183822-2": "F1",
  "12184201-7": "F1",
  "12184523-7": "F1",
  "12184825-2": "F1",
  "12184900-3": "F1",
  "12185022-2": "F1",
  "12185432-5": "F1",
  "12186093-7": "F1",
  "12187928-K": "F1",
  "12188382-1": "F1",
  "12188460-7": "F1",
  "12188558-1": "F1",
  "12188599-9": "F1",
  "12188788-6": "F1",
  "12188796-7": "F1",
  "12188810-6": "F1",
  "12189072-0": "F1",
  "12189222-7": "F1",
  "12189467-K": "F1",
  "12189565-K": "F1",
  "12189898-5": "F1",
  "12190044-0": "F1",
  "12190231-1": "F2",
  "12190236-2": "F2",
  "12190483-7": "F1",
  "12190530-2": "F2",
  "12190569-8": "F2",
  "12191343-7": "F1",
  "12191528-6": "F1",
  "12191584-7": "F1",
  "12191598-7": "F1",
  "12191719-K": "F1",
  "12191721-1": "F1",
  "12191890-0": "F1",
  "12192053-0": "F1",
  "12192424-2": "F1",
  "12192529-K": "F2",
  "12192650-4": "F1",
  "12193772-7": "F1",
  "12194247-K": "F2",
  "12195221-1": "F1",
  "12196170-9": "F1",
  "12196675-1": "F1",
  "12198987-5": "F1",
  "12200074-5": "F2",
  "12201581-5": "F1",
  "12205339-3": "F1",
  "12206873-0": "F1",
  "12206943-5": "F1",
  "12207207-K": "F1",
  "12207227-4": "F1",
  "12207416-1": "F1",
  "12230823-5": "F1",
  "12233355-8": "F1",
  "12235533-0": "F1",
  "12236721-5": "F1",
  "12241699-2": "F1",
  "12249288-5": "F1",
  "12249767-4": "F1",
  "12252979-7": "F1",
  "12254149-5": "F1",
  "12257110-6": "F1",
  "12259637-0": "F1",
  "12261104-3": "F1",
  "12263166-4": "F1",
  "12267799-0": "F1",
  "12268318-4": "F1",
  "12269289-2": "F1",
  "12276357-9": "F1",
  "12289286-7": "F1",
  "12289640-4": "F1",
  "12290252-8": "F1",
  "12290399-0": "F1",
  "12291329-5": "F1",
  "12292909-4": "F1",
  "12293134-K": "F1",
  "12293510-8": "F1",
  "12293818-2": "F1",
  "12294124-8": "F1",
  "12294482-4": "F1",
  "12294565-0": "F2",
  "12295211-8": "F1",
  "12295942-2": "F1",
  "12296148-6": "F1",
  "12296537-6": "F1",
  "12296818-9": "F1",
  "12298173-8": "F1",
  "12303961-0": "F1",
  "12306582-4": "F2",
  "12306701-0": "F1",
  "12306810-6": "F1",
  "12306821-1": "F1",
  "12307155-7": "F2",
  "12307187-5": "F1",
  "12307218-9": "F2",
  "12307304-5": "F2",
  "12313883-K": "F1",
  "12315717-6": "F1",
  "12316156-4": "F1",
  "12316204-8": "F1",
  "12316261-7": "F1",
  "12316715-5": "F1",
  "12317061-K": "F1",
  "12317103-9": "F1",
  "12317184-5": "F1",
  "12317601-4": "F1",
  "12317873-4": "F1",
  "12317880-7": "F1",
  "12318085-2": "F1",
  "12318262-6": "F1",
  "12318447-5": "F1",
  "12318524-2": "F1",
  "12320032-2": "F1",
  "12321381-5": "F1",
  "12322449-3": "F1",
  "12322605-4": "F1",
  "12322720-4": "F1",
  "12323702-1": "F1",
  "12324225-4": "F1",
  "12324272-6": "F1",
  "12324399-4": "F1",
  "12324425-7": "F1",
  "12325031-1": "F1",
  "12325165-2": "F1",
  "12325399-K": "F1",
  "12325788-K": "F1",
  "12326142-9": "F1",
  "12326474-6": "F1",
  "12326556-4": "F1",
  "12326588-2": "F1",
  "12326597-1": "F2",
  "12326987-K": "F1",
  "12327167-K": "F1",
  "12327231-5": "F1",
  "12327386-9": "F1",
  "12327709-0": "F2",
  "12328102-0": "F1",
  "12328210-8": "F1",
  "12328742-8": "F1",
  "12329042-9": "F1",
  "12329331-2": "F1",
  "12329393-2": "F1",
  "12330181-1": "F1",
  "12330270-2": "F1",
  "12330537-K": "F1",
  "12330680-5": "F1",
  "12331894-3": "F2",
  "12331918-4": "F1",
  "12332517-6": "F1",
  "12332521-4": "F1",
  "12332552-4": "F1",
  "12332912-0": "F1",
  "12333018-8": "F1",
  "12333106-0": "F1",
  "12333515-5": "F1",
  "12333926-6": "F2",
  "12334035-3": "F1",
  "12334272-0": "F1",
  "12334643-2": "F1",
  "12334990-3": "F1",
  "12335131-2": "F1",
  "12335199-1": "F1",
  "12335255-6": "F1",
  "12335473-7": "F1",
  "12335678-0": "F1",
  "12336059-1": "F1",
  "12336065-6": "F1",
  "12336458-9": "F1",
  "12337784-2": "F1",
  "12338335-4": "F1",
  "12341509-4": "F1",
  "12356460-K": "F1",
  "12356518-5": "F1",
  "12356528-2": "F1",
  "12356707-2": "F1",
  "12359745-1": "F2",
  "12359750-8": "F1",
  "12361832-7": "F1",
  "12362848-9": "F1",
  "12362914-0": "F1",
  "12364458-1": "F1",
  "12364968-0": "F1",
  "12365719-5": "F1",
  "12365742-K": "F1",
  "12365810-8": "F1",
  "12365881-7": "F1",
  "12366084-6": "F1",
  "12366460-4": "F1",
  "12366575-9": "F1",
  "12367079-5": "F1",
  "12367133-3": "F1",
  "12367629-7": "F1",
  "12367650-5": "F1",
  "12368198-3": "F1",
  "12368426-5": "F1",
  "12368611-K": "F1",
  "12368707-8": "F1",
  "12368825-2": "F1",
  "12368937-2": "F1",
  "12368970-4": "F1",
  "12369250-0": "F1",
  "12369336-1": "F1",
  "12369428-7": "F1",
  "12369527-5": "F1",
  "12370015-5": "F1",
  "12370075-9": "F1",
  "12370084-8": "F1",
  "12370116-K": "F1",
  "12370497-5": "F1",
  "12370509-2": "F1",
  "12370772-9": "F1",
  "12371294-3": "F1",
  "12371363-K": "F1",
  "12372828-9": "F1",
  "12373258-8": "F1",
  "12373743-1": "F1",
  "12374621-K": "F1",
  "12374745-3": "F1",
  "12374900-6": "F1",
  "12376007-7": "F2",
  "12377606-2": "F1",
  "12378990-3": "F1",
  "12384732-6": "F1",
  "12384835-7": "F1",
  "12384894-2": "F1",
  "12385224-9": "F1",
  "12385438-1": "F1",
  "12385518-3": "F1",
  "12385622-8": "F1",
  "12385629-5": "F1",
  "12386022-5": "F1",
  "12386149-3": "F1",
  "12386637-1": "F1",
  "12386656-8": "F1",
  "12386708-4": "F2",
  "12386972-9": "F1",
  "12387271-1": "F2",
  "12387367-K": "F2",
  "12387891-4": "F2",
  "12388129-K": "F1",
  "12388143-5": "F1",
  "12388293-8": "F1",
  "12388684-4": "F1",
  "12388738-7": "F1",
  "12388918-5": "F1",
  "12388929-0": "F1",
  "12389041-8": "F2",
  "12389372-7": "F1",
  "12390462-1": "F1",
  "12390728-0": "F1",
  "12392780-K": "F1",
  "12394730-4": "F2",
  "12395471-8": "F1",
  "12397045-4": "F1",
  "12403590-2": "F1",
  "12403632-1": "F1",
  "12404615-7": "F1",
  "12406420-1": "F1",
  "12413192-8": "F1",
  "12413708-K": "F1",
  "12413821-3": "F1",
  "12413861-2": "F1",
  "12413892-2": "F1",
  "12414394-2": "F1",
  "12414498-1": "F1",
  "12414719-0": "F1",
  "12415121-K": "F1",
  "12415149-K": "F1",
  "12415198-8": "F1",
  "12415339-5": "F1",
  "12415507-K": "F1",
  "12415605-K": "F1",
  "12415670-K": "F1",
  "12415737-4": "F1",
  "12415859-1": "F1",
  "12415930-K": "F1",
  "12415964-4": "F1",
  "12416255-6": "F1",
  "12416293-9": "F1",
  "12416855-4": "F1",
  "12416970-4": "F1",
  "12417178-4": "F1",
  "12417777-4": "F1",
  "12418446-0": "F1",
  "12418633-1": "F1",
  "12418733-8": "F1",
  "12421032-1": "F1",
  "12421090-9": "F1",
  "12421257-K": "F1",
  "12421301-0": "F1",
  "12421477-7": "F1",
  "12432944-2": "F1",
  "12457644-K": "F1",
  "12459450-2": "F1",
  "12465462-9": "F1",
  "12467000-4": "F1",
  "12475978-1": "F1",
  "12476158-1": "F1",
  "12483778-2": "F1",
  "12489105-1": "F1",
  "12490479-K": "F1",
  "12490507-9": "F1",
  "12491260-1": "F1",
  "12497930-7": "F1",
  "12503755-0": "F1",
  "12508127-4": "F1",
  "12510488-6": "F1",
  "12513524-2": "F1",
  "12514744-5": "F1",
  "12514745-3": "F1",
  "12515034-9": "F1",
  "12515326-7": "F1",
  "12515330-5": "F1",
  "12515412-3": "F1",
  "12515451-4": "F1",
  "12516384-K": "F1",
  "12517324-1": "F1",
  "12517424-8": "F1",
  "12518109-0": "F1",
  "12518400-6": "F1",
  "12518515-0": "F1",
  "12518889-3": "F1",
  "12519273-4": "F1",
  "12519471-0": "F1",
  "12519543-1": "F1",
  "12519655-1": "F1",
  "12519775-2": "F1",
  "12520945-9": "F1",
  "12521699-4": "F1",
  "12522052-5": "F1",
  "12522366-4": "F1",
  "12522901-8": "F1",
  "12522937-9": "F1",
  "12523047-4": "F1",
  "12527741-1": "F1",
  "12533808-9": "F1",
  "12535887-K": "F1",
  "12537057-8": "F1",
  "12539830-8": "F1",
  "12542877-0": "F1",
  "12544276-5": "F1",
  "12544411-3": "F1",
  "12544421-0": "F1",
  "12544671-K": "F1",
  "12545111-K": "F1",
  "12545160-8": "F1",
  "12545312-0": "F1",
  "12545463-1": "F1",
  "12545558-1": "F1",
  "12546003-8": "F1",
  "12546090-9": "F1",
  "12546244-8": "F1",
  "12549573-7": "F1",
  "12555711-2": "F1",
  "12555722-8": "F1",
  "12555775-9": "F1",
  "12556094-6": "F1",
  "12556305-8": "F1",
  "12556496-8": "F1",
  "12556752-5": "F1",
  "12556844-0": "F1",
  "12557077-1": "F1",
  "12557186-7": "F1",
  "12557194-8": "F1",
  "12557333-9": "F1",
  "12557533-1": "F1",
  "12557747-4": "F1",
  "12557807-1": "F1",
  "12557965-5": "F1",
  "12558176-5": "F1",
  "12558403-9": "F1",
  "12558447-0": "F1",
  "12558520-5": "F1",
  "12558621-K": "F1",
  "12558631-7": "F1",
  "12558702-K": "F1",
  "12558707-0": "F1",
  "12559111-6": "F1",
  "12559249-K": "F1",
  "12559477-8": "F1",
  "12559854-4": "F1",
  "12559939-7": "F1",
  "12560101-4": "F1",
  "12560187-1": "F1",
  "12561357-8": "F1",
  "12561652-6": "F1",
  "12561823-5": "F1",
  "12562022-1": "F1",
  "12563607-1": "F1",
  "12564201-2": "F2",
  "12564563-1": "F1",
  "12564661-1": "F1",
  "12565333-2": "F2",
  "12565417-7": "F1",
  "12565819-9": "F1",
  "12565828-8": "F1",
  "12573314-K": "F1",
  "12573315-8": "F1",
  "12573618-1": "F1",
  "12580871-9": "F1",
  "12584084-1": "F1",
  "12586859-2": "F1",
  "12587716-8": "F1",
  "12588923-9": "F1",
  "12588999-9": "F1",
  "12589834-3": "F1",
  "12589897-1": "F1",
  "12590286-3": "F1",
  "12591651-1": "F1",
  "12591982-0": "F2",
  "12594423-K": "F1",
  "12604481-K": "F1",
  "12606298-2": "F1",
  "12632246-1": "F1",
  "12632266-6": "F1",
  "12633342-0": "F1",
  "12634895-9": "F1",
  "12644187-8": "F1",
  "12647395-8": "F1",
  "12648364-3": "F1",
  "12649627-3": "F1",
  "12657193-3": "F1",
  "12662933-8": "F1",
  "12664045-5": "F1",
  "12667666-2": "F1",
  "12671366-5": "F1",
  "12671619-2": "F1",
  "12676372-7": "F1",
  "12678923-8": "F1",
  "12679276-K": "F1",
  "12682313-4": "F1",
  "12683622-8": "F1",
  "12689045-1": "F1",
  "12690746-K": "F1",
  "12690873-3": "F1",
  "12691649-3": "F1",
  "12691684-1": "F1",
  "12691861-5": "F1",
  "12691865-8": "F1",
  "12692498-4": "F1",
  "12692607-3": "F1",
  "12692710-K": "F1",
  "12692881-5": "F1",
  "12693342-8": "F1",
  "12694108-0": "F1",
  "12694533-7": "F1",
  "12694576-0": "F1",
  "12694680-5": "F1",
  "12695052-7": "F1",
  "12695281-3": "F1",
  "12700597-4": "F1",
  "12700760-8": "F2",
  "12705204-2": "F2",
  "12705862-8": "F2",
  "12705875-K": "F2",
  "12706179-3": "F2",
  "12706186-6": "F2",
  "12706268-4": "F1",
  "12706274-9": "F2",
  "12707781-9": "F1",
  "12708025-9": "F1",
  "12708242-1": "F1",
  "12708557-9": "F1",
  "12708684-2": "F1",
  "12708773-3": "F1",
  "12708953-1": "F1",
  "12709114-5": "F1",
  "12709427-6": "F1",
  "12709593-0": "F1",
  "12709739-9": "F2",
  "12709931-6": "F1",
  "12710194-9": "F1",
  "12710236-8": "F1",
  "12710594-4": "F2",
  "12710998-2": "F1",
  "12711223-1": "F1",
  "12723194-K": "F2",
  "12725581-4": "F1",
  "12725831-7": "F1",
  "12725928-3": "F1",
  "12726132-6": "F1",
  "12726315-9": "F1",
  "12726557-7": "F1",
  "12726759-6": "F1",
  "12726794-4": "F1",
  "12727014-7": "F1",
  "12727352-9": "F1",
  "12727647-1": "F1",
  "12727653-6": "F1",
  "12727971-3": "F1",
  "12731583-3": "F1",
  "12732317-8": "F1",
  "12732844-7": "F1",
  "12732866-8": "F1",
  "12733061-1": "F1",
  "12733083-2": "F1",
  "12733166-9": "F1",
  "12733174-K": "F1",
  "12733726-8": "F1",
  "12734362-4": "F1",
  "12734379-9": "F1",
  "12734583-K": "F1",
  "12734920-7": "F1",
  "12735067-1": "F1",
  "12735581-9": "F2",
  "12735676-9": "F1",
  "12735718-8": "F2",
  "12736461-3": "F2",
  "12736675-6": "F2",
  "12736792-2": "F1",
  "12736848-1": "F2",
  "12737112-1": "F1",
  "12737263-2": "F1",
  "12737915-7": "F2",
  "12738550-5": "F1",
  "12738665-K": "F1",
  "12738718-4": "F1",
  "12738870-9": "F1",
  "12738932-2": "F1",
  "12739451-2": "F1",
  "12739748-1": "F1",
  "12740122-5": "F1",
  "12740990-0": "F1",
  "12741144-1": "F1",
  "12741351-7": "F1",
  "12741460-2": "F1",
  "12741611-7": "F1",
  "12741747-4": "F1",
  "12741967-1": "F1",
  "12742008-4": "F1",
  "12742062-9": "F1",
  "12742082-3": "F1",
  "12742357-1": "F1",
  "12742585-K": "F1",
  "12742679-1": "F1",
  "12742749-6": "F1",
  "12742892-1": "F1",
  "12742902-2": "F1",
  "12742970-7": "F1",
  "12743032-2": "F1",
  "12743085-3": "F1",
  "12743105-1": "F1",
  "12743369-0": "F1",
  "12744014-K": "F1",
  "12744794-2": "F1",
  "12745023-4": "F1",
  "12745977-0": "F1",
  "12749741-9": "F1",
  "12749837-7": "F1",
  "12749903-9": "F1",
  "12750542-K": "F1",
  "12750595-0": "F1",
  "12750910-7": "F1",
  "12751231-0": "F1",
  "12756038-2": "F1",
  "12757122-8": "F1",
  "12758706-K": "F1",
  "12765693-2": "F1",
  "12766340-8": "F1",
  "12766483-8": "F1",
  "12766580-K": "F1",
  "12766803-5": "F1",
  "12766862-0": "F1",
  "12767672-0": "F1",
  "12767745-K": "F1",
  "12767837-5": "F1",
  "12767838-3": "F1",
  "12767851-0": "F1",
  "12767923-1": "F1",
  "12768388-3": "F1",
  "12768465-0": "F1",
  "12768513-4": "F1",
  "12768619-K": "F1",
  "12768982-2": "F1",
  "12769025-1": "F1",
  "12769201-7": "F1",
  "12769671-3": "F1",
  "12769875-9": "F1",
  "12772128-9": "F1",
  "12772142-4": "F1",
  "12775649-K": "F1",
  "12778696-8": "F1",
  "12779317-4": "F1",
  "12780184-3": "F1",
  "12780521-0": "F1",
  "12780614-4": "F1",
  "12780640-3": "F1",
  "12780985-2": "F1",
  "12781175-K": "F1",
  "12781203-9": "F1",
  "12781355-8": "F1",
  "12781684-0": "F1",
  "12781690-5": "F1",
  "12782199-2": "F1",
  "12782417-7": "F1",
  "12782437-1": "F1",
  "12782487-8": "F1",
  "12782555-6": "F1",
  "12782821-0": "F1",
  "12783544-6": "F1",
  "12783793-7": "F1",
  "12783958-1": "F1",
  "12784132-2": "F1",
  "12784343-0": "F1",
  "12784382-1": "F1",
  "12784517-4": "F1",
  "12785058-5": "F1",
  "12785518-8": "F1",
  "12785672-9": "F1",
  "12786151-K": "F1",
  "12786231-1": "F1",
  "12786937-5": "F1",
  "12787248-1": "F1",
  "12787454-9": "F1",
  "12787531-6": "F1",
  "12787547-2": "F1",
  "12788782-9": "F1",
  "12788914-7": "F1",
  "12789223-7": "F1",
  "12792112-1": "F1",
  "12792178-4": "F1",
  "12792267-5": "F1",
  "12792577-1": "F1",
  "12792911-4": "F1",
  "12793331-6": "F1",
  "12793359-6": "F1",
  "12793457-6": "F1",
  "12793573-4": "F1",
  "12793615-3": "F1",
  "12793760-5": "F1",
  "12794008-8": "F1",
  "12794104-1": "F1",
  "12794187-4": "F1",
  "12794552-7": "F1",
  "12796109-3": "F1",
  "12812101-3": "F1",
  "12813729-7": "F1",
  "12814044-1": "F1",
  "12828686-1": "F1",
  "12828960-7": "F1",
  "12830030-9": "F1",
  "12830239-5": "F1",
  "12830284-0": "F1",
  "12848497-3": "F1",
  "12854687-1": "F1",
  "12856211-7": "F1",
  "12857406-9": "F1",
  "12860495-2": "F1",
  "12864793-7": "F1",
  "12865386-4": "F1",
  "12869669-5": "F1",
  "12870775-1": "F1",
  "12871709-9": "F1",
  "12878208-7": "F2",
  "12885570-K": "F1",
  "12886650-7": "F1",
  "12887197-7": "F1",
  "12889357-1": "F1",
  "12895130-K": "F1",
  "12896480-0": "F2",
  "12897845-3": "F1",
  "12910336-1": "F1",
  "12911540-8": "F1",
  "12911698-6": "F1",
  "12912476-8": "F1",
  "12912838-0": "F1",
  "12912933-6": "F1",
  "12913020-2": "F1",
  "12913440-2": "F1",
  "12913603-0": "F1",
  "12913740-1": "F1",
  "12913754-1": "F1",
  "12913962-5": "F1",
  "12914723-7": "F1",
  "12915938-3": "F1",
  "12925309-6": "F1",
  "12925385-1": "F1",
  "12927141-8": "F2",
  "12927183-3": "F1",
  "12927249-K": "F1",
  "12927402-6": "F2",
  "12927465-4": "F2",
  "12928365-3": "F1",
  "12930773-0": "F1",
  "12931275-0": "F1",
  "12931287-4": "F1",
  "12932358-2": "F1",
  "12934424-5": "F1",
  "12961272-K": "F1",
  "12962223-7": "F1",
  "12962495-7": "F1",
  "12962764-6": "F1",
  "12963831-1": "F1",
  "12964364-1": "F1",
  "12964518-0": "F1",
  "12965401-5": "F1",
  "12965519-4": "F1",
  "12965589-5": "F1",
  "12966010-4": "F1",
  "12966477-0": "F1",
  "12966636-6": "F1",
  "12966796-6": "F1",
  "12970226-5": "F1",
  "12971204-K": "F1",
  "12974293-3": "F2",
  "12974586-K": "F1",
  "12978873-9": "F1",
  "12979955-2": "F1",
  "12980161-1": "F1",
  "12980170-0": "F1",
  "12980244-8": "F1",
  "12980402-5": "F1",
  "12980450-5": "F1",
  "12980467-K": "F1",
  "12980678-8": "F1",
  "12981058-0": "F1",
  "12981301-6": "F1",
  "12981483-7": "F1",
  "12981898-0": "F1",
  "12982060-8": "F1",
  "12982294-5": "F1",
  "12982987-7": "F1",
  "12983079-4": "F1",
  "12983427-7": "F1",
  "12983470-6": "F1",
  "12983790-K": "F1",
  "12983854-K": "F1",
  "12984076-5": "F1",
  "12985410-3": "F2",
  "12986398-6": "F2",
  "12986920-8": "F2",
  "12986936-4": "F2",
  "12987141-5": "F2",
  "12988051-1": "F1",
  "12988231-K": "F1",
  "12988381-2": "F2",
  "12988561-0": "F2",
  "12988576-9": "F1",
  "12989324-9": "F1",
  "12990477-1": "F1",
  "12990600-6": "F1",
  "12990687-1": "F1",
  "12990719-3": "F1",
  "12990975-7": "F1",
  "12991338-K": "F1",
  "12992128-5": "F1",
  "12993803-K": "F1",
  "12994598-2": "F1",
  "12995143-5": "F1",
  "12995238-5": "F1",
  "12995327-6": "F1",
  "12995714-K": "F1",
  "12995774-3": "F1",
  "12995950-9": "F1",
  "12995960-6": "F1",
  "12996034-5": "F1",
  "12996078-7": "F1",
  "12996193-7": "F1",
  "12997076-6": "F2",
  "12998436-8": "F1",
  "12999356-1": "F1",
  "13003301-6": "F1",
  "13003762-3": "F1",
  "13004501-4": "F1",
  "13004564-2": "F1",
  "13004734-3": "F1",
  "13025944-8": "F1",
  "13031076-1": "F1",
  "13031097-4": "F1",
  "13032309-K": "F1",
  "13032404-5": "F1",
  "13034063-6": "F1",
  "13043910-1": "F1",
  "13045621-9": "F1",
  "13046428-9": "F1",
  "13051198-8": "F1",
  "13051341-7": "F1",
  "13053050-8": "F1",
  "13056132-2": "F1",
  "13063107-K": "F1",
  "13075879-7": "F1",
  "13083803-0": "F1",
  "13085069-3": "F1",
  "13085400-1": "F1",
  "13095223-2": "F1",
  "13095909-1": "F1",
  "13096986-0": "F1",
  "13097020-6": "F1",
  "13097200-4": "F1",
  "13097304-3": "F1",
  "13098046-5": "F1",
  "13098320-0": "F1",
  "13099042-8": "F1",
  "13099067-3": "F1",
  "13099168-8": "F1",
  "13099292-7": "F1",
  "13099408-3": "F1",
  "13099521-7": "F1",
  "13099676-0": "F1",
  "13099795-3": "F1",
  "13100093-6": "F1",
  "13100215-7": "F1",
  "13100250-5": "F1",
  "13100739-6": "F1",
  "13100806-6": "F1",
  "13100840-6": "F1",
  "13109272-5": "F1",
  "13111308-0": "F1",
  "13111372-2": "F2",
  "13112200-4": "F1",
  "13112713-8": "F1",
  "13112816-9": "F1",
  "13113050-3": "F2",
  "13113119-4": "F1",
  "13113198-4": "F1",
  "13113202-6": "F1",
  "13114095-9": "F1",
  "13114329-K": "F1",
  "13114610-8": "F1",
  "13115075-K": "F1",
  "13115096-2": "F1",
  "13115391-0": "F1",
  "13115743-6": "F1",
  "13115875-0": "F1",
  "13116032-1": "F1",
  "13116464-5": "F2",
  "13119727-6": "F1",
  "13120125-7": "F1",
  "13122911-9": "F1",
  "13126121-7": "F1",
  "13126273-6": "F1",
  "13138209-K": "F1",
  "13140171-K": "F1",
  "13140172-8": "F1",
  "13140885-4": "F1",
  "13142203-2": "F1",
  "13142719-0": "F1",
  "13143273-9": "F1",
  "13143807-9": "F1",
  "13144315-3": "F1",
  "13144627-6": "F1",
  "13145122-9": "F1",
  "13145128-8": "F1",
  "13145200-4": "F1",
  "13145791-K": "F1",
  "13146086-4": "F1",
  "13146153-4": "F1",
  "13146451-7": "F1",
  "13146667-6": "F1",
  "13147103-3": "F1",
  "13147715-5": "F1",
  "13148023-7": "F1",
  "13148323-6": "F1",
  "13148330-9": "F1",
  "13148332-5": "F1",
  "13148515-8": "F1",
  "13148526-3": "F1",
  "13148561-1": "F1",
  "13148584-0": "F1",
  "13148595-6": "F1",
  "13148607-3": "F1",
  "13148612-K": "F1",
  "13148619-7": "F1",
  "13148858-0": "F1",
  "13148989-7": "F1",
  "13149289-8": "F1",
  "13149296-0": "F1",
  "13149422-K": "F1",
  "13149603-6": "F2",
  "13149776-8": "F1",
  "13150308-3": "F1",
  "13150434-9": "F1",
  "13150437-3": "F1",
  "13150562-0": "F1",
  "13150872-7": "F1",
  "13150991-K": "F1",
  "13151664-9": "F1",
  "13152124-3": "F2",
  "13152171-5": "F2",
  "13152620-2": "F1",
  "13152985-6": "F2",
  "13153120-6": "F2",
  "13153347-0": "F2",
  "13153486-8": "F2",
  "13153607-0": "F1",
  "13153840-5": "F1",
  "13153937-1": "F1",
  "13153972-K": "F1",
  "13154078-7": "F1",
  "13154312-3": "F1",
  "13155034-0": "F1",
  "13156178-4": "F1",
  "13156254-3": "F1",
  "13156498-8": "F1",
  "13156779-0": "F1",
  "13156916-5": "F1",
  "13157359-6": "F1",
  "13157378-2": "F1",
  "13157587-4": "F1",
  "13158042-8": "F1",
  "13159812-2": "F1",
  "13160076-3": "F1",
  "13160329-0": "F1",
  "13160580-3": "F1",
  "13160943-4": "F1",
  "13160966-3": "F1",
  "13160985-K": "F1",
  "13161007-6": "F1",
  "13161536-1": "F1",
  "13161609-0": "F1",
  "13161806-9": "F1",
  "13163470-6": "F1",
  "13165791-9": "F1",
  "13196993-7": "F1",
  "13199863-5": "F1",
  "13200084-0": "F1",
  "13200432-3": "F1",
  "13200933-3": "F1",
  "13201029-3": "F1",
  "13201467-1": "F1",
  "13201509-0": "F1",
  "13201581-3": "F1",
  "13201648-8": "F1",
  "13201676-3": "F1",
  "13202336-0": "F1",
  "13202655-6": "F1",
  "13202672-6": "F1",
  "13202690-4": "F1",
  "13202693-9": "F1",
  "13202852-4": "F1",
  "13203480-K": "F1",
  "13203685-3": "F1",
  "13203689-6": "F1",
  "13203812-0": "F1",
  "13203959-3": "F1",
  "13204018-4": "F1",
  "13204356-6": "F1",
  "13204694-8": "F1",
  "13205361-8": "F2",
  "13206355-9": "F1",
  "13207828-9": "F1",
  "13207834-3": "F1",
  "13207899-8": "F1",
  "13208186-7": "F1",
  "13208285-5": "F1",
  "13208371-1": "F1",
  "13208522-6": "F1",
  "13210248-1": "F1",
  "13210348-8": "F1",
  "13228063-0": "F1",
  "13236352-8": "F1",
  "13245663-1": "F1",
  "13246366-2": "F1",
  "13246539-8": "F1",
  "13249000-7": "F1",
  "13255927-9": "F1",
  "13255946-5": "F1",
  "13257469-3": "F1",
  "13260702-8": "F1",
  "13267364-0": "F1",
  "13268511-8": "F1",
  "13273438-0": "F2",
  "13274028-3": "F1",
  "13278716-6": "F1",
  "13281616-6": "F1",
  "13284340-6": "F1",
  "13285459-9": "F1",
  "13286038-6": "F1",
  "13295365-1": "F2",
  "13299226-6": "F1",
  "13299634-2": "F1",
  "13299665-2": "F1",
  "13299870-1": "F1",
  "13300328-2": "F1",
  "13300928-0": "F1",
  "13301107-2": "F1",
  "13301949-9": "F1",
  "13301966-9": "F1",
  "13302204-K": "F1",
  "13302222-8": "F1",
  "13303182-0": "F1",
  "13303372-6": "F1",
  "13303864-7": "F1",
  "13304191-5": "F1",
  "13304399-3": "F1",
  "13304554-6": "F1",
  "13305412-K": "F1",
  "13310739-8": "F1",
  "13312760-7": "F1",
  "13314385-8": "F2",
  "13314443-9": "F2",
  "13314452-8": "F2",
  "13314475-7": "F2",
  "13314674-1": "F1",
  "13314988-0": "F2",
  "13315001-3": "F1",
  "13315932-0": "F1",
  "13316210-0": "F1",
  "13316755-2": "F1",
  "13317537-7": "F1",
  "13317585-7": "F1",
  "13318242-K": "F1",
  "13318258-6": "F1",
  "13318311-6": "F1",
  "13318495-3": "F1",
  "13322026-7": "F1",
  "13333536-6": "F1",
  "13343560-3": "F1",
  "13343793-2": "F1",
  "13343875-0": "F1",
  "13344683-4": "F1",
  "13344795-4": "F1",
  "13345188-9": "F1",
  "13345245-1": "F1",
  "13345289-3": "F1",
  "13345311-3": "F1",
  "13345786-0": "F1",
  "13346027-6": "F1",
  "13346623-1": "F1",
  "13346718-1": "F1",
  "13346906-0": "F1",
  "13347212-6": "F1",
  "13347416-1": "F1",
  "13347998-8": "F1",
  "13348185-0": "F1",
  "13348377-2": "F1",
  "13348494-9": "F1",
  "13348495-7": "F1",
  "13348514-7": "F1",
  "13348609-7": "F1",
  "13348639-9": "F1",
  "13348687-9": "F1",
  "13348813-8": "F1",
  "13349094-9": "F1",
  "13349462-6": "F1",
  "13349767-6": "F1",
  "13350093-6": "F1",
  "13350184-3": "F1",
  "13350214-9": "F1",
  "13350273-4": "F1",
  "13350312-9": "F1",
  "13350458-3": "F1",
  "13350530-K": "F1",
  "13350535-0": "F1",
  "13350602-0": "F1",
  "13351043-5": "F1",
  "13351232-2": "F1",
  "13351463-5": "F1",
  "13351815-0": "F1",
  "13351874-6": "F1",
  "13352105-4": "F1",
  "13352304-9": "F1",
  "13352405-3": "F1",
  "13352484-3": "F1",
  "13352635-8": "F1",
  "13352753-2": "F1",
  "13352773-7": "F1",
  "13352906-3": "F1",
  "13353614-0": "F1",
  "13354076-8": "F1",
  "13354690-1": "F1",
  "13354905-6": "F1",
  "13355061-5": "F1",
  "13355092-5": "F1",
  "13362554-2": "F1",
  "13363336-7": "F2",
  "13370511-2": "F1",
  "13370667-4": "F1",
  "13370725-5": "F1",
  "13370983-5": "F1",
  "13371058-2": "F1",
  "13372322-6": "F1",
  "13372881-3": "F1",
  "13372967-4": "F1",
  "13372996-8": "F1",
  "13373023-0": "F1",
  "13373695-6": "F1",
  "13374628-5": "F1",
  "13374637-4": "F1",
  "13375165-3": "F1",
  "13375169-6": "F1",
  "13380290-8": "F1",
  "13383467-2": "F1",
  "13383584-9": "F1",
  "13383613-6": "F1",
  "13383758-2": "F1",
  "13383949-6": "F1",
  "13384328-0": "F1",
  "13384550-K": "F1",
  "13385148-8": "F1",
  "13385183-6": "F2",
  "13385274-3": "F1",
  "13385317-0": "F1",
  "13385815-6": "F1",
  "13386043-6": "F1",
  "13386220-K": "F1",
  "13386983-2": "F1",
  "13387025-3": "F1",
  "13387362-7": "F1",
  "13387546-8": "F1",
  "13387602-2": "F1",
  "13388103-4": "F1",
  "13388231-6": "F1",
  "13388368-1": "F1",
  "13388550-1": "F1",
  "13390210-4": "F2",
  "13390264-3": "F1",
  "13390619-3": "F1",
  "13390868-4": "F1",
  "13391148-0": "F1",
  "13391154-5": "F1",
  "13391184-7": "F1",
  "13391220-7": "F1",
  "13391863-9": "F1",
  "13392027-7": "F1",
  "13392257-1": "F1",
  "13392360-8": "F1",
  "13392812-K": "F2",
  "13393374-3": "F1",
  "13393449-9": "F1",
  "13393527-4": "F1",
  "13393679-3": "F1",
  "13393838-9": "F1",
  "13393946-6": "F1",
  "13393974-1": "F1",
  "13394611-K": "F2",
  "13394646-2": "F2",
  "13394860-0": "F1",
  "13394885-6": "F1",
  "13395029-K": "F1",
  "13395153-9": "F1",
  "13395479-1": "F2",
  "13395544-5": "F2",
  "13395965-3": "F1",
  "13396022-8": "F1",
  "13396038-4": "F1",
  "13396143-7": "F1",
  "13396385-5": "F1",
  "13396417-7": "F1",
  "13396492-4": "F1",
  "13397297-8": "F1",
  "13397354-0": "F1",
  "13397564-0": "F1",
  "13397729-5": "F1",
  "13397937-9": "F1",
  "13398209-4": "F1",
  "13398389-9": "F1",
  "13398646-4": "F1",
  "13398759-2": "F1",
  "13398795-9": "F1",
  "13398894-7": "F1",
  "13398940-4": "F1",
  "13399154-9": "F1",
  "13400987-K": "F1",
  "13401521-7": "F1",
  "13401984-0": "F1",
  "13402133-0": "F1",
  "13402186-1": "F1",
  "13402300-7": "F1",
  "13402387-2": "F1",
  "13402510-7": "F1",
  "13402531-K": "F1",
  "13402564-6": "F1",
  "13402844-0": "F1",
  "13402906-4": "F1",
  "13402929-3": "F1",
  "13404523-K": "F1",
  "13417355-6": "F1",
  "13431410-9": "F1",
  "13453894-5": "F1",
  "13460669-K": "F1",
  "13462900-2": "F1",
  "13466512-2": "F1",
  "13468165-9": "F1",
  "13480297-9": "F1",
  "13485158-9": "F1",
  "13486475-3": "F1",
  "13486546-6": "F1",
  "13487643-3": "F1",
  "13487820-7": "F1",
  "13489364-8": "F1",
  "13490302-3": "F1",
  "13495575-9": "F1",
  "13496867-2": "F1",
  "13500783-8": "F1",
  "13501352-8": "F1",
  "13501365-K": "F1",
  "13501382-K": "F1",
  "13501579-2": "F1",
  "13501895-3": "F1",
  "13501951-8": "F1",
  "13502255-1": "F1",
  "13502371-K": "F1",
  "13502520-8": "F1",
  "13502586-0": "F1",
  "13502877-0": "F1",
  "13502913-0": "F1",
  "13503371-5": "F1",
  "13503534-3": "F1",
  "13503708-7": "F1",
  "13504121-1": "F1",
  "13504179-3": "F1",
  "13504295-1": "F1",
  "13504454-7": "F1",
  "13504946-8": "F1",
  "13505411-9": "F1",
  "13505741-K": "F1",
  "13507107-2": "F1",
  "13508313-5": "F1",
  "13511777-3": "F1",
  "13513446-5": "F1",
  "13514624-2": "F2",
  "13514908-K": "F2",
  "13514973-K": "F2",
  "13515048-7": "F1",
  "13515071-1": "F2",
  "13517278-2": "F1",
  "13517889-6": "F1",
  "13518528-0": "F1",
  "13518583-3": "F2",
  "13519260-0": "F2",
  "13519742-4": "F1",
  "13521077-3": "F1",
  "13522888-5": "F1",
  "13545643-8": "F1",
  "13552520-0": "F2",
  "13561149-2": "F1",
  "13561349-5": "F1",
  "13561531-5": "F1",
  "13561588-9": "F1",
  "13561875-6": "F1",
  "13562218-4": "F1",
  "13562348-2": "F1",
  "13563241-4": "F1",
  "13568305-1": "F1",
  "13568813-4": "F1",
  "13568840-1": "F1",
  "13568921-1": "F1",
  "13569002-3": "F1",
  "13569038-4": "F1",
  "13569832-6": "F1",
  "13570019-3": "F1",
  "13570163-7": "F1",
  "13570371-0": "F1",
  "13570931-K": "F1",
  "13571308-2": "F1",
  "13571358-9": "F1",
  "13571607-3": "F1",
  "13571734-7": "F1",
  "13571755-K": "F1",
  "13571764-9": "F1",
  "13572225-1": "F1",
  "13572350-9": "F1",
  "13572638-9": "F1",
  "13572714-8": "F1",
  "13572736-9": "F1",
  "13573065-3": "F1",
  "13573115-3": "F1",
  "13573544-2": "F1",
  "13573766-6": "F1",
  "13574219-8": "F1",
  "13575681-4": "F1",
  "13575702-0": "F1",
  "13577049-3": "F1",
  "13578704-3": "F1",
  "13578812-0": "F1",
  "13579299-3": "F1",
  "13579306-K": "F1",
  "13579503-8": "F1",
  "13579533-K": "F1",
  "13579553-4": "F1",
  "13581350-8": "F1",
  "13581369-9": "F1",
  "13581410-5": "F1",
  "13581804-6": "F2",
  "13582068-7": "F2",
  "13582091-1": "F1",
  "13582384-8": "F1",
  "13582442-9": "F1",
  "13582443-7": "F1",
  "13582465-8": "F1",
  "13583151-4": "F1",
  "13583363-0": "F1",
  "13583459-9": "F1",
  "13583920-5": "F1",
  "13583977-9": "F1",
  "13584018-1": "F1",
  "13584036-K": "F1",
  "13584056-4": "F1",
  "13584115-3": "F1",
  "13584301-6": "F1",
  "13584379-2": "F1",
  "13585387-9": "F1",
  "13586006-9": "F1",
  "13587821-9": "F1",
  "13588463-4": "F1",
  "13588723-4": "F1",
  "13588759-5": "F1",
  "13592185-8": "F1",
  "13596312-7": "F1",
  "13596353-4": "F1",
  "13596416-6": "F1",
  "13596439-5": "F1",
  "13596455-7": "F1",
  "13596736-K": "F1",
  "13597713-6": "F1",
  "13597744-6": "F1",
  "13597831-0": "F1",
  "13598051-K": "F1",
  "13598224-5": "F1",
  "13598501-5": "F1",
  "13604289-0": "F1",
  "13604992-5": "F1",
  "13605109-1": "F1",
  "13605498-8": "F1",
  "13605605-0": "F1",
  "13606078-3": "F1",
  "13606389-8": "F1",
  "13606441-K": "F1",
  "13606462-2": "F1",
  "13606495-9": "F1",
  "13606542-4": "F1",
  "13606676-5": "F1",
  "13606815-6": "F1",
  "13607145-9": "F1",
  "13607228-5": "F1",
  "13607340-0": "F2",
  "13607457-1": "F1",
  "13607664-7": "F1",
  "13607907-7": "F1",
  "13607908-5": "F1",
  "13608554-9": "F1",
  "13608862-9": "F1",
  "13608928-5": "F1",
  "13609851-9": "F1",
  "13610740-2": "F1",
  "13610810-7": "F1",
  "13611231-7": "F1",
  "13611655-K": "F1",
  "13611854-4": "F1",
  "13612577-K": "F1",
  "13613047-1": "F1",
  "13613287-3": "F1",
  "13613579-1": "F1",
  "13614302-6": "F1",
  "13614364-6": "F1",
  "13614430-8": "F1",
  "13614543-6": "F1",
  "13614669-6": "F1",
  "13615750-7": "F1",
  "13615814-7": "F1",
  "13615833-3": "F1",
  "13615867-8": "F1",
  "13615924-0": "F1",
  "13615975-5": "F1",
  "13616066-4": "F1",
  "13616379-5": "F1",
  "13616387-6": "F1",
  "13616394-9": "F1",
  "13616957-2": "F1",
  "13620019-4": "F1",
  "13620098-4": "F1",
  "13620736-9": "F1",
  "13625331-K": "F1",
  "13626000-6": "F1",
  "13626003-0": "F1",
  "13626020-0": "F1",
  "13626142-8": "F1",
  "13626366-8": "F1",
  "13626466-4": "F1",
  "13626482-6": "F1",
  "13626555-5": "F1",
  "13626968-2": "F1",
  "13627052-4": "F1",
  "13627063-K": "F1",
  "13627115-6": "F1",
  "13627790-1": "F1",
  "13627923-8": "F1",
  "13627956-4": "F1",
  "13627965-3": "F1",
  "13627968-8": "F1",
  "13627980-7": "F1",
  "13628003-1": "F1",
  "13628046-5": "F1",
  "13628412-6": "F1",
  "13628564-5": "F1",
  "13628591-2": "F1",
  "13629153-K": "F1",
  "13629243-9": "F1",
  "13629408-3": "F1",
  "13629452-0": "F1",
  "13629747-3": "F1",
  "13630204-3": "F2",
  "13630249-3": "F2",
  "13630301-5": "F1",
  "13630483-6": "F2",
  "13630551-4": "F2",
  "13630647-2": "F2",
  "13630696-0": "F1",
  "13630759-2": "F2",
  "13630881-5": "F1",
  "13630886-6": "F1",
  "13630987-0": "F2",
  "13631005-4": "F2",
  "13631182-4": "F1",
  "13631671-0": "F1",
  "13631727-K": "F1",
  "13631940-K": "F1",
  "13632140-4": "F1",
  "13632219-2": "F1",
  "13636558-4": "F1",
  "13640174-2": "F1",
  "13655364-K": "F2",
  "13658653-K": "F1",
  "13661982-9": "F2",
  "13664032-1": "F1",
  "13664561-7": "F1",
  "13667662-8": "F1",
  "13674529-8": "F1",
  "13679471-K": "F1",
  "13679856-1": "F1",
  "13681480-K": "F1",
  "13683564-5": "F1",
  "13683633-1": "F1",
  "13689546-K": "F1",
  "13691325-5": "F1",
  "13691326-3": "F1",
  "13691881-8": "F1",
  "13692930-5": "F1",
  "13694500-9": "F1",
  "13701289-8": "F1",
  "13702419-5": "F1",
  "13704202-9": "F1",
  "13708097-4": "F1",
  "13711361-9": "F1",
  "13712090-9": "F1",
  "13712472-6": "F1",
  "13717102-3": "F1",
  "13717310-7": "F1",
  "13717481-2": "F1",
  "13717890-7": "F1",
  "13717938-5": "F1",
  "13718142-8": "F1",
  "13718228-9": "F1",
  "13718419-2": "F1",
  "13718441-9": "F1",
  "13718665-9": "F1",
  "13718888-0": "F1",
  "13719232-2": "F1",
  "13719566-6": "F1",
  "13719730-8": "F1",
  "13720291-3": "F1",
  "13720612-9": "F1",
  "13721186-6": "F1",
  "13721290-0": "F1",
  "13721309-5": "F1",
  "13721386-9": "F1",
  "13721737-6": "F1",
  "13722389-9": "F1",
  "13722759-2": "F1",
  "13724154-4": "F1",
  "13726903-1": "F1",
  "13729343-9": "F2",
  "13730759-6": "F1",
  "13730773-1": "F1",
  "13731026-0": "F1",
  "13731160-7": "F1",
  "13731291-3": "F1",
  "13731728-1": "F1",
  "13732105-K": "F1",
  "13732225-0": "F2",
  "13732873-9": "F1",
  "13733028-8": "F1",
  "13733066-0": "F1",
  "13733571-9": "F1",
  "13758843-9": "F1",
  "13763059-1": "F1",
  "13771326-8": "F1",
  "13775954-3": "F1",
  "13777220-5": "F1",
  "13777619-7": "F1",
  "13777906-4": "F1",
  "13778128-K": "F1",
  "13778349-5": "F1",
  "13778452-1": "F1",
  "13778497-1": "F1",
  "13778749-0": "F1",
  "13778752-0": "F1",
  "13779407-1": "F1",
  "13779525-6": "F1",
  "13779615-5": "F1",
  "13780194-9": "F1",
  "13780455-7": "F1",
  "13780687-8": "F1",
  "13780694-0": "F1",
  "13781084-0": "F1",
  "13781506-0": "F1",
  "13781649-0": "F1",
  "13781798-5": "F1",
  "13781836-1": "F1",
  "13781838-8": "F1",
  "13782005-6": "F1",
  "13782016-1": "F1",
  "13782697-6": "F1",
  "13782990-8": "F1",
  "13783189-9": "F1",
  "13783249-6": "F1",
  "13783402-2": "F1",
  "13784467-2": "F1",
  "13784658-6": "F1",
  "13785716-2": "F1",
  "13785894-0": "F1",
  "13785915-7": "F1",
  "13786175-5": "F1",
  "13786249-2": "F1",
  "13786416-9": "F1",
  "13786812-1": "F1",
  "13786823-7": "F1",
  "13787149-1": "F1",
  "13789179-4": "F1",
  "13790098-K": "F1",
  "13790121-8": "F1",
  "13790654-6": "F1",
  "13790895-6": "F1",
  "13790950-2": "F1",
  "13791005-5": "F1",
  "13791046-2": "F1",
  "13791205-8": "F1",
  "13791932-K": "F1",
  "13792572-9": "F1",
  "13792577-K": "F1",
  "13796209-8": "F1",
  "13797187-9": "F1",
  "13797737-0": "F1",
  "13797776-1": "F1",
  "13799024-5": "F1",
  "13799819-K": "F1",
  "13799841-6": "F1",
  "13800034-6": "F1",
  "13800173-3": "F1",
  "13800705-7": "F1",
  "13801029-5": "F1",
  "13801532-7": "F1",
  "13802144-0": "F1",
  "13802188-2": "F1",
  "13802400-8": "F1",
  "13802441-5": "F1",
  "13802520-9": "F1",
  "13802562-4": "F1",
  "13802729-5": "F1",
  "13802737-6": "F1",
  "13802815-1": "F1",
  "13802982-4": "F1",
  "13803419-4": "F1",
  "13803679-0": "F1",
  "13803705-3": "F1",
  "13803729-0": "F1",
  "13803803-3": "F1",
  "13803926-9": "F1",
  "13804382-7": "F1",
  "13804398-3": "F1",
  "13804462-9": "F1",
  "13804878-0": "F1",
  "13806045-4": "F1",
  "13806141-8": "F1",
  "13806163-9": "F1",
  "13806240-6": "F1",
  "13806286-4": "F1",
  "13806400-K": "F1",
  "13806756-4": "F1",
  "13806967-2": "F1",
  "13807116-2": "F1",
  "13807508-7": "F2",
  "13807845-0": "F2",
  "13807972-4": "F2",
  "13808424-8": "F2",
  "13808786-7": "F1",
  "13809105-8": "F1",
  "13809235-6": "F1",
  "13809632-7": "F1",
  "13809728-5": "F2",
  "13809837-0": "F2",
  "13809890-7": "F2",
  "13810624-1": "F1",
  "13810729-9": "F1",
  "13810731-0": "F1",
  "13810851-1": "F1",
  "13810858-9": "F1",
  "13810943-7": "F1",
  "13810965-8": "F1",
  "13811301-9": "F1",
  "13811576-3": "F1",
  "13811605-0": "F1",
  "13811621-2": "F1",
  "13811795-2": "F1",
  "13811862-2": "F1",
  "13811886-K": "F1",
  "13812075-9": "F1",
  "13812417-7": "F1",
  "13812504-1": "F2",
  "13813238-2": "F1",
  "13813416-4": "F1",
  "13813724-4": "F1",
  "13814234-5": "F1",
  "13814359-7": "F1",
  "13814660-K": "F1",
  "13814666-9": "F1",
  "13814863-7": "F1",
  "13815013-5": "F1",
  "13815035-6": "F1",
  "13815072-0": "F1",
  "13815410-6": "F1",
  "13815712-1": "F1",
  "13818070-0": "F1",
  "13818646-6": "F1",
  "13819047-1": "F1",
  "13819117-6": "F1",
  "13819296-2": "F1",
  "13819464-7": "F1",
  "13819958-4": "F1",
  "13820243-7": "F1",
  "13820516-9": "F1",
  "13832985-2": "F1",
  "13833963-7": "F1",
  "13834087-2": "F1",
  "13842368-9": "F1",
  "13842421-9": "F1",
  "13843126-6": "F1",
  "13843512-1": "F1",
  "13843559-8": "F1",
  "13843630-6": "F1",
  "13844159-8": "F1",
  "13844534-8": "F1",
  "13845005-8": "F1",
  "13845198-4": "F1",
  "13845973-K": "F1",
  "13848518-8": "F1",
  "13852128-1": "F1",
  "13853058-2": "F1",
  "13853383-2": "F1",
  "13853540-1": "F1",
  "13853716-1": "F1",
  "13853721-8": "F1",
  "13854038-3": "F1",
  "13856678-1": "F1",
  "13856793-1": "F1",
  "13857073-8": "F1",
  "13857453-9": "F1",
  "13857717-1": "F1",
  "13857959-K": "F1",
  "13858216-7": "F1",
  "13858430-5": "F1",
  "13861380-1": "F1",
  "13861552-9": "F1",
  "13861558-8": "F1",
  "13863748-4": "F1",
  "13865594-6": "F1",
  "13882169-2": "F1",
  "13883558-8": "F1",
  "13883565-0": "F1",
  "13886570-3": "F2",
  "13896277-6": "F2",
  "13896537-6": "F1",
  "13907451-3": "F1",
  "13913610-1": "F1",
  "13914888-6": "F1",
  "13915471-1": "F1",
  "13920119-1": "F1",
  "13920342-9": "F1",
  "13933607-0": "F1",
  "13933640-2": "F1",
  "13934706-4": "F1",
  "13936228-4": "F1",
  "13936530-5": "F1",
  "13941264-8": "F1",
  "13941323-7": "F2",
  "13942036-5": "F1",
  "13944146-K": "F1",
  "13945125-2": "F1",
  "13945217-8": "F1",
  "13945388-3": "F1",
  "13945604-1": "F1",
  "13945900-8": "F1",
  "13947055-9": "F1",
  "13948300-6": "F1",
  "13948357-K": "F1",
  "13948384-7": "F1",
  "13948659-5": "F1",
  "13949649-3": "F1",
  "13949669-8": "F1",
  "13950039-3": "F1",
  "13950207-8": "F1",
  "13950352-K": "F1",
  "13960294-3": "F1",
  "13960683-3": "F1",
  "13960923-9": "F1",
  "13961448-8": "F1",
  "13962130-1": "F1",
  "13962478-5": "F1",
  "13962892-6": "F1",
  "13962971-K": "F1",
  "13963057-2": "F1",
  "13964699-1": "F1",
  "13965244-4": "F1",
  "13965364-5": "F1",
  "13965447-1": "F1",
  "13966627-5": "F1",
  "13998267-3": "F1",
  "14002288-8": "F1",
  "14004854-2": "F1",
  "14005773-8": "F1",
  "14005951-K": "F1",
  "14006233-2": "F2",
  "14008167-1": "F1",
  "14009967-8": "F1",
  "14010748-4": "F1",
  "14011260-7": "F1",
  "14011429-4": "F1",
  "14011932-6": "F1",
  "14012062-6": "F1",
  "14012105-3": "F1",
  "14012163-0": "F1",
  "14012318-8": "F1",
  "14012461-3": "F1",
  "14012474-5": "F1",
  "14012563-6": "F1",
  "14012730-2": "F1",
  "14012747-7": "F1",
  "14012777-9": "F1",
  "14012923-2": "F1",
  "14012942-9": "F1",
  "14013264-0": "F1",
  "14013281-0": "F1",
  "14013394-9": "F1",
  "14013946-7": "F1",
  "14013965-3": "F1",
  "14013987-4": "F1",
  "14014123-2": "F1",
  "14014400-2": "F1",
  "14014632-3": "F1",
  "14014636-6": "F1",
  "14014688-9": "F1",
  "14014712-5": "F1",
  "14014916-0": "F1",
  "14014942-K": "F1",
  "14015430-K": "F1",
  "14015431-8": "F1",
  "14015762-7": "F1",
  "14015938-7": "F1",
  "14015971-9": "F1",
  "14016210-8": "F1",
  "14016999-4": "F1",
  "14017098-4": "F1",
  "14017562-5": "F1",
  "14018338-5": "F1",
  "14018428-4": "F1",
  "14018429-2": "F1",
  "14019006-3": "F1",
  "14021305-5": "F1",
  "14021865-0": "F1",
  "14021870-7": "F1",
  "14022025-6": "F1",
  "14022610-6": "F1",
  "14022683-1": "F1",
  "14022973-3": "F1",
  "14023097-9": "F1",
  "14023213-0": "F1",
  "14023263-7": "F1",
  "14029555-8": "F1",
  "14029597-3": "F1",
  "14030555-3": "F1",
  "14030948-6": "F1",
  "14031128-6": "F1",
  "14031282-7": "F1",
  "14031370-K": "F1",
  "14031396-3": "F1",
  "14031483-8": "F1",
  "14031852-3": "F1",
  "14031861-2": "F1",
  "14032186-9": "F1",
  "14032314-4": "F1",
  "14032444-2": "F1",
  "14032450-7": "F1",
  "14032572-4": "F1",
  "14033108-2": "F2",
  "14033306-9": "F2",
  "14033373-5": "F2",
  "14033460-K": "F2",
  "14033671-8": "F1",
  "14033801-K": "F1",
  "14033875-3": "F1",
  "14033959-8": "F1",
  "14034366-8": "F1",
  "14034397-8": "F1",
  "14034872-4": "F1",
  "14034973-9": "F1",
  "14035274-8": "F1",
  "14035443-0": "F1",
  "14035717-0": "F1",
  "14035803-7": "F1",
  "14037342-7": "F1",
  "14037496-2": "F1",
  "14037509-8": "F1",
  "14037955-7": "F1",
  "14047535-1": "F1",
  "14047728-1": "F1",
  "14048122-K": "F1",
  "14048143-2": "F1",
  "14048237-4": "F1",
  "14048777-5": "F1",
  "14048785-6": "F1",
  "14049371-6": "F1",
  "14049504-2": "F1",
  "14049989-7": "F1",
  "14050619-2": "F1",
  "14050624-9": "F1",
  "14050968-K": "F1",
  "14051208-7": "F1",
  "14051377-6": "F1",
  "14051584-1": "F1",
  "14052019-5": "F1",
  "14052145-0": "F1",
  "14052161-2": "F1",
  "14052662-2": "F1",
  "14052910-9": "F1",
  "14052926-5": "F1",
  "14053111-1": "F1",
  "14053829-9": "F1",
  "14054045-5": "F1",
  "14054640-2": "F1",
  "14054686-0": "F1",
  "14054945-2": "F1",
  "14055217-8": "F1",
  "14055314-K": "F1",
  "14055565-7": "F1",
  "14056354-4": "F1",
  "14056621-7": "F1",
  "14056654-3": "F1",
  "14062134-K": "F1",
  "14063058-6": "F1",
  "14064842-6": "F1",
  "14064971-6": "F1",
  "14065202-4": "F1",
  "14065241-5": "F1",
  "14065252-0": "F1",
  "14065719-0": "F1",
  "14065725-5": "F1",
  "14066681-5": "F1",
  "14066770-6": "F1",
  "14067035-9": "F1",
  "14068514-3": "F1",
  "14068715-4": "F1",
  "14069124-0": "F1",
  "14069749-4": "F1",
  "14070041-K": "F1",
  "14070407-5": "F1",
  "14070452-0": "F1",
  "14070631-0": "F1",
  "14070685-K": "F1",
  "14070728-7": "F1",
  "14070771-6": "F1",
  "14070821-6": "F1",
  "14071044-K": "F1",
  "14071196-9": "F1",
  "14071214-0": "F1",
  "14071268-K": "F1",
  "14071302-3": "F1",
  "14071724-K": "F1",
  "14071748-7": "F1",
  "14071851-3": "F1",
  "14072092-5": "F1",
  "14072141-7": "F1",
  "14072305-3": "F1",
  "14072419-K": "F1",
  "14072468-8": "F1",
  "14072544-7": "F1",
  "14072546-3": "F1",
  "14072840-3": "F1",
  "14073105-6": "F2",
  "14073267-2": "F1",
  "14073355-5": "F1",
  "14073751-8": "F2",
  "14073963-4": "F2",
  "14073982-0": "F2",
  "14074843-9": "F2",
  "14075188-K": "F2",
  "14075232-0": "F2",
  "14075320-3": "F2",
  "14075321-1": "F2",
  "14075617-2": "F1",
  "14075662-8": "F1",
  "14076519-8": "F1",
  "14076551-1": "F2",
  "14077093-0": "F2",
  "14077211-9": "F2",
  "14077660-2": "F1",
  "14077756-0": "F1",
  "14077958-K": "F1",
  "14078422-2": "F1",
  "14078434-6": "F1",
  "14078729-9": "F1",
  "14079356-6": "F1",
  "14079430-9": "F1",
  "14079613-1": "F1",
  "14079680-8": "F1",
  "14080094-5": "F1",
  "14080200-K": "F1",
  "14080209-3": "F1",
  "14080343-K": "F1",
  "14080374-K": "F1",
  "14081008-8": "F1",
  "14081650-7": "F1",
  "14083986-8": "F1",
  "14084298-2": "F1",
  "14084574-4": "F1",
  "14084595-7": "F1",
  "14084757-7": "F1",
  "14084804-2": "F1",
  "14084806-9": "F1",
  "14084809-3": "F1",
  "14084871-9": "F1",
  "14085480-8": "F1",
  "14089843-0": "F1",
  "14094573-0": "F1",
  "14095190-0": "F1",
  "14095738-0": "F1",
  "14096024-1": "F1",
  "14096031-4": "F1",
  "14116851-7": "F1",
  "14124714-K": "F1",
  "14125050-7": "F1",
  "14128980-2": "F1",
  "14129609-4": "F1",
  "14133391-7": "F2",
  "14134017-4": "F1",
  "14135191-5": "F1",
  "14140195-5": "F1",
  "14156898-1": "F1",
  "14157141-9": "F1",
  "14157671-2": "F1",
  "14158332-8": "F1",
  "14159010-3": "F1",
  "14159623-3": "F1",
  "14161316-2": "F1",
  "14162085-1": "F1",
  "14162390-7": "F1",
  "14164282-0": "F1",
  "14172048-1": "F1",
  "14173122-K": "F1",
  "14177890-0": "F1",
  "14179998-3": "F1",
  "14180680-7": "F1",
  "14182518-6": "F1",
  "14188777-7": "F1",
  "14192229-7": "F1",
  "14194466-5": "F1",
  "14197276-6": "F1",
  "14199890-0": "F1",
  "14200482-8": "F1",
  "14200582-4": "F1",
  "14200618-9": "F1",
  "14200661-8": "F1",
  "14200730-4": "F1",
  "14201243-K": "F1",
  "14201537-4": "F1",
  "14202083-1": "F1",
  "14202391-1": "F1",
  "14202833-6": "F1",
  "14203128-0": "F1",
  "14203212-0": "F1",
  "14203608-8": "F1",
  "14203932-K": "F1",
  "14204035-2": "F1",
  "14204534-6": "F1",
  "14204639-3": "F1",
  "14204738-1": "F1",
  "14204761-6": "F1",
  "14204919-8": "F2",
  "14204924-4": "F1",
  "14205216-4": "F1",
  "14205237-7": "F1",
  "14205447-7": "F1",
  "14205452-3": "F1",
  "14205559-7": "F1",
  "14205824-3": "F1",
  "14214422-0": "F1",
  "14215179-0": "F1",
  "14215385-8": "F2",
  "14216417-5": "F2",
  "14216676-3": "F2",
  "14216840-5": "F1",
  "14216847-2": "F1",
  "14216983-5": "F1",
  "14217031-0": "F1",
  "14217207-0": "F1",
  "14217328-K": "F1",
  "14217632-7": "F1",
  "14217859-1": "F1",
  "14219875-4": "F1",
  "14220252-2": "F1",
  "14220909-8": "F1",
  "14221176-9": "F1",
  "14221799-6": "F1",
  "14224647-3": "F1",
  "14224975-8": "F1",
  "14230142-3": "F1",
  "14231397-9": "F1",
  "14231937-3": "F1",
  "14232121-1": "F1",
  "14233780-0": "F2",
  "14235093-9": "F1",
  "14238876-6": "F1",
  "14240799-K": "F1",
  "14242313-8": "F1",
  "14242344-8": "F1",
  "14242390-1": "F1",
  "14244500-K": "F1",
  "14244817-3": "F2",
  "14245216-2": "F1",
  "14245393-2": "F1",
  "14247582-0": "F1",
  "14247824-2": "F1",
  "14248229-0": "F1",
  "14248475-7": "F1",
  "14248555-9": "F1",
  "14248735-7": "F1",
  "14248773-K": "F1",
  "14248803-5": "F1",
  "14249245-8": "F1",
  "14249492-2": "F1",
  "14249638-0": "F1",
  "14250434-0": "F1",
  "14250753-6": "F1",
  "14250867-2": "F1",
  "14250954-7": "F1",
  "14254237-4": "F1",
  "14255086-5": "F1",
  "14255562-K": "F1",
  "14256852-7": "F1",
  "14260538-4": "F1",
  "14261569-K": "F1",
  "14262008-1": "F1",
  "14262131-2": "F1",
  "14262142-8": "F1",
  "14262357-9": "F1",
  "14262869-4": "F1",
  "14263272-1": "F2",
  "14263351-5": "F2",
  "14263394-9": "F2",
  "14265636-1": "F1",
  "14268863-8": "F1",
  "14269538-3": "F1",
  "14274155-5": "F1",
  "14274379-5": "F1",
  "14274416-3": "F1",
  "14280333-K": "F1",
  "14280377-1": "F1",
  "14280609-6": "F1",
  "14282365-9": "F1",
  "14283244-5": "F2",
  "14283632-7": "F1",
  "14283744-7": "F1",
  "14283747-1": "F1",
  "14283984-9": "F1",
  "14284421-4": "F1",
  "14284498-2": "F1",
  "14284948-8": "F1",
  "14284981-K": "F1",
  "14285006-0": "F1",
  "14285459-7": "F1",
  "14285736-7": "F1",
  "14285784-7": "F1",
  "14286023-6": "F1",
  "14286337-5": "F1",
  "14286345-6": "F1",
  "14286407-K": "F1",
  "14286533-5": "F1",
  "14287088-6": "F1",
  "14287376-1": "F1",
  "14287543-8": "F1",
  "14288031-8": "F1",
  "14288077-6": "F1",
  "14288094-6": "F1",
  "14288173-K": "F1",
  "14288675-8": "F1",
  "14288712-6": "F1",
  "14288907-2": "F1",
  "14289381-9": "F1",
  "14289773-3": "F1",
  "14290273-7": "F1",
  "14290926-K": "F1",
  "14290944-8": "F1",
  "14291011-K": "F1",
  "14295216-5": "F1",
  "14295319-6": "F1",
  "14296314-0": "F1",
  "14296383-3": "F1",
  "14297219-0": "F1",
  "14297266-2": "F1",
  "14297451-7": "F1",
  "14297563-7": "F1",
  "14298208-0": "F1",
  "14298534-9": "F1",
  "14298839-9": "F1",
  "14298874-7": "F1",
  "14299183-7": "F1",
  "14300904-1": "F1",
  "14300943-2": "F1",
  "14300945-9": "F1",
  "14302833-K": "F1",
  "14303150-0": "F1",
  "14304727-K": "F1",
  "14305970-7": "F1",
  "14306394-1": "F1",
  "14306809-9": "F1",
  "14307593-1": "F1",
  "14307809-4": "F1",
  "14307895-7": "F1",
  "14311179-2": "F1",
  "14311381-7": "F1",
  "14311565-8": "F1",
  "14316979-0": "F1",
  "14317138-8": "F1",
  "14317376-3": "F1",
  "14322179-2": "F1",
  "14322283-7": "F1",
  "14322444-9": "F1",
  "14322849-5": "F1",
  "14324254-4": "F1",
  "14324688-4": "F1",
  "14325126-8": "F1",
  "14325172-1": "F1",
  "14325775-4": "F1",
  "14325907-2": "F1",
  "14326304-5": "F1",
  "14326583-8": "F1",
  "14327253-2": "F1",
  "14327417-9": "F1",
  "14327809-3": "F1",
  "14328622-3": "F1",
  "14329159-6": "F1",
  "14329202-9": "F1",
  "14329485-4": "F1",
  "14329530-3": "F1",
  "14329918-K": "F1",
  "14330061-7": "F1",
  "14330081-1": "F1",
  "14330368-3": "F1",
  "14330526-0": "F1",
  "14331102-3": "F1",
  "14331582-7": "F1",
  "14331845-1": "F1",
  "14332106-1": "F1",
  "14332302-1": "F1",
  "14332527-K": "F1",
  "14334389-8": "F1",
  "14335653-1": "F1",
  "14335996-4": "F1",
  "14336508-5": "F1",
  "14337102-6": "F1",
  "14337353-3": "F1",
  "14337380-0": "F1",
  "14337714-8": "F1",
  "14337964-7": "F1",
  "14337975-2": "F1",
  "14337980-9": "F1",
  "14338002-5": "F1",
  "14338104-8": "F1",
  "14338416-0": "F1",
  "14341584-8": "F1",
  "14343625-K": "F1",
  "14344062-1": "F1",
  "14344217-9": "F1",
  "14345077-5": "F1",
  "14345664-1": "F1",
  "14348497-1": "F1",
  "14348817-9": "F1",
  "14348987-6": "F1",
  "14349140-4": "F1",
  "14349271-0": "F1",
  "14349351-2": "F1",
  "14349440-3": "F1",
  "14349454-3": "F1",
  "14350069-1": "F1",
  "14350091-8": "F1",
  "14350244-9": "F1",
  "14350293-7": "F1",
  "14350477-8": "F1",
  "14350669-K": "F1",
  "14351039-5": "F1",
  "14351245-2": "F1",
  "14351352-1": "F1",
  "14351453-6": "F1",
  "14351638-5": "F1",
  "14352250-4": "F1",
  "14356609-9": "F1",
  "14356958-6": "F1",
  "14363391-8": "F2",
  "14366593-3": "F1",
  "14368915-8": "F1",
  "14368978-6": "F1",
  "14370179-4": "F1",
  "14373744-6": "F1",
  "14375362-K": "F1",
  "14380802-5": "F1",
  "14381392-4": "F1",
  "14384243-6": "F1",
  "14386669-6": "F2",
  "14388330-2": "F1",
  "14389295-6": "F1",
  "14389317-0": "F1",
  "14389391-K": "F1",
  "14389411-8": "F1",
  "14393762-3": "F1",
  "14397781-1": "F1",
  "14397971-7": "F1",
  "14398285-8": "F1",
  "14398459-1": "F1",
  "14398522-9": "F1",
  "14398735-3": "F1",
  "14398863-5": "F1",
  "14398877-5": "F1",
  "14403136-9": "F1",
  "14405212-9": "F1",
  "14405441-5": "F1",
  "14405470-9": "F1",
  "14406799-1": "F1",
  "14407593-5": "F1",
  "14408177-3": "F1",
  "14410807-8": "F1",
  "14410902-3": "F1",
  "14411691-7": "F2",
  "14411863-4": "F1",
  "14412542-8": "F1",
  "14413255-6": "F1",
  "14414167-9": "F1",
  "14414547-K": "F1",
  "14416221-8": "F1",
  "14416231-5": "F1",
  "14417280-9": "F1",
  "14418296-0": "F1",
  "14418345-2": "F1",
  "14420322-4": "F1",
  "14421535-4": "F1",
  "14424420-6": "F1",
  "14425030-3": "F1",
  "14425236-5": "F1",
  "14426000-7": "F1",
  "14426600-5": "F1",
  "14426763-K": "F1",
  "14427368-0": "F1",
  "14428368-6": "F1",
  "14428973-0": "F1",
  "14430361-K": "F1",
  "14431087-K": "F1",
  "14432768-3": "F1",
  "14432779-9": "F1",
  "14435041-3": "F1",
  "14436046-K": "F2",
  "14439584-0": "F1",
  "14440082-8": "F1",
  "14440404-1": "F1",
  "14442499-9": "F1",
  "14444028-5": "F1",
  "14444721-2": "F1",
  "14445487-1": "F1",
  "14445703-K": "F1",
  "14446519-9": "F1",
  "14449739-2": "F1",
  "14450064-4": "F1",
  "14450440-2": "F1",
  "14450869-6": "F2",
  "14451141-7": "F1",
  "14451219-7": "F1",
  "14451292-8": "F1",
  "14451750-4": "F1",
  "14453811-0": "F1",
  "14455039-0": "F1",
  "14455418-3": "F1",
  "14455950-9": "F1",
  "14457051-0": "F1",
  "14457318-8": "F1",
  "14457617-9": "F1",
  "14457850-3": "F1",
  "14460627-2": "F1",
  "14463463-2": "F1",
  "14464214-7": "F1",
  "14465425-0": "F2",
  "14466763-8": "F1",
  "14467316-6": "F1",
  "14468073-1": "F1",
  "14468805-8": "F1",
  "14469249-7": "F2",
  "14470618-8": "F1",
  "14470862-8": "F1",
  "14471103-3": "F2",
  "14473413-0": "F1",
  "14473517-K": "F1",
  "14473561-7": "F2",
  "14473655-9": "F1",
  "14474015-7": "F1",
  "14474609-0": "F1",
  "14475368-2": "F1",
  "14475794-7": "F1",
  "14475892-7": "F1",
  "14476361-0": "F1",
  "14477165-6": "F1",
  "14480302-7": "F1",
  "14482647-7": "F1",
  "14483292-2": "F1",
  "14483428-3": "F1",
  "14483895-5": "F1",
  "14484241-3": "F1",
  "14486496-4": "F1",
  "14487248-7": "F1",
  "14487731-4": "F1",
  "14489683-1": "F1",
  "14490806-6": "F1",
  "14490901-1": "F1",
  "14491667-0": "F1",
  "14493415-6": "F1",
  "14494456-9": "F1",
  "14495168-9": "F1",
  "14495475-0": "F1",
  "14496019-K": "F1",
  "14496509-4": "F1",
  "14497405-0": "F1",
  "14497652-5": "F1",
  "14497680-0": "F1",
  "14499261-K": "F1",
  "14501771-8": "F1",
  "14501777-7": "F1",
  "14502087-5": "F1",
  "14502288-6": "F1",
  "14502913-9": "F1",
  "14503771-9": "F1",
  "14503879-0": "F1",
  "14504112-0": "F1",
  "14506312-4": "F1",
  "14506982-3": "F1",
  "14507996-9": "F1",
  "14508167-K": "F1",
  "14508325-7": "F1",
  "14510289-8": "F1",
  "14510467-K": "F1",
  "14510942-6": "F1",
  "14511649-K": "F1",
  "14511777-1": "F1",
  "14511993-6": "F1",
  "14512969-9": "F1",
  "14513086-7": "F1",
  "14513114-6": "F1",
  "14515937-7": "F1",
  "14516286-6": "F1",
  "14517741-3": "F1",
  "14518616-1": "F1",
  "14519053-3": "F1",
  "14519831-3": "F1",
  "14520209-4": "F1",
  "14521687-7": "F1",
  "14522481-0": "F1",
  "14522674-0": "F1",
  "14522838-7": "F1",
  "14523053-5": "F1",
  "14523330-5": "F1",
  "14523705-K": "F1",
  "14523818-8": "F2",
  "14524724-1": "F1",
  "14525275-K": "F1",
  "14525441-8": "F1",
  "14526103-1": "F1",
  "14528424-4": "F1",
  "14528912-2": "F1",
  "14529708-7": "F1",
  "14529893-8": "F1",
  "14529942-K": "F1",
  "14529960-8": "F1",
  "14530816-K": "F1",
  "14531157-8": "F1",
  "14531625-1": "F2",
  "14532065-8": "F1",
  "14533229-K": "F2",
  "14534926-5": "F2",
  "14536774-3": "F1",
  "14537078-7": "F1",
  "14537399-9": "F1",
  "14538302-1": "F1",
  "14538400-1": "F1",
  "14538806-6": "F1",
  "14540374-K": "F1",
  "14540935-7": "F1",
  "14542297-3": "F1",
  "14543048-8": "F1",
  "14544226-5": "F1",
  "14546887-6": "F1",
  "14547602-K": "F2",
  "14548887-7": "F1",
  "14549276-9": "F1",
  "14551934-9": "F1",
  "14552444-K": "F1",
  "14552542-K": "F1",
  "14552663-9": "F1",
  "14552697-3": "F1",
  "14552702-3": "F1",
  "14554324-K": "F2",
  "14554547-1": "F1",
  "14556778-5": "F1",
  "14557920-1": "F1",
  "14558009-9": "F1",
  "14558591-0": "F1",
  "14559474-K": "F1",
  "14560044-8": "F1",
  "14561203-9": "F1",
  "14561210-1": "F1",
  "14562966-7": "F1",
  "14563260-9": "F1",
  "14563706-6": "F1",
  "14563929-8": "F1",
  "14564425-9": "F2",
  "14565222-7": "F1",
  "14565833-0": "F1",
  "14566171-4": "F1",
  "14566553-1": "F1",
  "14566979-0": "F1",
  "14568139-1": "F1",
  "14568958-9": "F1",
  "14569336-5": "F2",
  "14569750-6": "F2",
  "14570559-2": "F2",
  "14570567-3": "F1",
  "14571075-8": "F1",
  "14574243-9": "F2",
  "14575752-5": "F1",
  "14577831-K": "F1",
  "14580059-5": "F1",
  "14583367-1": "F1",
  "14583968-8": "F1",
  "14585528-4": "F1",
  "14585628-0": "F1",
  "14586641-3": "F1",
  "14587603-6": "F1",
  "14588473-K": "F1",
  "14590019-0": "F1",
  "14590549-4": "F1",
  "14590906-6": "F1",
  "14591218-0": "F2",
  "14592917-2": "F1",
  "14593442-7": "F2",
  "14594602-6": "F1",
  "14596656-6": "F1",
  "14599115-3": "F1",
  "14601660-K": "F1",
  "14603088-2": "F1",
  "14606159-1": "F1",
  "14607252-6": "F1",
  "14609509-7": "F1",
  "14610331-6": "F1",
  "14611391-5": "F1",
  "14613186-7": "F1",
  "14614214-1": "F1",
  "14614885-9": "F1",
  "14614968-5": "F1",
  "14615307-0": "F1",
  "14617637-2": "F1",
  "14618941-5": "F1",
  "14620290-K": "F1",
  "14621877-6": "F1",
  "14622740-6": "F1",
  "14623399-6": "F1",
  "14624236-7": "F2",
  "14625344-K": "F1",
  "14625893-K": "F1",
  "14626166-3": "F1",
  "14628099-4": "F1",
  "14629208-9": "F1",
  "14699394-K": "F1",
  "14736745-7": "F1",
  "14762340-2": "F1",
  "14901174-9": "F1",
  "14902538-3": "F1",
  "14903206-1": "F2",
  "14905969-5": "F2",
  "14911421-1": "F2",
  "14913898-6": "F1",
  "14914156-1": "F1",
  "14915368-3": "F1",
  "15007087-2": "F1",
  "15044360-1": "F1",
  "15060423-0": "F1",
  "15061801-0": "F1",
  "15067060-8": "F1",
  "15101461-5": "F1",
  "15102864-0": "F1",
  "15102922-1": "F1",
  "15103362-8": "F1",
  "15104177-9": "F1",
  "15104415-8": "F1",
  "15104476-K": "F1",
  "15105240-1": "F1",
  "15106113-3": "F1",
  "15106593-7": "F1",
  "15108644-6": "F1",
  "15108689-6": "F1",
  "15108747-7": "F1",
  "15108769-8": "F1",
  "15108964-K": "F1",
  "15109702-2": "F1",
  "15110235-2": "F1",
  "15110673-0": "F1",
  "15110901-2": "F1",
  "15111011-8": "F1",
  "15111069-K": "F1",
  "15111493-8": "F1",
  "15111728-7": "F1",
  "15111862-3": "F1",
  "15112012-1": "F1",
  "15112356-2": "F1",
  "15112874-2": "F1",
  "15113236-7": "F1",
  "15113781-4": "F1",
  "15113813-6": "F1",
  "15114529-9": "F1",
  "15114780-1": "F1",
  "15114972-3": "F1",
  "15114978-2": "F1",
  "15115164-7": "F1",
  "15115454-9": "F1",
  "15115488-3": "F1",
  "15115549-9": "F1",
  "15115676-2": "F1",
  "15116718-7": "F1",
  "15116945-7": "F1",
  "15117264-4": "F1",
  "15117268-7": "F1",
  "15117640-2": "F1",
  "15117826-K": "F1",
  "15117968-1": "F1",
  "15118048-5": "F1",
  "15118271-2": "F1",
  "15118811-7": "F1",
  "15119014-6": "F1",
  "15119232-7": "F1",
  "15119317-K": "F1",
  "15120009-5": "F1",
  "15120115-6": "F1",
  "15120121-0": "F1",
  "15120494-5": "F1",
  "15120506-2": "F1",
  "15120800-2": "F1",
  "15121272-7": "F1",
  "15121770-2": "F1",
  "15122412-1": "F1",
  "15122443-1": "F1",
  "15124222-7": "F1",
  "15124235-9": "F1",
  "15124266-9": "F1",
  "15124463-7": "F1",
  "15124486-6": "F1",
  "15124829-2": "F1",
  "15124930-2": "F1",
  "15125493-4": "F1",
  "15126594-4": "F1",
  "15126683-5": "F1",
  "15127202-9": "F1",
  "15127364-5": "F1",
  "15127444-7": "F1",
  "15128329-2": "F1",
  "15128372-1": "F1",
  "15128868-5": "F1",
  "15129451-0": "F1",
  "15129559-2": "F1",
  "15129745-5": "F1",
  "15129847-8": "F1",
  "15130265-3": "F1",
  "15130458-3": "F1",
  "15130600-4": "F1",
  "15130698-5": "F1",
  "15131354-K": "F1",
  "15131411-2": "F1",
  "15131780-4": "F1",
  "15131896-7": "F1",
  "15132053-8": "F1",
  "15132080-5": "F1",
  "15132696-K": "F1",
  "15132863-6": "F1",
  "15132907-1": "F1",
  "15133790-2": "F1",
  "15134102-0": "F1",
  "15134122-5": "F1",
  "15135578-1": "F1",
  "15136352-0": "F1",
  "15136850-6": "F1",
  "15137268-6": "F1",
  "15137901-K": "F1",
  "15137915-K": "F1",
  "15137985-0": "F1",
  "15138391-2": "F1",
  "15138585-0": "F1",
  "15138854-K": "F1",
  "15139129-K": "F1",
  "15139609-7": "F1",
  "15139920-7": "F1",
  "15142538-0": "F1",
  "15144288-9": "F1",
  "15144513-6": "F1",
  "15145302-3": "F1",
  "15145694-4": "F1",
  "15146023-2": "F1",
  "15146703-2": "F1",
  "15147888-3": "F1",
  "15148352-6": "F1",
  "15148910-9": "F1",
  "15151800-1": "F1",
  "15152930-5": "F1",
  "15153270-5": "F1",
  "15153396-5": "F1",
  "15153477-5": "F1",
  "15154299-9": "F1",
  "15156276-0": "F1",
  "15156762-2": "F1",
  "15156892-0": "F1",
  "15157053-4": "F1",
  "15157167-0": "F1",
  "15157308-8": "F1",
  "15167108-K": "F1",
  "15167125-K": "F1",
  "15167542-5": "F1",
  "15168004-6": "F1",
  "15169458-6": "F1",
  "15178897-1": "F1",
  "15183981-9": "F2",
  "15190639-7": "F1",
  "15191201-K": "F1",
  "15193344-0": "F1",
  "15194432-9": "F1",
  "15194443-4": "F1",
  "15194831-6": "F1",
  "15195134-1": "F1",
  "15195137-6": "F1",
  "15195918-0": "F1",
  "15196048-0": "F1",
  "15196238-6": "F1",
  "15196315-3": "F1",
  "15196462-1": "F1",
  "15196465-6": "F1",
  "15196598-9": "F1",
  "15196787-6": "F1",
  "15196985-2": "F1",
  "15197164-4": "F1",
  "15197590-9": "F1",
  "15197879-7": "F1",
  "15198410-K": "F1",
  "15198636-6": "F1",
  "15198870-9": "F1",
  "15198906-3": "F1",
  "15199457-1": "F1",
  "15199486-5": "F1",
  "15199806-2": "F1",
  "15199847-K": "F1",
  "15200391-9": "F1",
  "15201373-6": "F1",
  "15201682-4": "F1",
  "15201695-6": "F1",
  "15201794-4": "F1",
  "15202672-2": "F1",
  "15202924-1": "F1",
  "15203185-8": "F1",
  "15203379-6": "F1",
  "15203922-0": "F1",
  "15204013-K": "F1",
  "15204127-6": "F1",
  "15204557-3": "F1",
  "15204606-5": "F1",
  "15204631-6": "F1",
  "15205122-0": "F1",
  "15205874-8": "F1",
  "15206275-3": "F1",
  "15206317-2": "F1",
  "15206844-1": "F1",
  "15207022-5": "F1",
  "15207234-1": "F1",
  "15207585-5": "F1",
  "15207818-8": "F1",
  "15207872-2": "F1",
  "15208745-4": "F1",
  "15208846-9": "F1",
  "15209233-4": "F1",
  "15209258-K": "F1",
  "15209259-8": "F1",
  "15209268-7": "F1",
  "15209381-0": "F1",
  "15209516-3": "F1",
  "15209877-4": "F1",
  "15209895-2": "F1",
  "15210249-6": "F1",
  "15210437-5": "F1",
  "15210526-6": "F1",
  "15210533-9": "F1",
  "15210627-0": "F1",
  "15210697-1": "F1",
  "15210752-8": "F1",
  "15210798-6": "F1",
  "15211082-0": "F1",
  "15211121-5": "F1",
  "15211777-9": "F1",
  "15211823-6": "F1",
  "15211984-4": "F1",
  "15212058-3": "F1",
  "15212144-K": "F1",
  "15212453-8": "F1",
  "15212500-3": "F1",
  "15213923-3": "F1",
  "15213959-4": "F1",
  "15214119-K": "F2",
  "15214621-3": "F1",
  "15214723-6": "F1",
  "15214840-2": "F1",
  "15214880-1": "F1",
  "15218244-9": "F1",
  "15226084-9": "F1",
  "15226187-K": "F1",
  "15226523-9": "F1",
  "15226906-4": "F1",
  "15226916-1": "F1",
  "15227858-6": "F2",
  "15227891-8": "F2",
  "15228269-9": "F2",
  "15228290-7": "F2",
  "15228363-6": "F2",
  "15229010-1": "F2",
  "15230389-0": "F1",
  "15230932-5": "F2",
  "15231352-7": "F2",
  "15231414-0": "F1",
  "15231564-3": "F2",
  "15231583-K": "F1",
  "15231844-8": "F2",
  "15231891-K": "F2",
  "15232107-4": "F2",
  "15232128-7": "F2",
  "15232155-4": "F2",
  "15232541-K": "F1",
  "15233042-1": "F2",
  "15233137-1": "F2",
  "15233465-6": "F2",
  "15233477-K": "F2",
  "15233741-8": "F2",
  "15234016-8": "F2",
  "15234211-K": "F2",
  "15234299-3": "F2",
  "15234438-4": "F1",
  "15234638-7": "F2",
  "15234848-7": "F2",
  "15235010-4": "F2",
  "15235558-0": "F2",
  "15236799-6": "F1",
  "15236846-1": "F1",
  "15236874-7": "F1",
  "15236939-5": "F1",
  "15236951-4": "F1",
  "15236960-3": "F1",
  "15237212-4": "F1",
  "15237260-4": "F1",
  "15237494-1": "F1",
  "15237518-2": "F1",
  "15237603-0": "F1",
  "15237852-1": "F1",
  "15238699-0": "F1",
  "15239473-K": "F1",
  "15239804-2": "F1",
  "15240109-4": "F1",
  "15240352-6": "F1",
  "15240404-2": "F1",
  "15240435-2": "F1",
  "15240472-7": "F1",
  "15240624-K": "F1",
  "15240681-9": "F1",
  "15240779-3": "F1",
  "15241078-6": "F1",
  "15241760-8": "F1",
  "15241830-2": "F1",
  "15242025-0": "F1",
  "15242482-5": "F1",
  "15242693-3": "F2",
  "15242980-0": "F1",
  "15244725-6": "F1",
  "15245692-1": "F2",
  "15245855-K": "F2",
  "15245869-K": "F2",
  "15245961-0": "F2",
  "15246826-1": "F2",
  "15246870-9": "F2",
  "15248562-K": "F1",
  "15249569-2": "F1",
  "15249807-1": "F1",
  "15249994-9": "F1",
  "15250045-9": "F1",
  "15250068-8": "F1",
  "15250331-8": "F1",
  "15250619-8": "F1",
  "15250705-4": "F1",
  "15251225-2": "F1",
  "15251296-1": "F1",
  "15251342-9": "F1",
  "15251434-4": "F1",
  "15251435-2": "F1",
  "15251486-7": "F1",
  "15252059-K": "F1",
  "15252064-6": "F1",
  "15252074-3": "F1",
  "15252446-3": "F1",
  "15252466-8": "F1",
  "15253099-4": "F1",
  "15253168-0": "F1",
  "15253531-7": "F1",
  "15253532-5": "F1",
  "15253731-K": "F1",
  "15253795-6": "F1",
  "15253796-4": "F1",
  "15253872-3": "F1",
  "15254138-4": "F1",
  "15254186-4": "F1",
  "15254233-K": "F1",
  "15254398-0": "F1",
  "15254541-K": "F1",
  "15254598-3": "F1",
  "15254652-1": "F1",
  "15254989-K": "F1",
  "15255011-1": "F1",
  "15255245-9": "F1",
  "15255342-0": "F1",
  "15255606-3": "F1",
  "15255658-6": "F1",
  "15255892-9": "F1",
  "15255962-3": "F1",
  "15255977-1": "F1",
  "15256128-8": "F1",
  "15256768-5": "F1",
  "15257052-K": "F1",
  "15257134-8": "F1",
  "15258203-K": "F1",
  "15258337-0": "F1",
  "15258433-4": "F1",
  "15258889-5": "F1",
  "15258890-9": "F1",
  "15260354-1": "F1",
  "15264978-9": "F1",
  "15265119-8": "F1",
  "15265938-5": "F1",
  "15266472-9": "F1",
  "15266476-1": "F1",
  "15268007-4": "F1",
  "15268309-K": "F1",
  "15268676-5": "F1",
  "15269498-9": "F1",
  "15269711-2": "F1",
  "15269736-8": "F1",
  "15269781-3": "F1",
  "15269816-K": "F1",
  "15270313-9": "F1",
  "15271209-K": "F1",
  "15271369-K": "F1",
  "15276641-6": "F1",
  "15283540-K": "F1",
  "15283965-0": "F1",
  "15293016-K": "F1",
  "15293178-6": "F1",
  "15294812-3": "F1",
  "15302441-3": "F1",
  "15322610-5": "F1",
  "15322611-3": "F1",
  "15324758-7": "F1",
  "15326395-7": "F1",
  "15327208-5": "F1",
  "15329519-0": "F1",
  "15329941-2": "F2",
  "15330812-8": "F1",
  "15331960-K": "F1",
  "15342363-6": "F1",
  "15346211-9": "F1",
  "15347804-K": "F1",
  "15348642-5": "F1",
  "15350536-5": "F1",
  "15353929-4": "F1",
  "15354605-3": "F2",
  "15354661-4": "F1",
  "15356409-4": "F1",
  "15356878-2": "F1",
  "15357993-8": "F1",
  "15360454-1": "F1",
  "15361676-0": "F1",
  "15367526-0": "F1",
  "15373646-4": "F1",
  "15385944-2": "F1",
  "15389314-4": "F1",
  "15392465-1": "F1",
  "15393603-K": "F1",
  "15397028-9": "F1",
  "15400830-6": "F1",
  "15401353-9": "F1",
  "15403172-3": "F1",
  "15409056-8": "F1",
  "15412761-5": "F1",
  "15414381-5": "F1",
  "15418402-3": "F1",
  "15420037-1": "F1",
  "15420689-2": "F1",
  "15427181-3": "F1",
  "15428583-0": "F1",
  "15429847-9": "F1",
  "15432581-6": "F1",
  "15439214-9": "F1",
  "15441987-K": "F1",
  "15442728-7": "F1",
  "15443987-0": "F1",
  "15451315-9": "F1",
  "15460371-9": "F1",
  "15464568-3": "F1",
  "15465838-6": "F1",
  "15470165-6": "F1",
  "15470279-2": "F1",
  "15472335-8": "F1",
  "15475088-6": "F1",
  "15476848-3": "F1",
  "15480551-6": "F1",
  "15486483-0": "F1",
  "15487591-3": "F1",
  "15487661-8": "F1",
  "15487965-K": "F1",
  "15488310-K": "F1",
  "15488468-8": "F1",
  "15489911-1": "F2",
  "15492464-7": "F1",
  "15492916-9": "F1",
  "15493126-0": "F1",
  "15494909-7": "F1",
  "15495570-4": "F1",
  "15496334-0": "F1",
  "15496695-1": "F2",
  "15496817-2": "F1",
  "15497164-5": "F1",
  "15497279-K": "F1",
  "15497362-1": "F1",
  "15497537-3": "F1",
  "15497836-4": "F1",
  "15498187-K": "F1",
  "15498204-3": "F1",
  "15498728-2": "F1",
  "15498792-4": "F1",
  "15499988-4": "F1",
  "15500560-2": "F1",
  "15502030-K": "F1",
  "15502162-4": "F1",
  "15502200-0": "F1",
  "15502736-3": "F1",
  "15503460-2": "F1",
  "15503461-0": "F1",
  "15503462-9": "F1",
  "15503540-4": "F1",
  "15503820-9": "F1",
  "15504152-8": "F1",
  "15506507-9": "F1",
  "15507582-1": "F2",
  "15507597-K": "F1",
  "15507657-7": "F2",
  "15507728-K": "F2",
  "15507748-4": "F2",
  "15508083-3": "F2",
  "15510773-1": "F1",
  "15512968-9": "F1",
  "15516601-0": "F1",
  "15517108-1": "F2",
  "15520673-K": "F1",
  "15523313-3": "F1",
  "15523475-K": "F1",
  "15524604-9": "F1",
  "15524786-K": "F1",
  "15525576-5": "F1",
  "15525615-K": "F1",
  "15525791-1": "F1",
  "15526102-1": "F1",
  "15526293-1": "F1",
  "15526521-3": "F1",
  "15526685-6": "F1",
  "15526863-8": "F1",
  "15527585-5": "F1",
  "15527620-7": "F1",
  "15529284-9": "F2",
  "15529796-4": "F1",
  "15531773-6": "F1",
  "15532307-8": "F1",
  "15532477-5": "F1",
  "15537586-8": "F2",
  "15540338-1": "F1",
  "15540594-5": "F1",
  "15540631-3": "F1",
  "15540884-7": "F1",
  "15542339-0": "F1",
  "15542620-9": "F1",
  "15544559-9": "F1",
  "15545222-6": "F1",
  "15547999-K": "F1",
  "15549973-7": "F1",
  "15550790-K": "F2",
  "15551540-6": "F1",
  "15552295-K": "F1",
  "15552379-4": "F1",
  "15552799-4": "F1",
  "15552814-1": "F1",
  "15552943-1": "F1",
  "15553214-9": "F1",
  "15553543-1": "F1",
  "15553545-8": "F1",
  "15553843-0": "F1",
  "15553912-7": "F1",
  "15554030-3": "F1",
  "15554067-2": "F1",
  "15554194-6": "F1",
  "15554229-2": "F1",
  "15554415-5": "F1",
  "15554551-8": "F1",
  "15561224-K": "F2",
  "15561820-5": "F2",
  "15561890-6": "F1",
  "15561937-6": "F1",
  "15561938-4": "F1",
  "15562181-8": "F2",
  "15562242-3": "F1",
  "15562401-9": "F1",
  "15562949-5": "F2",
  "15563195-3": "F1",
  "15568752-5": "F1",
  "15570605-8": "F1",
  "15571069-1": "F1",
  "15576908-4": "F1",
  "15577344-8": "F1",
  "15577670-6": "F2",
  "15578899-2": "F1",
  "15579504-2": "F1",
  "15579532-8": "F1",
  "15579551-4": "F1",
  "15580330-4": "F2",
  "15583713-6": "F1",
  "15583988-0": "F1",
  "15584414-0": "F1",
  "15585041-8": "F1",
  "15585286-0": "F1",
  "15586521-0": "F1",
  "15586705-1": "F1",
  "15591566-8": "F1",
  "15596711-0": "F1",
  "15597772-8": "F1",
  "15599469-K": "F1",
  "15599589-0": "F1",
  "15599727-3": "F1",
  "15600273-9": "F2",
  "15600578-9": "F1",
  "15601470-2": "F1",
  "15601494-K": "F1",
  "15603091-0": "F1",
  "15603134-8": "F1",
  "15608312-7": "F1",
  "15612219-K": "F1",
  "15612624-1": "F1",
  "15616567-0": "F1",
  "15622245-3": "F1",
  "15624079-6": "F1",
  "15624597-6": "F1",
  "15624907-6": "F1",
  "15624949-1": "F1",
  "15625552-1": "F1",
  "15625936-5": "F1",
  "15626374-5": "F1",
  "15626525-K": "F1",
  "15626706-6": "F1",
  "15626789-9": "F1",
  "15626804-6": "F1",
  "15627286-8": "F1",
  "15627725-8": "F1",
  "15627793-2": "F1",
  "15627839-4": "F1",
  "15627961-7": "F1",
  "15628334-7": "F1",
  "15628339-8": "F1",
  "15628828-4": "F1",
  "15628905-1": "F1",
  "15628922-1": "F1",
  "15629891-3": "F1",
  "15630136-1": "F1",
  "15630146-9": "F1",
  "15630639-8": "F1",
  "15631190-1": "F1",
  "15631360-2": "F1",
  "15631373-4": "F1",
  "15631549-4": "F1",
  "15631742-K": "F1",
  "15631932-5": "F1",
  "15632163-K": "F1",
  "15632314-4": "F1",
  "15632398-5": "F1",
  "15632587-2": "F1",
  "15646467-8": "F1",
  "15646645-K": "F2",
  "15651175-7": "F1",
  "15651251-6": "F1",
  "15652029-2": "F1",
  "15652792-0": "F1",
  "15653097-2": "F1",
  "15653143-K": "F1",
  "15653535-4": "F1",
  "15653847-7": "F1",
  "15654344-6": "F1",
  "15654812-K": "F1",
  "15655264-K": "F1",
  "15655577-0": "F1",
  "15656020-0": "F1",
  "15656356-0": "F2",
  "15656934-8": "F1",
  "15657081-8": "F1",
  "15657769-3": "F1",
  "15657884-3": "F1",
  "15658401-0": "F1",
  "15658521-1": "F1",
  "15659357-5": "F1",
  "15659686-8": "F1",
  "15659775-9": "F1",
  "15661241-3": "F1",
  "15664408-0": "F1",
  "15666216-K": "F1",
  "15667330-7": "F1",
  "15672202-2": "F1",
  "15672204-9": "F1",
  "15675369-6": "F1",
  "15675372-6": "F1",
  "15675550-8": "F1",
  "15675896-5": "F1",
  "15676061-7": "F1",
  "15676185-0": "F1",
  "15677502-9": "F1",
  "15681946-8": "F2",
  "15682010-5": "F2",
  "15683558-7": "F1",
  "15688145-7": "F1",
  "15689670-5": "F1",
  "15696803-K": "F1",
  "15696831-5": "F1",
  "15696972-9": "F1",
  "15697210-K": "F1",
  "15698466-3": "F1",
  "15699031-0": "F1",
  "15699895-8": "F1",
  "15704150-9": "F1",
  "15704342-0": "F1",
  "15704527-K": "F1",
  "15704539-3": "F1",
  "15705346-9": "F1",
  "15705423-6": "F1",
  "15705925-4": "F1",
  "15705931-9": "F1",
  "15705986-6": "F1",
  "15706241-7": "F1",
  "15709965-5": "F1",
  "15713847-2": "F1",
  "15713888-K": "F1",
  "15722108-6": "F1",
  "15722220-1": "F1",
  "15723966-K": "F1",
  "15724684-4": "F2",
  "15726796-5": "F1",
  "15727194-6": "F1",
  "15728594-7": "F1",
  "15728952-7": "F1",
  "15729385-0": "F1",
  "15731035-6": "F1",
  "15731083-6": "F1",
  "15731195-6": "F1",
  "15736668-8": "F2",
  "15737033-2": "F1",
  "15737918-6": "F1",
  "15737981-K": "F1",
  "15738227-6": "F1",
  "15738440-6": "F1",
  "15738576-3": "F1",
  "15738610-7": "F1",
  "15738919-K": "F1",
  "15739060-0": "F1",
  "15739452-5": "F1",
  "15743172-2": "F1",
  "15743266-4": "F1",
  "15745017-4": "F1",
  "15745159-6": "F1",
  "15746939-8": "F1",
  "15747139-2": "F1",
  "15747184-8": "F1",
  "15748513-K": "F1",
  "15759879-1": "F1",
  "15760138-5": "F1",
  "15760142-3": "F1",
  "15772963-2": "F1",
  "15774239-6": "F1",
  "15774328-7": "F1",
  "15774438-0": "F1",
  "15780798-6": "F1",
  "15784117-3": "F2",
  "15788656-8": "F1",
  "15790772-7": "F1",
  "15795005-3": "F1",
  "15795152-1": "F1",
  "15798153-6": "F2",
  "15800256-6": "F1",
  "15802812-3": "F1",
  "15803364-K": "F1",
  "15803472-7": "F1",
  "15803951-6": "F1",
  "15804846-9": "F1",
  "15805045-5": "F1",
  "15805197-4": "F1",
  "15807028-6": "F1",
  "15810330-3": "F1",
  "15810387-7": "F1",
  "15810573-K": "F1",
  "15810886-0": "F1",
  "15811161-6": "F1",
  "15815352-1": "F1",
  "15815412-9": "F1",
  "15823977-9": "F1",
  "15826130-8": "F1",
  "15826369-6": "F1",
  "15826625-3": "F1",
  "15826779-9": "F1",
  "15832265-K": "F2",
  "15834454-8": "F1",
  "15834744-K": "F1",
  "15834954-K": "F1",
  "15844741-K": "F1",
  "15844876-9": "F1",
  "15845687-7": "F1",
  "15845812-8": "F1",
  "15845924-8": "F1",
  "15846212-5": "F2",
  "15846502-7": "F2",
  "15847109-4": "F1",
  "15849705-0": "F1",
  "15852549-6": "F1",
  "15853705-2": "F1",
  "15856000-3": "F1",
  "15864280-8": "F1",
  "15864307-3": "F1",
  "15864423-1": "F1",
  "15864562-9": "F1",
  "15864765-6": "F1",
  "15865245-5": "F1",
  "15868263-K": "F2",
  "15868403-9": "F2",
  "15871309-8": "F1",
  "15880053-5": "F1",
  "15880211-2": "F1",
  "15880244-9": "F1",
  "15880418-2": "F1",
  "15880529-4": "F1",
  "15881202-9": "F1",
  "15882033-1": "F1",
  "15882324-1": "F1",
  "15882509-0": "F1",
  "15882604-6": "F1",
  "15882740-9": "F1",
  "15886695-1": "F1",
  "15888241-8": "F1",
  "15891849-8": "F1",
  "15896675-1": "F1",
  "15896976-9": "F1",
  "15897010-4": "F1",
  "15897074-0": "F1",
  "15897169-0": "F1",
  "15897267-0": "F1",
  "15897301-4": "F1",
  "15897399-5": "F1",
  "15897590-4": "F1",
  "15897917-9": "F1",
  "15899632-4": "F1",
  "15902842-9": "F1",
  "15902938-7": "F1",
  "15906838-2": "F1",
  "15907376-9": "F1",
  "15910425-7": "F1",
  "15910462-1": "F1",
  "15910570-9": "F1",
  "15910604-7": "F1",
  "15910781-7": "F1",
  "15915141-7": "F1",
  "15915151-4": "F1",
  "15915436-K": "F1",
  "15915533-1": "F1",
  "15915823-3": "F1",
  "15915860-8": "F1",
  "15915861-6": "F1",
  "15916070-K": "F1",
  "15916208-7": "F1",
  "15918873-6": "F1",
  "15920153-8": "F1",
  "15920348-4": "F1",
  "15921000-6": "F1",
  "15922213-6": "F1",
  "15922532-1": "F1",
  "15923929-2": "F1",
  "15926265-0": "F1",
  "15927641-4": "F1",
  "15929698-9": "F1",
  "15935712-0": "F1",
  "15938033-5": "F1",
  "15938087-4": "F1",
  "15938200-1": "F1",
  "15938352-0": "F1",
  "15938542-6": "F1",
  "15940155-3": "F1",
  "15942212-7": "F1",
  "15943040-5": "F1",
  "15943046-4": "F1",
  "15943175-4": "F1",
  "15943250-5": "F1",
  "15943585-7": "F1",
  "15943796-5": "F2",
  "15946044-4": "F1",
  "15948295-2": "F1",
  "15952834-0": "F1",
  "15953164-3": "F1",
  "15953194-5": "F1",
  "15953261-5": "F1",
  "15953415-4": "F1",
  "15953523-1": "F1",
  "15954042-1": "F1",
  "15954087-1": "F1",
  "15955918-1": "F1",
  "15958407-0": "F1",
  "15958596-4": "F1",
  "15961041-1": "F1",
  "15961043-8": "F1",
  "15961064-0": "F1",
  "15961065-9": "F1",
  "15961100-0": "F1",
  "15961416-6": "F1",
  "15964843-5": "F1",
  "15967852-0": "F1",
  "15969814-9": "F2",
  "15971127-7": "F1",
  "15976927-5": "F1",
  "15976984-4": "F1",
  "15977079-6": "F1",
  "15977378-7": "F1",
  "15978155-0": "F2",
  "15978191-7": "F2",
  "15978198-4": "F2",
  "15978242-5": "F1",
  "15978328-6": "F2",
  "15981457-2": "F1",
  "15981497-1": "F2",
  "15982144-7": "F1",
  "15984934-1": "F1",
  "15985293-8": "F1",
  "15985656-9": "F1",
  "15985940-1": "F1",
  "15986296-8": "F2",
  "15986482-0": "F1",
  "15986576-2": "F1",
  "15986906-7": "F1",
  "15987148-7": "F1",
  "15988017-6": "F1",
  "15989355-3": "F1",
  "15989404-5": "F1",
  "15989692-7": "F1",
  "15989696-K": "F1",
  "15989800-8": "F1",
  "15991472-0": "F1",
  "15991577-8": "F1",
  "15991850-5": "F1",
  "15992120-4": "F1",
  "15992160-3": "F1",
  "15992579-K": "F1",
  "15992610-9": "F1",
  "15992963-9": "F1",
  "15993164-1": "F1",
  "15994050-0": "F1",
  "15995168-5": "F1",
  "15995791-8": "F1",
  "15995893-0": "F1",
  "15996096-K": "F1",
  "15998076-6": "F1",
  "15998388-9": "F1",
  "15998761-2": "F1",
  "15998965-8": "F1",
  "15998976-3": "F1",
  "15999008-7": "F1",
  "15999307-8": "F1",
  "16003577-3": "F1",
  "16003578-1": "F1",
  "16003601-K": "F1",
  "16003956-6": "F1",
  "16013948-K": "F1",
  "16021628-K": "F1",
  "16022464-9": "F1",
  "16023192-0": "F1",
  "16023549-7": "F1",
  "16024149-7": "F1",
  "16024335-K": "F1",
  "16024546-8": "F1",
  "16024577-8": "F1",
  "16024785-1": "F1",
  "16024949-8": "F1",
  "16025142-5": "F1",
  "16025337-1": "F1",
  "16028433-1": "F1",
  "16031629-2": "F1",
  "16031730-2": "F1",
  "16031881-3": "F1",
  "16041586-K": "F1",
  "16044547-5": "F1",
  "16045502-0": "F1",
  "16046351-1": "F1",
  "16046581-6": "F1",
  "16046657-K": "F1",
  "16052303-4": "F2",
  "16052604-1": "F1",
  "16057723-1": "F1",
  "16057821-1": "F1",
  "16057949-8": "F1",
  "16060299-6": "F2",
  "16060644-4": "F1",
  "16060954-0": "F1",
  "16061333-5": "F1",
  "16062076-5": "F1",
  "16062656-9": "F1",
  "16063171-6": "F1",
  "16063472-3": "F1",
  "16063985-7": "F1",
  "16064807-4": "F1",
  "16068067-9": "F1",
  "16073785-9": "F1",
  "16076222-5": "F1",
  "16076433-3": "F1",
  "16076599-2": "F1",
  "16079657-K": "F1",
  "16079855-6": "F1",
  "16083971-6": "F1",
  "16090058-K": "F1",
  "16090514-K": "F1",
  "16090595-6": "F1",
  "16101098-7": "F1",
  "16108439-5": "F1",
  "16108819-6": "F1",
  "16108864-1": "F1",
  "16113082-6": "F1",
  "16113128-8": "F1",
  "16113287-K": "F1",
  "16114010-4": "F1",
  "16116327-9": "F1",
  "16117463-7": "F1",
  "16119524-3": "F1",
  "16119709-2": "F1",
  "16120426-9": "F1",
  "16120442-0": "F1",
  "16121148-6": "F1",
  "16122982-2": "F1",
  "16123580-6": "F1",
  "16124129-6": "F1",
  "16125274-3": "F1",
  "16127536-0": "F1",
  "16128327-4": "F2",
  "16131019-0": "F1",
  "16131747-0": "F1",
  "16143699-2": "F1",
  "16155025-6": "F1",
  "16157939-4": "F1",
  "16157964-5": "F1",
  "16157975-0": "F1",
  "16163737-8": "F1",
  "16163787-4": "F1",
  "16163811-0": "F1",
  "16164192-8": "F1",
  "16164193-6": "F1",
  "16164194-4": "F1",
  "16164334-3": "F1",
  "16164606-7": "F1",
  "16164936-8": "F1",
  "16164984-8": "F1",
  "16165523-6": "F1",
  "16165581-3": "F1",
  "16165664-K": "F1",
  "16165734-4": "F1",
  "16165859-6": "F1",
  "16165943-6": "F1",
  "16165977-0": "F1",
  "16166063-9": "F1",
  "16166139-2": "F1",
  "16167085-5": "F1",
  "16170438-5": "F1",
  "16172388-6": "F1",
  "16177533-9": "F1",
  "16177550-9": "F1",
  "16177728-5": "F1",
  "16177810-9": "F1",
  "16178026-K": "F1",
  "16178427-3": "F1",
  "16179864-9": "F1",
  "16182347-3": "F1",
  "16184618-K": "F2",
  "16184688-0": "F2",
  "16185472-7": "F2",
  "16186359-9": "F1",
  "16186987-2": "F1",
  "16187017-K": "F1",
  "16187275-K": "F1",
  "16189758-2": "F1",
  "16195516-7": "F1",
  "16195555-8": "F1",
  "16195814-K": "F1",
  "16196040-3": "F1",
  "16196778-5": "F1",
  "16196884-6": "F1",
  "16196905-2": "F1",
  "16202246-6": "F1",
  "16202322-5": "F1",
  "16202674-7": "F1",
  "16204010-3": "F1",
  "16204537-7": "F1",
  "16205141-5": "F1",
  "16205666-2": "F1",
  "16205823-1": "F1",
  "16207225-0": "F1",
  "16214983-0": "F1",
  "16215212-2": "F1",
  "16215245-9": "F1",
  "16215398-6": "F1",
  "16216078-8": "F1",
  "16216104-0": "F1",
  "16216198-9": "F1",
  "16219250-7": "F1",
  "16222943-5": "F1",
  "16223453-6": "F1",
  "16223720-9": "F1",
  "16227532-1": "F1",
  "16228513-0": "F1",
  "16231558-7": "F1",
  "16235311-K": "F2",
  "16235330-6": "F2",
  "16235447-7": "F2",
  "16240319-2": "F1",
  "16240360-5": "F1",
  "16242535-8": "F1",
  "16250998-5": "F1",
  "16251092-4": "F1",
  "16251508-K": "F1",
  "16251897-6": "F1",
  "16252406-2": "F1",
  "16252622-7": "F1",
  "16253156-5": "F1",
  "16253582-K": "F1",
  "16253693-1": "F1",
  "16254246-K": "F1",
  "16254736-4": "F1",
  "16255580-4": "F1",
  "16256037-9": "F1",
  "16256229-0": "F1",
  "16257143-5": "F1",
  "16260836-3": "F1",
  "16261025-2": "F1",
  "16261051-1": "F1",
  "16261607-2": "F1",
  "16262834-8": "F1",
  "16263216-7": "F1",
  "16264136-0": "F1",
  "16264177-8": "F1",
  "16264871-3": "F1",
  "16264994-9": "F1",
  "16269478-2": "F1",
  "16269502-9": "F1",
  "16270405-2": "F1",
  "16270531-8": "F1",
  "16270714-0": "F1",
  "16270891-0": "F1",
  "16271135-0": "F1",
  "16273650-7": "F1",
  "16275280-4": "F1",
  "16276276-1": "F1",
  "16276455-1": "F1",
  "16278869-8": "F1",
  "16280816-8": "F1",
  "16281505-9": "F1",
  "16287400-4": "F1",
  "16292805-8": "F1",
  "16293196-2": "F1",
  "16294849-0": "F1",
  "16294899-7": "F1",
  "16295022-3": "F1",
  "16295158-0": "F1",
  "16295761-9": "F1",
  "16303003-9": "F1",
  "16304525-7": "F1",
  "16304945-7": "F1",
  "16305017-K": "F1",
  "16305345-4": "F1",
  "16310163-7": "F1",
  "16310384-2": "F1",
  "16310522-5": "F1",
  "16310558-6": "F1",
  "16311023-7": "F1",
  "16311211-6": "F1",
  "16314279-1": "F1",
  "16314448-4": "F1",
  "16316952-5": "F1",
  "16317201-1": "F1",
  "16321271-4": "F2",
  "16334995-7": "F1",
  "16335493-4": "F1",
  "16335609-0": "F1",
  "16335826-3": "F1",
  "16336217-1": "F1",
  "16336658-4": "F1",
  "16336661-4": "F1",
  "16337179-0": "F1",
  "16338691-7": "F1",
  "16352912-2": "F2",
  "16352947-5": "F2",
  "16353188-7": "F1",
  "16353249-2": "F2",
  "16362204-1": "F1",
  "16364395-2": "F1",
  "16378072-0": "F1",
  "16378087-9": "F1",
  "16382093-5": "F1",
  "16387909-3": "F1",
  "16388052-0": "F1",
  "16388195-0": "F1",
  "16388457-7": "F1",
  "16389099-2": "F2",
  "16389246-4": "F1",
  "16390181-1": "F1",
  "16391340-2": "F1",
  "16395402-8": "F1",
  "16395940-2": "F1",
  "16396217-9": "F1",
  "16396270-5": "F1",
  "16396652-2": "F1",
  "16396946-7": "F1",
  "16397553-K": "F1",
  "16399146-2": "F1",
  "16399506-9": "F1",
  "16408888-K": "F1",
  "16409328-K": "F1",
  "16411944-0": "F1",
  "16416639-2": "F1",
  "16416666-K": "F1",
  "16419433-7": "F1",
  "16421086-3": "F1",
  "16422826-6": "F1",
  "16423042-2": "F1",
  "16423767-2": "F1",
  "16425918-8": "F1",
  "16426068-2": "F1",
  "16432894-5": "F1",
  "16433271-3": "F1",
  "16433628-K": "F1",
  "16433688-3": "F1",
  "16433816-9": "F1",
  "16434012-0": "F1",
  "16434104-6": "F1",
  "16434194-1": "F1",
  "16447975-7": "F1",
  "16447996-K": "F1",
  "16450378-K": "F1",
  "16453557-6": "F1",
  "16453618-1": "F1",
  "16454665-9": "F1",
  "16455199-7": "F1",
  "16456079-1": "F1",
  "16462160-K": "F1",
  "16462428-5": "F1",
  "16462448-K": "F1",
  "16462879-5": "F1",
  "16462935-K": "F1",
  "16463267-9": "F1",
  "16463442-6": "F1",
  "16465436-2": "F1",
  "16465639-K": "F1",
  "16472913-3": "F1",
  "16473504-4": "F1",
  "16480943-9": "F1",
  "16481052-6": "F1",
  "16481427-0": "F1",
  "16481720-2": "F1",
  "16481732-6": "F1",
  "16482142-0": "F1",
  "16482153-6": "F1",
  "16490947-6": "F1",
  "16493056-4": "F1",
  "16493493-4": "F1",
  "16494356-9": "F1",
  "16495330-0": "F1",
  "16495712-8": "F1",
  "16498000-6": "F1",
  "16498539-3": "F1",
  "16498618-7": "F1",
  "16498723-K": "F1",
  "16504382-0": "F1",
  "16508076-9": "F1",
  "16508085-8": "F1",
  "16508291-5": "F1",
  "16509903-6": "F1",
  "16510934-1": "F1",
  "16518573-0": "F1",
  "16521737-3": "F1",
  "16525740-5": "F2",
  "16525823-1": "F2",
  "16528787-8": "F1",
  "16528803-3": "F1",
  "16529587-0": "F1",
  "16529610-9": "F2",
  "16529838-1": "F2",
  "16529870-5": "F2",
  "16530168-4": "F2",
  "16530221-4": "F1",
  "16530222-2": "F1",
  "16530583-3": "F1",
  "16530593-0": "F1",
  "16531140-K": "F1",
  "16533560-0": "F1",
  "16533564-3": "F1",
  "16534282-8": "F1",
  "16534394-8": "F1",
  "16534507-K": "F1",
  "16534703-K": "F1",
  "16537997-7": "F1",
  "16541430-6": "F1",
  "16547087-7": "F1",
  "16551619-2": "F1",
  "16554028-K": "F1",
  "16555266-0": "F1",
  "16562920-5": "F1",
  "16563141-2": "F1",
  "16566955-K": "F1",
  "16567230-5": "F1",
  "16567251-8": "F1",
  "16567386-7": "F1",
  "16568021-9": "F1",
  "16576368-8": "F1",
  "16577693-3": "F1",
  "16577805-7": "F1",
  "16577940-1": "F1",
  "16579526-1": "F2",
  "16579572-5": "F2",
  "16579673-K": "F2",
  "16579698-5": "F2",
  "16582753-8": "F2",
  "16582763-5": "F1",
  "16585424-1": "F1",
  "16585513-2": "F1",
  "16585560-4": "F1",
  "16585585-K": "F1",
  "16585622-8": "F1",
  "16585667-8": "F1",
  "16587727-6": "F1",
  "16588342-K": "F1",
  "16588898-7": "F1",
  "16589140-6": "F1",
  "16589346-8": "F1",
  "16590262-9": "F1",
  "16590659-4": "F1",
  "16590853-8": "F1",
  "16592227-1": "F1",
  "16594125-K": "F1",
  "16594574-3": "F1",
  "16598824-8": "F1",
  "16602754-3": "F2",
  "16602906-6": "F2",
  "16612927-3": "F1",
  "16612955-9": "F1",
  "16620219-1": "F1",
  "16620969-2": "F1",
  "16621111-5": "F1",
  "16622768-2": "F1",
  "16626857-5": "F1",
  "16627671-3": "F1",
  "16630655-8": "F1",
  "16630965-4": "F1",
  "16631326-0": "F1",
  "16631819-K": "F1",
  "16631911-0": "F1",
  "16632251-0": "F1",
  "16632786-5": "F1",
  "16635550-8": "F2",
  "16636307-1": "F1",
  "16637066-3": "F1",
  "16638027-8": "F1",
  "16644190-0": "F1",
  "16649478-8": "F1",
  "16649512-1": "F1",
  "16649515-6": "F1",
  "16649669-1": "F1",
  "16649977-1": "F1",
  "16650097-4": "F1",
  "16657808-6": "F1",
  "16664121-7": "F1",
  "16664311-2": "F1",
  "16668401-3": "F1",
  "16668406-4": "F1",
  "16668810-8": "F1",
  "16669007-2": "F1",
  "16671367-6": "F1",
  "16673034-1": "F1",
  "16673286-7": "F1",
  "16673301-4": "F1",
  "16673327-8": "F1",
  "16674200-5": "F1",
  "16675303-1": "F1",
  "16675744-4": "F1",
  "16676478-5": "F1",
  "16678956-7": "F1",
  "16679562-1": "F1",
  "16679720-9": "F1",
  "16679861-2": "F1",
  "16689699-1": "F1",
  "16693528-8": "F1",
  "16696542-K": "F1",
  "16696705-8": "F1",
  "16699261-3": "F1",
  "16706882-0": "F1",
  "16706883-9": "F1",
  "16706976-2": "F1",
  "16707019-1": "F1",
  "16707487-1": "F1",
  "16708316-1": "F1",
  "16712477-1": "F1",
  "16712592-1": "F1",
  "16712739-8": "F1",
  "16713210-3": "F1",
  "16718478-2": "F1",
  "16718622-K": "F1",
  "16718975-K": "F1",
  "16723335-K": "F1",
  "16726238-4": "F1",
  "16726608-8": "F1",
  "16726618-5": "F1",
  "16728573-2": "F1",
  "16728903-7": "F1",
  "16729125-2": "F1",
  "16730608-K": "F1",
  "16730681-0": "F1",
  "16731036-2": "F1",
  "16731150-4": "F1",
  "16731538-0": "F1",
  "16737222-8": "F1",
  "16737332-1": "F1",
  "16737396-8": "F1",
  "16737864-1": "F1",
  "16738774-8": "F1",
  "16747637-6": "F1",
  "16756740-1": "F1",
  "16757026-7": "F1",
  "16770136-1": "F1",
  "16771899-K": "F1",
  "16776769-9": "F1",
  "16783875-8": "F2",
  "16785051-0": "F1",
  "16786226-8": "F1",
  "16786868-1": "F1",
  "16787840-7": "F1",
  "16788993-K": "F1",
  "16792012-8": "F1",
  "16792128-0": "F1",
  "16792773-4": "F1",
  "16794350-0": "F1",
  "16798034-1": "F1",
  "16803653-1": "F1",
  "16805569-2": "F1",
  "16807080-2": "F1",
  "16809310-1": "F1",
  "16814847-K": "F1",
  "16814886-0": "F1",
  "16815180-2": "F1",
  "16815412-7": "F1",
  "16815492-5": "F1",
  "16816940-K": "F1",
  "16817013-0": "F1",
  "16817248-6": "F1",
  "16817267-2": "F1",
  "16817306-7": "F1",
  "16823205-5": "F1",
  "16823326-4": "F1",
  "16823333-7": "F1",
  "16823668-9": "F1",
  "16824459-2": "F1",
  "16824645-5": "F1",
  "16824816-4": "F2",
  "16825092-4": "F2",
  "16825689-2": "F1",
  "16825983-2": "F1",
  "16826282-5": "F1",
  "16826771-1": "F1",
  "16827538-2": "F1",
  "16827604-4": "F1",
  "16827994-9": "F1",
  "16828231-1": "F1",
  "16830883-3": "F1",
  "16832557-6": "F1",
  "16834343-4": "F1",
  "16835305-7": "F1",
  "16835705-2": "F1",
  "16836094-0": "F1",
  "16837470-4": "F1",
  "16837696-0": "F1",
  "16838468-8": "F1",
  "16843492-8": "F1",
  "16843712-9": "F1",
  "16843777-3": "F1",
  "16846108-9": "F1",
  "16846348-0": "F1",
  "16846541-6": "F1",
  "16846612-9": "F1",
  "16846839-3": "F1",
  "16846939-K": "F1",
  "16847109-2": "F1",
  "16856559-3": "F1",
  "16856751-0": "F1",
  "16857037-6": "F1",
  "16857095-3": "F1",
  "16857149-6": "F1",
  "16857466-5": "F1",
  "16857526-2": "F1",
  "16857533-5": "F1",
  "16857810-5": "F1",
  "16857812-1": "F1",
  "16858614-0": "F1",
  "16858757-0": "F1",
  "16859345-7": "F1",
  "16859515-8": "F1",
  "16859581-6": "F1",
  "16859659-6": "F1",
  "16859787-8": "F1",
  "16860076-3": "F1",
  "16860466-1": "F1",
  "16860537-4": "F1",
  "16860699-0": "F1",
  "16867666-2": "F1",
  "16867735-9": "F1",
  "16869659-0": "F2",
  "16870176-4": "F2",
  "16872135-8": "F1",
  "16872207-9": "F1",
  "16879067-8": "F1",
  "16879137-2": "F1",
  "16879206-9": "F1",
  "16879209-3": "F1",
  "16879758-3": "F1",
  "16880138-6": "F1",
  "16880310-9": "F1",
  "16880376-1": "F1",
  "16880541-1": "F1",
  "16881171-3": "F1",
  "16881331-7": "F1",
  "16882532-3": "F1",
  "16884403-4": "F1",
  "16899112-6": "F1",
  "16900217-7": "F1",
  "16900295-9": "F1",
  "16900490-0": "F1",
  "16900529-K": "F1",
  "16900596-6": "F1",
  "16905005-8": "F1",
  "16905027-9": "F1",
  "16905333-2": "F1",
  "16905348-0": "F1",
  "16905634-K": "F1",
  "16905659-5": "F1",
  "16905965-9": "F1",
  "16906151-3": "F1",
  "16906266-8": "F1",
  "16908174-3": "F1",
  "16910106-K": "F1",
  "16912362-4": "F1",
  "16914334-K": "F1",
  "16915067-2": "F1",
  "16920576-0": "F1",
  "16923570-8": "F1",
  "16928469-5": "F1",
  "16928882-8": "F1",
  "16929034-2": "F1",
  "16929888-2": "F1",
  "16930047-K": "F1",
  "16930648-6": "F1",
  "16930925-6": "F1",
  "16931067-K": "F1",
  "16936189-4": "F1",
  "16940568-9": "F1",
  "16943511-1": "F1",
  "16943638-K": "F1",
  "16943825-0": "F1",
  "16945190-7": "F1",
  "16947239-4": "F1",
  "16947369-2": "F1",
  "16947442-7": "F1",
  "16947469-9": "F1",
  "16947922-4": "F1",
  "16948140-7": "F2",
  "16948151-2": "F1",
  "16949517-3": "F2",
  "16950139-4": "F1",
  "16950308-7": "F1",
  "16957311-5": "F1",
  "16957381-6": "F1",
  "16957426-K": "F1",
  "16959857-6": "F1",
  "16963208-1": "F1",
  "16963850-0": "F1",
  "16973049-0": "F1",
  "16973138-1": "F1",
  "16973231-0": "F1",
  "16974564-1": "F1",
  "16974711-3": "F2",
  "16980102-9": "F1",
  "16980126-6": "F1",
  "16980171-1": "F1",
  "16980603-9": "F1",
  "16980801-5": "F1",
  "16981060-5": "F1",
  "16981547-K": "F1",
  "16982960-8": "F1",
  "16983161-0": "F1",
  "16984305-8": "F1",
  "16987160-4": "F1",
  "16988175-8": "F1",
  "16988749-7": "F1",
  "16996387-8": "F1",
  "16996501-3": "F1",
  "16999034-4": "F1",
  "17000392-6": "F1",
  "17001635-1": "F1",
  "17003404-K": "F1",
  "17009553-7": "F1",
  "17014271-3": "F1",
  "17017080-6": "F1",
  "17025706-5": "F1",
  "17036041-9": "F1",
  "17036090-7": "F1",
  "17036401-5": "F1",
  "17037713-3": "F1",
  "17039191-8": "F1",
  "17039683-9": "F1",
  "17040143-3": "F1",
  "17040344-4": "F1",
  "17040794-6": "F1",
  "17042245-7": "F1",
  "17042959-1": "F1",
  "17044399-3": "F1",
  "17056575-4": "F1",
  "17057659-4": "F1",
  "17057751-5": "F1",
  "17057966-6": "F1",
  "17058006-0": "F1",
  "17058117-2": "F1",
  "17058774-K": "F1",
  "17059301-4": "F1",
  "17059362-6": "F1",
  "17059364-2": "F1",
  "17059750-8": "F1",
  "17069800-2": "F1",
  "17074972-3": "F1",
  "17075155-8": "F1",
  "17075157-4": "F1",
  "17075387-9": "F1",
  "17077181-8": "F1",
  "17090632-2": "F1",
  "17090707-8": "F1",
  "17108941-7": "F1",
  "17110260-K": "F1",
  "17114626-7": "F1",
  "17114677-1": "F1",
  "17116020-0": "F1",
  "17116132-0": "F1",
  "17116190-8": "F1",
  "17116381-1": "F1",
  "17116852-K": "F1",
  "17125938-K": "F1",
  "17126678-5": "F1",
  "17126990-3": "F1",
  "17127027-8": "F1",
  "17127612-8": "F1",
  "17128573-9": "F1",
  "17131381-3": "F1",
  "17133953-7": "F1",
  "17134950-8": "F1",
  "17136323-3": "F1",
  "17136445-0": "F1",
  "17137112-0": "F1",
  "17137625-4": "F1",
  "17137772-2": "F1",
  "17138269-6": "F1",
  "17138632-2": "F1",
  "17138892-9": "F1",
  "17138933-K": "F1",
  "17139396-5": "F1",
  "17145561-8": "F1",
  "17145607-K": "F1",
  "17146641-5": "F1",
  "17150402-3": "F1",
  "17153132-2": "F1",
  "17153408-9": "F1",
  "17153415-1": "F2",
  "17153758-4": "F2",
  "17155111-0": "F1",
  "17155143-9": "F1",
  "17155826-3": "F1",
  "17156452-2": "F1",
  "17158401-9": "F1",
  "17158462-0": "F1",
  "17158619-4": "F1",
  "17165405-K": "F1",
  "17166277-K": "F1",
  "17166313-K": "F1",
  "17166632-5": "F1",
  "17166636-8": "F1",
  "17170567-3": "F1",
  "17170695-5": "F1",
  "17170746-3": "F1",
  "17171115-0": "F1",
  "17171214-9": "F1",
  "17171288-2": "F1",
  "17172636-0": "F1",
  "17183899-1": "F1",
  "17184301-4": "F1",
  "17184400-2": "F1",
  "17184595-5": "F1",
  "17185077-0": "F1",
  "17185358-3": "F1",
  "17185557-8": "F1",
  "17185768-6": "F1",
  "17186211-6": "F1",
  "17186866-1": "F1",
  "17187066-6": "F1",
  "17187937-K": "F2",
  "17187970-1": "F2",
  "17191750-6": "F1",
  "17191983-5": "F1",
  "17203846-8": "F1",
  "17204711-4": "F1",
  "17211170-K": "F1",
  "17211565-9": "F1",
  "17212023-7": "F1",
  "17212222-1": "F1",
  "17213205-7": "F1",
  "17215172-8": "F1",
  "17215835-8": "F1",
  "17216205-3": "F1",
  "17216418-8": "F1",
  "17216698-9": "F1",
  "17216724-1": "F1",
  "17217698-4": "F1",
  "17218587-8": "F1",
  "17218678-5": "F1",
  "17218980-6": "F1",
  "17219085-5": "F1",
  "17219464-8": "F1",
  "17219833-3": "F1",
  "17228013-7": "F1",
  "17235533-1": "F1",
  "17239316-0": "F1",
  "17243439-8": "F1",
  "17246559-5": "F1",
  "17246571-4": "F1",
  "17246585-4": "F1",
  "17246714-8": "F1",
  "17246739-3": "F1",
  "17247115-3": "F1",
  "17247568-K": "F1",
  "17247603-1": "F1",
  "17248099-3": "F1",
  "17251051-5": "F1",
  "17251981-4": "F1",
  "17258536-1": "F1",
  "17258913-8": "F1",
  "17259360-7": "F1",
  "17260488-9": "F1",
  "17260601-6": "F2",
  "17260928-7": "F2",
  "17261850-2": "F1",
  "17263274-2": "F1",
  "17264267-5": "F2",
  "17274443-5": "F2",
  "17276574-2": "F1",
  "17283132-K": "F1",
  "17287684-6": "F2",
  "17287881-4": "F2",
  "17287904-7": "F2",
  "17287989-6": "F2",
  "17288386-9": "F1",
  "17288619-1": "F1",
  "17289809-2": "F1",
  "17289824-6": "F1",
  "17290091-7": "F1",
  "17290359-2": "F1",
  "17291211-7": "F1",
  "17295978-4": "F1",
  "17298553-K": "F1",
  "17301963-7": "F1",
  "17321599-1": "F1",
  "17322935-6": "F1",
  "17327041-0": "F2",
  "17332324-7": "F1",
  "17332558-4": "F1",
  "17333521-0": "F1",
  "17335732-K": "F1",
  "17348114-4": "F1",
  "17358603-5": "F1",
  "17358983-2": "F1",
  "17359631-6": "F1",
  "17359806-8": "F1",
  "17361749-6": "F1",
  "17366805-8": "F1",
  "17371212-K": "F1",
  "17371543-9": "F1",
  "17372297-4": "F1",
  "17373335-6": "F1",
  "17375465-5": "F1",
  "17376003-5": "F1",
  "17378198-9": "F1",
  "17378217-9": "F1",
  "17380328-1": "F1",
  "17385645-8": "F1",
  "17386360-8": "F1",
  "17386547-3": "F1",
  "17386655-0": "F1",
  "17389462-7": "F1",
  "17392183-7": "F1",
  "17397032-3": "F1",
  "17397576-7": "F1",
  "17400266-5": "F1",
  "17400339-4": "F1",
  "17400539-7": "F1",
  "17400586-9": "F1",
  "17401430-2": "F1",
  "17401593-7": "F1",
  "17421150-7": "F1",
  "17422877-9": "F1",
  "17423474-4": "F1",
  "17423640-2": "F1",
  "17423686-0": "F1",
  "17425231-9": "F1",
  "17427524-6": "F1",
  "17428481-4": "F1",
  "17429592-1": "F1",
  "17440571-9": "F1",
  "17440674-K": "F1",
  "17441622-2": "F1",
  "17441693-1": "F1",
  "17441816-0": "F1",
  "17442979-0": "F1",
  "17443413-1": "F1",
  "17443685-1": "F1",
  "17446047-7": "F1",
  "17446051-5": "F1",
  "17447270-K": "F1",
  "17448875-4": "F1",
  "17449630-7": "F1",
  "17451186-1": "F1",
  "17456943-6": "F1",
  "17461207-2": "F1",
  "17462475-5": "F1",
  "17462733-9": "F1",
  "17467037-4": "F2",
  "17467050-1": "F2",
  "17467279-2": "F1",
  "17467335-7": "F2",
  "17471066-K": "F1",
  "17471258-1": "F1",
  "17482084-8": "F1",
  "17485909-4": "F1",
  "17490735-8": "F1",
  "17491419-2": "F2",
  "17491499-0": "F2",
  "17493511-4": "F1",
  "17493850-4": "F1",
  "17494695-7": "F1",
  "17494696-5": "F1",
  "17496055-0": "F1",
  "17498482-4": "F1",
  "17499086-7": "F1",
  "17499443-9": "F1",
  "17500459-9": "F1",
  "17500660-5": "F1",
  "17500913-2": "F1",
  "17500985-K": "F1",
  "17501810-7": "F1",
  "17501876-K": "F1",
  "17502912-5": "F1",
  "17503107-3": "F1",
  "17503292-4": "F1",
  "17504410-8": "F1",
  "17504504-K": "F1",
  "17505119-8": "F1",
  "17505706-4": "F1",
  "17506500-8": "F1",
  "17507609-3": "F1",
  "17508266-2": "F1",
  "17508430-4": "F2",
  "17509934-4": "F1",
  "17510776-2": "F1",
  "17511221-9": "F1",
  "17513121-3": "F1",
  "17520094-0": "F1",
  "17521986-2": "F1",
  "17522602-8": "F1",
  "17522919-1": "F1",
  "17523453-5": "F1",
  "17523522-1": "F1",
  "17523832-8": "F1",
  "17524037-3": "F1",
  "17524705-K": "F1",
  "17525618-0": "F1",
  "17525944-9": "F1",
  "17526345-4": "F1",
  "17526369-1": "F1",
  "17526391-8": "F1",
  "17526945-2": "F1",
  "17529358-2": "F1",
  "17536674-1": "F1",
  "17539934-8": "F1",
  "17546829-3": "F1",
  "17548499-K": "F1",
  "17548644-5": "F1",
  "17549070-1": "F1",
  "17550520-2": "F1",
  "17550793-0": "F1",
  "17550929-1": "F1",
  "17551417-1": "F2",
  "17551494-5": "F2",
  "17558263-0": "F1",
  "17561380-3": "F1",
  "17561750-7": "F1",
  "17561801-5": "F1",
  "17563518-1": "F1",
  "17570376-4": "F1",
  "17571008-6": "F1",
  "17571935-0": "F1",
  "17572187-8": "F1",
  "17580759-4": "F1",
  "17581427-2": "F2",
  "17583370-6": "F1",
  "17583982-8": "F1",
  "17585225-5": "F1",
  "17585320-0": "F1",
  "17590813-7": "F1",
  "17591400-5": "F1",
  "17591531-1": "F1",
  "17591985-6": "F1",
  "17592676-3": "F1",
  "17593397-2": "F1",
  "17593454-5": "F1",
  "17593956-3": "F1",
  "17596843-1": "F1",
  "17604437-3": "F1",
  "17607508-2": "F1",
  "17610209-8": "F1",
  "17627230-9": "F1",
  "17637776-3": "F1",
  "17637833-6": "F1",
  "17637835-2": "F1",
  "17637875-1": "F1",
  "17638400-K": "F1",
  "17638687-8": "F1",
  "17643746-4": "F1",
  "17648271-0": "F1",
  "17648521-3": "F1",
  "17648879-4": "F1",
  "17650291-6": "F2",
  "17651506-6": "F1",
  "17652789-7": "F1",
  "17659068-8": "F1",
  "17660626-6": "F1",
  "17663401-4": "F1",
  "17664260-2": "F1",
  "17669845-4": "F1",
  "17676707-3": "F1",
  "17684786-7": "F1",
  "17686548-2": "F1",
  "17686784-1": "F1",
  "17687132-6": "F1",
  "17691397-5": "F1",
  "17693020-9": "F1",
  "17693845-5": "F1",
  "17695416-7": "F1",
  "17705150-0": "F1",
  "17715695-7": "F1",
  "17715956-5": "F1",
  "17717578-1": "F1",
  "17717789-K": "F1",
  "17719599-5": "F1",
  "17725838-5": "F1",
  "17727247-7": "F2",
  "17728228-6": "F1",
  "17729710-0": "F1",
  "17731329-7": "F1",
  "17739758-K": "F1",
  "17743659-3": "F1",
  "17743754-9": "F1",
  "17743906-1": "F1",
  "17747225-5": "F1",
  "17748428-8": "F1",
  "17750225-1": "F1",
  "17750289-8": "F1",
  "17750449-1": "F1",
  "17750624-9": "F1",
  "17750684-2": "F1",
  "17757760-K": "F1",
  "17757952-1": "F1",
  "17759362-1": "F1",
  "17759373-7": "F1",
  "17759374-5": "F1",
  "17765275-K": "F1",
  "17768182-2": "F1",
  "17777394-8": "F1",
  "17777971-7": "F1",
  "17778362-5": "F1",
  "17781706-6": "F1",
  "17784007-6": "F1",
  "17786186-3": "F1",
  "17786410-2": "F1",
  "17793840-8": "F1",
  "17793854-8": "F1",
  "17795473-K": "F1",
  "17795816-6": "F1",
  "17796471-9": "F1",
  "17796730-0": "F1",
  "17801698-9": "F1",
  "17801722-5": "F1",
  "17802131-1": "F2",
  "17813067-6": "F1",
  "17813987-8": "F1",
  "17814032-9": "F1",
  "17820313-4": "F1",
  "17821442-K": "F1",
  "17822302-K": "F1",
  "17823693-8": "F1",
  "17823738-1": "F1",
  "17824815-4": "F1",
  "17825064-7": "F1",
  "17825408-1": "F1",
  "17826107-K": "F1",
  "17826729-9": "F1",
  "17826794-9": "F1",
  "17826927-5": "F1",
  "17827253-5": "F1",
  "17827425-2": "F1",
  "17827472-4": "F1",
  "17833041-1": "F1",
  "17833283-K": "F1",
  "17834370-K": "F1",
  "17836668-8": "F1",
  "17837994-1": "F1",
  "17839381-2": "F1",
  "17846027-7": "F1",
  "17847683-1": "F1",
  "17847844-3": "F1",
  "17847860-5": "F1",
  "17848253-K": "F1",
  "17851028-2": "F1",
  "17852379-1": "F1",
  "17854862-K": "F1",
  "17859627-6": "F1",
  "17863188-8": "F1",
  "17863217-5": "F1",
  "17863728-2": "F1",
  "17866841-2": "F1",
  "17866952-4": "F1",
  "17868457-4": "F1",
  "17868832-4": "F1",
  "17868877-4": "F1",
  "17869229-1": "F1",
  "17869821-4": "F1",
  "17870157-6": "F1",
  "17870731-0": "F1",
  "17873511-K": "F1",
  "17873544-6": "F1",
  "17873757-0": "F1",
  "17874157-8": "F1",
  "17874361-9": "F2",
  "17874418-6": "F2",
  "17874784-3": "F1",
  "17875107-7": "F1",
  "17876261-3": "F1",
  "17876917-0": "F1",
  "17877322-4": "F1",
  "17878500-1": "F1",
  "17881181-9": "F1",
  "17881445-1": "F1",
  "17881543-1": "F1",
  "17881634-9": "F1",
  "17881635-7": "F1",
  "17882471-6": "F1",
  "17882684-0": "F1",
  "17882743-K": "F1",
  "17884052-5": "F1",
  "17884337-0": "F1",
  "17884552-7": "F1",
  "17885085-7": "F1",
  "17886150-6": "F1",
  "17886409-2": "F1",
  "17886594-3": "F2",
  "17886625-7": "F2",
  "17886668-0": "F2",
  "17894060-0": "F2",
  "17895406-7": "F1",
  "17895870-4": "F1",
  "17896013-K": "F1",
  "17896262-0": "F1",
  "17901070-4": "F1",
  "17902505-1": "F1",
  "17903099-3": "F1",
  "17903947-8": "F1",
  "17910606-K": "F2",
  "17910707-4": "F2",
  "17912276-6": "F1",
  "17913049-1": "F1",
  "17913119-6": "F1",
  "17913398-9": "F1",
  "17913516-7": "F1",
  "17914283-K": "F2",
  "17914334-8": "F1",
  "17914613-4": "F2",
  "17915897-3": "F1",
  "17916005-6": "F2",
  "17916883-9": "F2",
  "17917415-4": "F2",
  "17918315-3": "F1",
  "17918431-1": "F1",
  "17918531-8": "F2",
  "17919464-3": "F1",
  "17931088-0": "F1",
  "17931995-0": "F1",
  "17932864-K": "F1",
  "17939834-6": "F1",
  "17939868-0": "F1",
  "17941361-2": "F1",
  "17945998-1": "F1",
  "17950437-5": "F1",
  "17964036-8": "F1",
  "17965109-2": "F2",
  "17966998-6": "F1",
  "17967054-2": "F1",
  "17967323-1": "F1",
  "17975154-2": "F1",
  "17975397-9": "F1",
  "17979750-K": "F1",
  "17980931-1": "F1",
  "17981795-0": "F1",
  "17982033-1": "F1",
  "17991496-4": "F2",
  "17991583-9": "F1",
  "17991603-7": "F1",
  "17991915-K": "F1",
  "17992056-5": "F1",
  "17992299-1": "F1",
  "17992415-3": "F1",
  "17992549-4": "F1",
  "17999604-9": "F1",
  "18000724-5": "F1",
  "18007714-6": "F2",
  "18008737-0": "F2",
  "18017252-1": "F1",
  "18017313-7": "F1",
  "18017455-9": "F1",
  "18017895-3": "F1",
  "18027071-K": "F1",
  "18027776-5": "F1",
  "18029030-3": "F1",
  "18029497-K": "F1",
  "18041638-2": "F1",
  "18042514-4": "F1",
  "18043524-7": "F1",
  "18044626-5": "F1",
  "18052352-9": "F1",
  "18054736-3": "F1",
  "18057688-6": "F1",
  "18057889-7": "F1",
  "18058215-0": "F1",
  "18059970-3": "F1",
  "18063487-8": "F1",
  "18082786-2": "F1",
  "18084065-6": "F1",
  "18094468-0": "F1",
  "18099116-6": "F1",
  "18099876-4": "F1",
  "18100116-K": "F1",
  "18101244-7": "F1",
  "18101631-0": "F1",
  "18101736-8": "F1",
  "18105925-7": "F1",
  "18106425-0": "F1",
  "18108088-4": "F1",
  "18111903-9": "F1",
  "18126189-7": "F2",
  "18128449-8": "F1",
  "18130049-3": "F1",
  "18134191-2": "F1",
  "18137861-1": "F1",
  "18139177-4": "F1",
  "18139622-9": "F1",
  "18149647-9": "F1",
  "18150118-9": "F1",
  "18150230-4": "F1",
  "18152129-5": "F1",
  "18165680-8": "F1",
  "18166632-3": "F1",
  "18169448-3": "F1",
  "18175344-7": "F1",
  "18175477-K": "F1",
  "18176828-2": "F1",
  "18180693-1": "F1",
  "18182118-3": "F2",
  "18190723-1": "F1",
  "18192975-8": "F1",
  "18193495-6": "F1",
  "18193587-1": "F1",
  "18196024-8": "F2",
  "18196233-K": "F1",
  "18196714-5": "F1",
  "18196999-7": "F1",
  "18197330-7": "F1",
  "18206024-0": "F1",
  "18207335-0": "F1",
  "18219159-0": "F2",
  "18221208-3": "F1",
  "18225482-7": "F1",
  "18225545-9": "F1",
  "18226410-5": "F1",
  "18226732-5": "F1",
  "18227969-2": "F1",
  "18227989-7": "F1",
  "18228236-7": "F1",
  "18228821-7": "F1",
  "18228900-0": "F1",
  "18229654-6": "F1",
  "18229962-6": "F1",
  "18229983-9": "F1",
  "18230334-8": "F1",
  "18240659-7": "F1",
  "18248638-8": "F1",
  "18252053-5": "F1",
  "18252945-1": "F1",
  "18253251-7": "F1",
  "18254500-7": "F1",
  "18254521-K": "F1",
  "18261262-6": "F1",
  "18261553-6": "F1",
  "18261750-4": "F1",
  "18262195-1": "F1",
  "18265796-4": "F1",
  "18266609-2": "F2",
  "18275785-3": "F1",
  "18277464-2": "F1",
  "18277793-5": "F1",
  "18279399-K": "F1",
  "18279822-3": "F1",
  "18280439-8": "F1",
  "18280562-9": "F1",
  "18280784-2": "F1",
  "18283737-7": "F1",
  "18284372-5": "F2",
  "18286317-3": "F1",
  "18290865-7": "F1",
  "18290906-8": "F1",
  "18291056-2": "F1",
  "18291210-7": "F1",
  "18291611-0": "F1",
  "18292258-7": "F1",
  "18296491-3": "F2",
  "18296822-6": "F1",
  "18297107-3": "F1",
  "18303037-K": "F1",
  "18304436-2": "F1",
  "18306546-7": "F1",
  "18307125-4": "F2",
  "18318590-K": "F1",
  "18320264-2": "F2",
  "18320419-K": "F2",
  "18320605-2": "F2",
  "18321185-4": "F1",
  "18321253-2": "F1",
  "18325673-4": "F1",
  "18330100-4": "F1",
  "18331179-4": "F1",
  "18331627-3": "F1",
  "18333434-4": "F1",
  "18333874-9": "F1",
  "18334384-K": "F1",
  "18334731-4": "F1",
  "18334783-7": "F1",
  "18337827-9": "F1",
  "18340865-8": "F1",
  "18344256-2": "F1",
  "18344668-1": "F1",
  "18344800-5": "F1",
  "18344964-8": "F1",
  "18345105-7": "F1",
  "18348229-7": "F1",
  "18348518-0": "F1",
  "18362188-2": "F1",
  "18368369-1": "F1",
  "18374149-7": "F1",
  "18375052-6": "F1",
  "18375299-5": "F1",
  "18375744-K": "F1",
  "18376135-8": "F1",
  "18376419-5": "F1",
  "18376832-8": "F1",
  "18379712-3": "F1",
  "18402213-3": "F1",
  "18402639-2": "F1",
  "18403160-4": "F1",
  "18414169-8": "F1",
  "18416282-2": "F1",
  "18420068-6": "F1",
  "18428467-7": "F1",
  "18433041-5": "F1",
  "18434402-5": "F1",
  "18434953-1": "F2",
  "18435247-8": "F1",
  "18437832-9": "F2",
  "18438653-4": "F1",
  "18449418-3": "F1",
  "18456937-K": "F1",
  "18468499-3": "F1",
  "18475580-7": "F1",
  "18476437-7": "F1",
  "18476500-4": "F1",
  "18481887-6": "F1",
  "18482834-0": "F1",
  "18485575-5": "F1",
  "18485850-9": "F1",
  "18486119-4": "F2",
  "18486328-6": "F2",
  "18486543-2": "F1",
  "18499915-3": "F1",
  "18503869-6": "F1",
  "18504102-6": "F2",
  "18505388-1": "F1",
  "18505789-5": "F1",
  "18515281-2": "F1",
  "18516046-7": "F1",
  "18516152-8": "F1",
  "18516240-0": "F1",
  "18516343-1": "F1",
  "18519321-7": "F1",
  "18523003-1": "F1",
  "18523287-5": "F1",
  "18523841-5": "F1",
  "18524968-9": "F1",
  "18525223-K": "F1",
  "18526268-5": "F1",
  "18529028-K": "F1",
  "18530024-2": "F1",
  "18530169-9": "F1",
  "18531665-3": "F1",
  "18535803-8": "F1",
  "18536162-4": "F1",
  "18542112-0": "F1",
  "18543111-8": "F1",
  "18543511-3": "F1",
  "18549557-4": "F1",
  "18554984-4": "F1",
  "18557676-0": "F2",
  "18557907-7": "F1",
  "18558316-3": "F1",
  "18558927-7": "F1",
  "18560892-1": "F1",
  "18560908-1": "F1",
  "18561098-5": "F1",
  "18571884-0": "F1",
  "18572293-7": "F1",
  "18573674-1": "F1",
  "18574825-1": "F1",
  "18575562-2": "F1",
  "18576922-4": "F1",
  "18577193-8": "F1",
  "18578945-4": "F1",
  "18586844-3": "F1",
  "18587136-3": "F2",
  "18589834-2": "F1",
  "18594820-K": "F1",
  "18598667-5": "F1",
  "18599328-0": "F1",
  "18604651-K": "F1",
  "18608432-2": "F1",
  "18614103-2": "F1",
  "18614994-7": "F1",
  "18619616-3": "F1",
  "18619958-8": "F1",
  "18631248-1": "F1",
  "18645481-2": "F1",
  "18646935-6": "F1",
  "18648561-0": "F1",
  "18648805-9": "F1",
  "18650328-7": "F1",
  "18650433-K": "F1",
  "18650910-2": "F1",
  "18657008-1": "F1",
  "18657063-4": "F1",
  "18670926-8": "F1",
  "18670983-7": "F1",
  "18671108-4": "F1",
  "18671503-9": "F1",
  "18671575-6": "F1",
  "18672834-3": "F1",
  "18674327-K": "F1",
  "18677748-4": "F1",
  "18678089-2": "F1",
  "18681814-8": "F1",
  "18682196-3": "F1",
  "18682260-9": "F1",
  "18682811-9": "F1",
  "18692664-1": "F1",
  "18694990-0": "F1",
  "18701087-K": "F1",
  "18717163-6": "F1",
  "18717979-3": "F1",
  "18719034-7": "F1",
  "18720678-2": "F1",
  "18720996-K": "F1",
  "18721180-8": "F1",
  "18721827-6": "F1",
  "18722940-5": "F1",
  "18722976-6": "F1",
  "18723503-0": "F1",
  "18726821-4": "F1",
  "18727319-6": "F1",
  "18727720-5": "F1",
  "18727843-0": "F2",
  "18729383-9": "F2",
  "18733334-2": "F1",
  "18738827-9": "F1",
  "18739844-4": "F1",
  "18740230-1": "F1",
  "18744576-0": "F1",
  "18753915-3": "F2",
  "18754244-8": "F2",
  "18755671-6": "F1",
  "18755777-1": "F1",
  "18760025-1": "F1",
  "18760366-8": "F1",
  "18762108-9": "F1",
  "18763733-3": "F1",
  "18774841-0": "F2",
  "18776852-7": "F1",
  "18780878-2": "F1",
  "18788951-0": "F1",
  "18794700-6": "F1",
  "18798193-K": "F1",
  "18799809-3": "F1",
  "18801203-5": "F1",
  "18803103-K": "F1",
  "18804691-6": "F1",
  "18804996-6": "F1",
  "18805412-9": "F1",
  "18808627-6": "F1",
  "18812111-K": "F1",
  "18815695-9": "F1",
  "18833971-9": "F1",
  "18834391-0": "F1",
  "18849500-1": "F1",
  "18851875-3": "F1",
  "18863107-K": "F1",
  "18866478-4": "F1",
  "18867000-8": "F1",
  "18867080-6": "F2",
  "18871986-4": "F1",
  "18873449-9": "F1",
  "18874302-1": "F1",
  "18876906-3": "F1",
  "18877663-9": "F1",
  "18878289-2": "F1",
  "18887629-3": "F1",
  "18890674-5": "F1",
  "18890853-5": "F1",
  "18894701-8": "F1",
  "18895549-5": "F1",
  "18895719-6": "F1",
  "18901325-6": "F1",
  "18905422-K": "F1",
  "18908576-1": "F1",
  "18911652-7": "F1",
  "18911680-2": "F1",
  "18920490-6": "F2",
  "18930120-0": "F1",
  "18930592-3": "F1",
  "18937162-4": "F1",
  "18942491-4": "F1",
  "18951935-4": "F1",
  "18951959-1": "F1",
  "18952008-5": "F1",
  "18958799-6": "F1",
  "18958803-8": "F1",
  "18959335-K": "F1",
  "18959489-5": "F1",
  "18964816-2": "F1",
  "18965071-K": "F1",
  "18977936-4": "F1",
  "18982112-3": "F1",
  "18987170-8": "F1",
  "18987781-1": "F1",
  "18988026-K": "F1",
  "18988056-1": "F1",
  "18988880-5": "F1",
  "18994171-4": "F1",
  "19007793-4": "F1",
  "19008553-8": "F1",
  "19010940-2": "F1",
  "19016880-8": "F1",
  "19017033-0": "F1",
  "19017814-5": "F1",
  "19020798-6": "F1",
  "19020890-7": "F1",
  "19021596-2": "F1",
  "19025857-2": "F1",
  "19029281-9": "F1",
  "19031824-9": "F1",
  "19035100-9": "F1",
  "19036314-7": "F2",
  "19043057-K": "F1",
  "19048805-5": "F1",
  "19049832-8": "F1",
  "19050032-2": "F1",
  "19050722-K": "F1",
  "19052225-3": "F1",
  "19052719-0": "F1",
  "19052880-4": "F1",
  "19058816-5": "F1",
  "19058943-9": "F1",
  "19058976-5": "F1",
  "19059076-3": "F1",
  "19059498-K": "F1",
  "19059823-3": "F1",
  "19060259-1": "F1",
  "19069987-0": "F1",
  "19073540-0": "F1",
  "19074956-8": "F1",
  "19075179-1": "F1",
  "19075410-3": "F1",
  "19076009-K": "F1",
  "19083264-3": "F1",
  "19089754-0": "F1",
  "19090802-K": "F1",
  "19093178-1": "F1",
  "19104618-8": "F1",
  "19121783-7": "F1",
  "19126082-1": "F1",
  "19128172-1": "F1",
  "19161049-0": "F1",
  "19170697-8": "F1",
  "19172591-3": "F1",
  "19172817-3": "F1",
  "19175198-1": "F1",
  "19175555-3": "F1",
  "19182069-K": "F2",
  "19182078-9": "F1",
  "19184622-2": "F1",
  "19187854-K": "F1",
  "19195056-9": "F1",
  "19195158-1": "F2",
  "19195890-K": "F1",
  "19196550-7": "F2",
  "19197509-K": "F1",
  "19199247-4": "F1",
  "19199379-9": "F1",
  "19210416-5": "F1",
  "19210623-0": "F1",
  "19216173-8": "F1",
  "19216834-1": "F1",
  "19217099-0": "F1",
  "19220073-3": "F1",
  "19224009-3": "F2",
  "19224732-2": "F2",
  "19224822-1": "F2",
  "19237487-1": "F1",
  "19237711-0": "F1",
  "19241004-5": "F1",
  "19243408-4": "F1",
  "19251614-5": "F1",
  "19261463-5": "F1",
  "19262588-2": "F1",
  "19263172-6": "F1",
  "19264296-5": "F1",
  "19266954-5": "F1",
  "19266999-5": "F1",
  "19272309-4": "F1",
  "19272851-7": "F1",
  "19272862-2": "F1",
  "19273074-0": "F1",
  "19273414-2": "F1",
  "19273836-9": "F1",
  "19274623-K": "F1",
  "19279319-K": "F1",
  "19282060-K": "F1",
  "19285265-K": "F1",
  "19286327-9": "F1",
  "19286936-6": "F1",
  "19293274-2": "F1",
  "19293558-K": "F1",
  "19298733-4": "F1",
  "19298948-5": "F1",
  "19299200-1": "F1",
  "19299672-4": "F1",
  "19303718-6": "F1",
  "19303956-1": "F1",
  "19304603-7": "F1",
  "19313766-0": "F1",
  "19314279-6": "F1",
  "19315590-1": "F1",
  "19317232-6": "F1",
  "19324318-5": "F1",
  "19330732-9": "F1",
  "19335041-0": "F1",
  "19340851-6": "F1",
  "19344815-1": "F1",
  "19346231-6": "F1",
  "19346742-3": "F1",
  "19346909-4": "F1",
  "19353513-5": "F1",
  "19353542-9": "F1",
  "19357648-6": "F1",
  "19359569-3": "F1",
  "19359774-2": "F1",
  "19364152-0": "F1",
  "19364987-4": "F1",
  "19369748-8": "F1",
  "19371666-0": "F1",
  "19373125-2": "F1",
  "19385436-2": "F1",
  "19386887-8": "F1",
  "19388772-4": "F2",
  "19389554-9": "F1",
  "19390381-9": "F1",
  "19391345-8": "F2",
  "19392675-4": "F1",
  "19417956-1": "F1",
  "19429852-8": "F1",
  "19441541-9": "F1",
  "19454932-6": "F1",
  "19462876-5": "F2",
  "19463945-7": "F1",
  "19464299-7": "F2",
  "19472384-9": "F1",
  "19472656-2": "F1",
  "19472863-8": "F1",
  "19477039-1": "F1",
  "19477924-0": "F1",
  "19479779-6": "F2",
  "19480282-K": "F1",
  "19480647-7": "F1",
  "19482521-8": "F1",
  "19485484-6": "F1",
  "19497353-5": "F1",
  "19501910-K": "F1",
  "19503786-8": "F1",
  "19518593-K": "F1",
  "19519143-3": "F1",
  "19531671-6": "F1",
  "19550914-K": "F1",
  "19551028-8": "F1",
  "19562311-2": "F1",
  "19568233-K": "F1",
  "19569901-1": "F1",
  "19570679-4": "F2",
  "19572545-4": "F1",
  "19574817-9": "F1",
  "19574983-3": "F1",
  "19575838-7": "F1",
  "19576118-3": "F1",
  "19578638-0": "F1",
  "19578745-K": "F1",
  "19578880-4": "F1",
  "19579046-9": "F1",
  "19579215-1": "F1",
  "19580904-6": "F1",
  "19587882-K": "F1",
  "19589055-2": "F1",
  "19589071-4": "F1",
  "19590714-5": "F1",
  "19590914-8": "F1",
  "19591607-1": "F1",
  "19591618-7": "F1",
  "19592005-2": "F1",
  "19596368-1": "F1",
  "19603042-5": "F1",
  "19603422-6": "F1",
  "19603827-2": "F1",
  "19604275-K": "F1",
  "19608287-5": "F1",
  "19608329-4": "F1",
  "19608577-7": "F1",
  "19609286-2": "F1",
  "19610469-0": "F1",
  "19611398-3": "F1",
  "19611873-K": "F1",
  "19633790-3": "F1",
  "19634984-7": "F1",
  "19642675-2": "F1",
  "19649394-8": "F2",
  "19650506-7": "F1",
  "19657682-7": "F1",
  "19658604-0": "F1",
  "19670516-3": "F1",
  "19680653-9": "F1",
  "19681722-0": "F1",
  "19683299-8": "F1",
  "19684819-3": "F1",
  "19694262-9": "F1",
  "19696106-2": "F1",
  "19696404-5": "F1",
  "19696446-0": "F1",
  "19698018-0": "F1",
  "19703690-7": "F1",
  "19712936-0": "F2",
  "19715018-1": "F1",
  "19715213-3": "F1",
  "19715844-1": "F1",
  "19716046-2": "F1",
  "19727691-6": "F1",
  "19729347-0": "F2",
  "19729364-0": "F1",
  "19751080-3": "F1",
  "19757797-5": "F1",
  "19766125-9": "F1",
  "19768312-0": "F1",
  "19786337-4": "F1",
  "19789892-5": "F1",
  "19794828-0": "F1",
  "19794987-2": "F2",
  "19795588-0": "F1",
  "19804112-2": "F1",
  "19805885-8": "F1",
  "19806077-1": "F1",
  "19806335-5": "F1",
  "19808108-6": "F1",
  "19808948-6": "F1",
  "19810672-0": "F1",
  "19812447-8": "F1",
  "19820692-K": "F2",
  "19821882-0": "F1",
  "19826398-2": "F1",
  "19833896-6": "F1",
  "19846898-3": "F1",
  "19849594-8": "F1",
  "19849748-7": "F1",
  "19853082-4": "F1",
  "19854321-7": "F1",
  "19858503-3": "F1",
  "19858793-1": "F1",
  "19864729-2": "F1",
  "19864794-2": "F1",
  "19865397-7": "F1",
  "19866061-2": "F1",
  "19868482-1": "F1",
  "19873896-4": "F1",
  "19874661-4": "F1",
  "19877217-8": "F1",
  "19878009-K": "F1",
  "19880555-6": "F1",
  "19884572-8": "F1",
  "19894688-5": "F1",
  "19897618-0": "F1",
  "19897979-1": "F1",
  "19899684-K": "F1",
  "19922385-2": "F1",
  "19923946-5": "F1",
  "19926064-2": "F1",
  "19944232-5": "F1",
  "19946164-8": "F1",
  "19954071-8": "F1",
  "19959920-8": "F1",
  "19984034-7": "F1",
  "20008388-1": "F1",
  "20009061-6": "F1",
  "20024681-0": "F1",
  "20024811-2": "F1",
  "20025296-9": "F1",
  "20028643-K": "F1",
  "20030303-2": "F1",
  "20030909-K": "F1",
  "20031077-2": "F1",
  "20031139-6": "F1",
  "20032524-9": "F1",
  "20038539-K": "F1",
  "20045863-K": "F1",
  "20046398-6": "F1",
  "20047740-5": "F1",
  "20055025-0": "F1",
  "20061475-5": "F1",
  "20070048-1": "F1",
  "20070952-7": "F1",
  "20079331-5": "F1",
  "20083323-6": "F1",
  "20084654-0": "F1",
  "20087585-0": "F1",
  "20094808-4": "F1",
  "20095090-9": "F1",
  "20095533-1": "F1",
  "20095880-2": "F1",
  "20103505-8": "F1",
  "20106634-4": "F1",
  "20115354-9": "F1",
  "20115454-5": "F1",
  "20116422-2": "F1",
  "20116910-0": "F1",
  "20141740-6": "F1",
  "20143887-K": "F1",
  "20149017-0": "F1",
  "20150738-3": "F1",
  "20150830-4": "F1",
  "20179026-3": "F1",
  "20179377-7": "F1",
  "20179581-8": "F1",
  "20188615-5": "F1",
  "20193331-5": "F1",
  "20197502-6": "F1",
  "20199769-0": "F1",
  "20202495-5": "F1",
  "20214875-1": "F1",
  "20215031-4": "F1",
  "20225560-4": "F1",
  "20235072-0": "F1",
  "20256622-7": "F1",
  "20257694-K": "F1",
  "20268447-5": "F1",
  "20269396-2": "F1",
  "20269697-K": "F1",
  "20279386-K": "F1",
  "20304829-7": "F1",
  "20305025-9": "F1",
  "20316510-2": "F1",
  "20324589-0": "F1",
  "20335450-9": "F2",
  "20338927-2": "F1",
  "20342296-2": "F1",
  "20350935-9": "F1",
  "20352763-2": "F1",
  "20352967-8": "F1",
  "20353791-3": "F1",
  "20354015-9": "F1",
  "20365226-7": "F1",
  "20369870-4": "F1",
  "20370396-1": "F1",
  "20371068-2": "F1",
  "20372420-9": "F1",
  "20372879-4": "F1",
  "20377202-5": "F1",
  "20385010-7": "F1",
  "20388783-3": "F1",
  "20399355-2": "F1",
  "20411837-K": "F1",
  "20412474-4": "F1",
  "20442547-7": "F1",
  "20460755-9": "F2",
  "20462706-1": "F1",
  "20463068-2": "F1",
  "20464196-K": "F1",
  "20492485-6": "F1",
  "20503094-8": "F1",
  "20510914-5": "F1",
  "20515024-2": "F1",
  "20527873-7": "F1",
  "20532399-6": "F1",
  "20536624-5": "F1",
  "20543755-K": "F1",
  "20569006-9": "F1",
  "20571517-7": "F1",
  "20571926-1": "F1",
  "20574504-1": "F1",
  "20635044-K": "F1",
  "20657097-0": "F1",
  "20661651-2": "F1",
  "20662772-7": "F1",
  "20672043-3": "F1",
  "20686433-8": "F1",
  "20706793-8": "F1",
  "20732671-2": "F1",
  "20745917-8": "F1",
  "20750921-3": "F1",
  "20751234-6": "F1",
  "20802856-1": "F1",
  "20803385-9": "F1",
  "20852893-9": "F1",
  "20872226-3": "F1",
  "20883473-8": "F2",
  "20898635-K": "F1",
  "20899412-3": "F1",
  "20906897-4": "F1",
  "20916570-8": "F1",
  "20936325-9": "F1",
  "20947842-0": "F1",
  "20950781-1": "F1",
  "20955248-5": "F1",
  "20982959-2": "F1",
  "21006264-5": "F1",
  "21007859-2": "F1",
  "21019641-2": "F1",
  "21036009-3": "F1",
  "21066718-0": "F1",
  "21091161-8": "F1",
  "21093955-5": "F1",
  "21094710-8": "F1",
  "21104163-3": "F1",
  "21104395-4": "F1",
  "21104687-2": "F1",
  "21105135-3": "F1",
  "21143742-1": "F1",
  "21154800-2": "F1",
  "21185165-1": "F2",
  "21192182-K": "F1",
  "21197805-8": "F1",
  "21207826-3": "F1",
  "21211914-8": "F1",
  "21258825-3": "F1",
  "21279115-6": "F1",
  "21283419-K": "F1",
  "21313513-9": "F1",
  "21315711-6": "F1",
  "21319566-2": "F1",
  "21320607-9": "F1",
  "21324725-5": "F1",
  "21337260-2": "F1",
  "21339850-4": "F1",
  "21341599-9": "F1",
  "21368127-3": "F1",
  "21375272-3": "F1",
  "21376858-1": "F1",
  "21378185-5": "F1",
  "21417617-3": "F1",
  "21424371-7": "F1",
  "21444116-0": "F1",
  "21460260-1": "F1",
  "21476678-7": "F1",
  "21491703-3": "F1",
  "21503295-7": "F1",
  "21522607-7": "F1",
  "21538159-5": "F1",
  "21539934-6": "F1",
  "21542766-8": "F1",
  "21569739-8": "F1",
  "21575536-3": "F1",
  "21577521-6": "F1",
  "21589188-7": "F1",
  "21616614-0": "F1",
  "21642391-7": "F1",
  "21699519-8": "F1",
  "21702366-1": "F1",
  "21749521-0": "F1",
  "21761396-5": "F1",
  "21766095-5": "F1",
  "21768727-6": "F1",
  "21823102-0": "F1",
  "21867284-1": "F1",
  "21876842-3": "F1",
  "21895858-3": "F1",
  "21925700-7": "F1",
  "21958360-5": "F1",
  "21961896-4": "F1",
  "21968927-6": "F1",
  "22015298-7": "F1",
  "22023932-2": "F1",
  "22175354-2": "F1",
  "22230361-3": "F1",
  "22265841-1": "F1",
  "22272609-3": "F1",
  "22282267-K": "F1",
  "22296673-6": "F1",
  "22320148-2": "F1",
  "22355646-9": "F1",
  "22385012-K": "F1",
  "22405474-2": "F1",
  "22420068-4": "F1",
  "22456873-8": "F1",
  "22949024-9": "F1",
  "23030618-4": "F1",
  "23392353-2": "F1",
  "23839043-5": "F1",
  "23962461-8": "F1",
  "24074915-7": "F1",
  "24125542-5": "F1",
  "24157393-1": "F1",
  "24293978-6": "F1",
  "24386676-6": "F1",
  "24441667-5": "F1",
  "24671686-2": "F1",
  "24814075-5": "F1",
  "25011452-4": "F1",
  "25340828-6": "F1",
  "25419676-2": "F1",
  "25618303-K": "F1",
  "25751556-7": "F1",
  "25952336-2": "F1",
  "26058621-1": "F1",
  "26072631-5": "F1",
  "26078930-9": "F1",
  "26264900-8": "F1",
  "26379535-0": "F1",
  "26453693-6": "F1",
  "26466539-6": "F1",
  "26650047-5": "F1",
  "26669871-2": "F1",
  "26766838-8": "F1",
  "26943952-1": "F1",
  "27112404-K": "F1",
  "27141361-0": "F1",
  "27438765-3": "F1",
  "27586765-9": "F1",
  "27959802-4": "F1",
  "28865858-7": "F1",
  "3947947-8": "F1",
  "4558544-1": "F1",
  "5387779-6": "F1",
  "5437303-1": "F1",
  "5515418-K": "F1",
  "5538729-K": "F1",
  "5563899-3": "F1",
  "5570178-4": "F1",
  "5596422-K": "F1",
  "5628263-7": "F1",
  "5680387-4": "F1",
  "5685182-8": "F1",
  "5694844-9": "F1",
  "5842075-1": "F1",
  "5848568-3": "F1",
  "5904689-6": "F1",
  "5921446-2": "F1",
  "5989864-7": "F1",
  "6006696-5": "F1",
  "6081965-3": "F1",
  "6088856-6": "F1",
  "6206055-7": "F1",
  "6210906-8": "F1",
  "6215504-3": "F1",
  "6250857-4": "F1",
  "6271633-9": "F1",
  "6290879-3": "F1",
  "6323184-3": "F1",
  "6331182-0": "F1",
  "6342449-8": "F1",
  "6395629-5": "F1",
  "6437339-0": "F1",
  "6462549-7": "F1",
  "6473923-9": "F1",
  "6513014-9": "F1",
  "6522106-3": "F1",
  "6531141-0": "F1",
  "6538954-1": "F1",
  "6571200-8": "F1",
  "6579885-9": "F1",
  "6596808-8": "F1",
  "6603356-2": "F1",
  "6618452-8": "F1",
  "6619925-8": "F1",
  "6647111-K": "F1",
  "6661131-0": "F1",
  "6669798-3": "F1",
  "6671526-4": "F1",
  "6678207-7": "F1",
  "6683813-7": "F2",
  "6683838-2": "F2",
  "6738362-1": "F1",
  "6741750-K": "F1",
  "6753027-6": "F1",
  "6765164-2": "F1",
  "6765174-K": "F1",
  "6770960-8": "F2",
  "6781976-4": "F1",
  "6793797-K": "F1",
  "6798662-8": "F1",
  "6809639-1": "F1",
  "6845381-K": "F1",
  "6873221-2": "F1",
  "6874909-3": "F1",
  "6914580-9": "F1",
  "6919921-6": "F1",
  "6949129-4": "F1",
  "6962874-5": "F1",
  "6996841-4": "F1",
  "7002836-0": "F1",
  "7009634-K": "F1",
  "7018186-K": "F1",
  "7018696-9": "F1",
  "7029624-1": "F1",
  "7044563-8": "F1",
  "7045953-1": "F1",
  "7053869-5": "F1",
  "7071933-9": "F1",
  "7079218-4": "F1",
  "7136537-9": "F1",
  "7137731-8": "F1",
  "7139302-K": "F1",
  "7141921-5": "F1",
  "7144845-2": "F1",
  "7146483-0": "F1",
  "7151130-8": "F1",
  "7170320-7": "F1",
  "7173584-2": "F1",
  "7197648-3": "F1",
  "7202591-1": "F1",
  "7206973-0": "F1",
  "7213045-6": "F1",
  "7223621-1": "F1",
  "7252974-K": "F1",
  "7272071-7": "F1",
  "7276549-4": "F1",
  "7281231-K": "F1",
  "7288078-1": "F1",
  "7291898-3": "F1",
  "7310857-8": "F1",
  "7311438-1": "F1",
  "7329271-9": "F1",
  "7331046-6": "F1",
  "7331366-K": "F1",
  "7333095-5": "F2",
  "7335792-6": "F1",
  "7337408-1": "F2",
  "7337858-3": "F1",
  "7341945-K": "F1",
  "7350749-9": "F1",
  "7351423-1": "F1",
  "7351641-2": "F1",
  "7382485-0": "F1",
  "7386955-2": "F1",
  "7388709-7": "F1",
  "7390238-K": "F1",
  "7400106-8": "F1",
  "7405888-4": "F1",
  "7414816-6": "F1",
  "7420314-0": "F1",
  "7420982-3": "F1",
  "7423128-4": "F1",
  "7428817-0": "F1",
  "7429245-3": "F2",
  "7441567-9": "F1",
  "7441999-2": "F1",
  "7445671-5": "F1",
  "7447499-3": "F1",
  "7448356-9": "F1",
  "7451942-3": "F1",
  "7462122-8": "F1",
  "7464333-7": "F2",
  "7466749-K": "F1",
  "7475204-7": "F1",
  "7485860-0": "F1",
  "7487689-7": "F1",
  "7488123-8": "F1",
  "7529822-6": "F1",
  "7535718-4": "F1",
  "7536542-K": "F1",
  "7541814-0": "F1",
  "7544306-4": "F1",
  "7551616-9": "F1",
  "7552005-0": "F1",
  "7553949-5": "F1",
  "7555317-K": "F2",
  "7557228-K": "F1",
  "7559699-5": "F1",
  "7568947-0": "F1",
  "7569152-1": "F1",
  "7571547-1": "F1",
  "7580563-2": "F1",
  "7584007-1": "F1",
  "7591295-1": "F1",
  "7592232-9": "F1",
  "7592239-6": "F1",
  "7599596-2": "F1",
  "7600206-1": "F1",
  "7605573-4": "F1",
  "7614152-5": "F1",
  "7614398-6": "F1",
  "7616291-3": "F1",
  "7616584-K": "F1",
  "7631894-8": "F1",
  "7634834-0": "F1",
  "7640692-8": "F1",
  "7642071-8": "F1",
  "7642408-K": "F1",
  "7650466-0": "F1",
  "7655700-4": "F1",
  "7663903-5": "F1",
  "7673570-0": "F1",
  "7676622-3": "F1",
  "7679389-1": "F1",
  "7683290-0": "F1",
  "7683291-9": "F1",
  "7683476-8": "F1",
  "7690419-7": "F1",
  "7692933-5": "F1",
  "7701733-K": "F1",
  "7702776-9": "F1",
  "7702790-4": "F1",
  "7704608-9": "F1",
  "7705523-1": "F1",
  "7705690-4": "F1",
  "7711931-0": "F1",
  "7714233-9": "F1",
  "7715798-0": "F1",
  "7716323-9": "F1",
  "7717909-7": "F1",
  "7723923-5": "F1",
  "7724916-8": "F1",
  "7725204-5": "F1",
  "7729518-6": "F1",
  "7729647-6": "F1",
  "7748321-7": "F1",
  "7751538-0": "F1",
  "7754060-1": "F1",
  "7754675-8": "F1",
  "7754814-9": "F1",
  "7756241-9": "F1",
  "7758165-0": "F1",
  "7759048-K": "F1",
  "7765192-6": "F1",
  "7766468-8": "F2",
  "7766710-5": "F1",
  "7768711-4": "F1",
  "7794117-7": "F1",
  "7798551-4": "F1",
  "7800637-4": "F1",
  "7802210-8": "F1",
  "7803885-3": "F1",
  "7810509-7": "F1",
  "7817912-0": "F1",
  "7822791-5": "F1",
  "7824523-9": "F1",
  "7825223-5": "F1",
  "7825892-6": "F1",
  "7830201-1": "F1",
  "7831570-9": "F1",
  "7836918-3": "F1",
  "7838813-7": "F1",
  "7838825-0": "F1",
  "7840790-5": "F1",
  "7847669-9": "F1",
  "7853165-7": "F1",
  "7853370-6": "F1",
  "7859652-K": "F1",
  "7861229-0": "F1",
  "7863568-1": "F1",
  "7865846-0": "F1",
  "7866047-3": "F1",
  "7866533-5": "F1",
  "7867858-5": "F1",
  "7868993-5": "F1",
  "7870819-0": "F1",
  "7870947-2": "F1",
  "7871263-5": "F1",
  "7878249-8": "F1",
  "7879909-9": "F1",
  "7881032-7": "F1",
  "7884621-6": "F1",
  "7906096-8": "F1",
  "7906474-2": "F1",
  "7907322-9": "F1",
  "7910736-0": "F1",
  "7911631-9": "F1",
  "7915546-2": "F1",
  "7918554-K": "F1",
  "7918642-2": "F1",
  "7921912-6": "F2",
  "7927457-7": "F1",
  "7930328-3": "F1",
  "7932078-1": "F1",
  "7940390-3": "F1",
  "7940887-5": "F1",
  "7943468-K": "F1",
  "7952729-7": "F1",
  "7956771-K": "F1",
  "7957438-4": "F1",
  "7958837-7": "F1",
  "7959732-5": "F1",
  "7961372-K": "F1",
  "7961850-0": "F1",
  "7963266-K": "F1",
  "7964108-1": "F1",
  "7964726-8": "F1",
  "7968807-K": "F1",
  "7968922-K": "F1",
  "7969340-5": "F1",
  "7969342-1": "F1",
  "7971483-6": "F1",
  "7973453-5": "F1",
  "7977489-8": "F1",
  "7988208-9": "F1",
  "7990184-9": "F1",
  "7994096-8": "F1",
  "7994733-4": "F1",
  "7997923-6": "F1",
  "8010233-K": "F1",
  "8014214-5": "F1",
  "8015375-9": "F1",
  "8021444-8": "F1",
  "8022690-K": "F1",
  "8024036-8": "F1",
  "8024059-7": "F1",
  "8029759-9": "F1",
  "8031597-K": "F1",
  "8034518-6": "F2",
  "8035055-4": "F1",
  "8050662-7": "F1",
  "8051099-3": "F1",
  "8051523-5": "F1",
  "8055687-K": "F1",
  "8058284-6": "F1",
  "8058686-8": "F1",
  "8069715-5": "F1",
  "8074818-3": "F1",
  "8075444-2": "F1",
  "8075447-7": "F1",
  "8077836-8": "F1",
  "8080380-K": "F1",
  "8081809-2": "F1",
  "8085583-4": "F1",
  "8092269-8": "F1",
  "8096116-2": "F1",
  "8100504-4": "F1",
  "8101486-8": "F1",
  "8101955-K": "F1",
  "8103974-7": "F2",
  "8108150-6": "F2",
  "8109217-6": "F1",
  "8124267-4": "F1",
  "8130402-5": "F1",
  "8131337-7": "F1",
  "8134435-3": "F1",
  "8134850-2": "F1",
  "8137756-1": "F1",
  "8148391-4": "F1",
  "8149081-3": "F1",
  "8151807-6": "F1",
  "8155111-1": "F2",
  "8157036-1": "F1",
  "8158011-1": "F1",
  "8162597-2": "F2",
  "8170853-3": "F1",
  "8172955-7": "F1",
  "8174215-4": "F1",
  "8176778-5": "F1",
  "8176853-6": "F1",
  "8178896-0": "F1",
  "8180543-1": "F1",
  "8181187-3": "F2",
  "8187125-6": "F1",
  "8188206-1": "F1",
  "8188283-5": "F1",
  "8191246-7": "F1",
  "8192850-9": "F1",
  "8193957-8": "F2",
  "8195197-7": "F1",
  "8198599-5": "F1",
  "8200537-4": "F1",
  "8205788-9": "F1",
  "8207664-6": "F1",
  "8207917-3": "F1",
  "8213246-5": "F1",
  "8214418-8": "F1",
  "8216478-2": "F3",
  "8217440-0": "F1",
  "8217500-8": "F1",
  "8220890-9": "F1",
  "8223009-2": "F1",
  "8226449-3": "F1",
  "8229447-3": "F1",
  "8230958-6": "F1",
  "8232870-K": "F1",
  "8232990-0": "F1",
  "8233445-9": "F1",
  "8233803-9": "F2",
  "8238505-3": "F1",
  "8241459-2": "F1",
  "8241867-9": "F1",
  "8243312-0": "F1",
  "8244067-4": "F1",
  "8246482-4": "F1",
  "8250584-9": "F1",
  "8251276-4": "F1",
  "8251545-3": "F1",
  "8264615-9": "F1",
  "8266014-3": "F1",
  "8267043-2": "F1",
  "8272572-5": "F1",
  "8273015-K": "F1",
  "8277784-9": "F1",
  "8278402-0": "F1",
  "8286031-2": "F1",
  "8286593-4": "F1",
  "8296208-5": "F1",
  "8297350-8": "F1",
  "8299554-4": "F1",
  "8303582-K": "F1",
  "8304705-4": "F1",
  "8309871-6": "F1",
  "8313686-3": "F1",
  "8316792-0": "F1",
  "8323434-2": "F1",
  "8326348-2": "F1",
  "8327273-2": "F2",
  "8327900-1": "F2",
  "8335687-1": "F1",
  "8340044-7": "F1",
  "8354784-7": "F1",
  "8355182-8": "F1",
  "8359222-2": "F1",
  "8363766-8": "F1",
  "8369382-7": "F1",
  "8369725-3": "F1",
  "8370911-1": "F1",
  "8371451-4": "F1",
  "8372362-9": "F1",
  "8388768-0": "F1",
  "8389394-K": "F1",
  "8392580-9": "F1",
  "8392861-1": "F1",
  "8399741-9": "F1",
  "8400360-3": "F1",
  "8410854-5": "F1",
  "8413439-2": "F1",
  "8415590-K": "F1",
  "8417094-1": "F1",
  "8429526-4": "F1",
  "8439220-0": "F1",
  "8439425-4": "F1",
  "8444193-7": "F1",
  "8451872-7": "F1",
  "8453662-8": "F1",
  "8454895-2": "F1",
  "8455112-0": "F1",
  "8455654-8": "F1",
  "8460042-3": "F1",
  "8460271-K": "F1",
  "8462377-6": "F1",
  "8462884-0": "F2",
  "8463746-7": "F2",
  "8472861-6": "F1",
  "8473881-6": "F1",
  "8474715-7": "F1",
  "8475720-9": "F1",
  "8476168-0": "F1",
  "8478768-K": "F1",
  "8482754-1": "F1",
  "8483274-K": "F1",
  "8483610-9": "F1",
  "8483664-8": "F1",
  "8489702-7": "F1",
  "8492509-8": "F1",
  "8492551-9": "F1",
  "8495767-4": "F1",
  "8497474-9": "F1",
  "8499869-9": "F1",
  "8505816-9": "F1",
  "8507355-9": "F1",
  "8509114-K": "F1",
  "8514743-9": "F1",
  "8517816-4": "F1",
  "8546393-4": "F1",
  "8553599-4": "F1",
  "8556255-K": "F1",
  "8556439-0": "F1",
  "8557859-6": "F1",
  "8560763-4": "F1",
  "8562230-7": "F1",
  "8563266-3": "F1",
  "8565414-4": "F1",
  "8565609-0": "F1",
  "8567558-3": "F1",
  "8568585-6": "F1",
  "8569718-8": "F1",
  "8576488-8": "F1",
  "8579589-9": "F1",
  "8580564-9": "F1",
  "8580665-3": "F1",
  "8581686-1": "F1",
  "8589489-7": "F1",
  "8590137-0": "F1",
  "8594419-3": "F1",
  "8597582-K": "F1",
  "8598771-2": "F1",
  "8600253-1": "F1",
  "8602994-4": "F1",
  "8606148-1": "F1",
  "8606153-8": "F1",
  "8608192-K": "F1",
  "8609358-8": "F1",
  "8614480-8": "F1",
  "8616864-2": "F1",
  "8617641-6": "F1",
  "8620147-K": "F1",
  "8622040-7": "F1",
  "8623984-1": "F1",
  "8625096-9": "F2",
  "8627891-K": "F2",
  "8632327-3": "F1",
  "8643848-8": "F1",
  "8648689-K": "F1",
  "8656908-6": "F1",
  "8663903-3": "F1",
  "8671091-9": "F1",
  "8672886-9": "F1",
  "8678188-3": "F2",
  "8683154-6": "F1",
  "8689729-6": "F1",
  "8698295-1": "F1",
  "8704345-2": "F1",
  "8708298-9": "F1",
  "8709965-2": "F1",
  "8717210-4": "F1",
  "8720428-6": "F1",
  "8722118-0": "F1",
  "8723128-3": "F2",
  "8724156-4": "F2",
  "8725315-5": "F1",
  "8730221-0": "F1",
  "8730353-5": "F1",
  "8730652-6": "F1",
  "8732447-8": "F1",
  "8743512-1": "F1",
  "8746155-6": "F1",
  "8750628-2": "F1",
  "8754718-3": "F1",
  "8755028-1": "F1",
  "8756963-2": "F1",
  "8758629-4": "F1",
  "8760644-9": "F1",
  "8764622-K": "F1",
  "8765352-8": "F1",
  "8767133-K": "F1",
  "8776668-3": "F1",
  "8777066-4": "F1",
  "8784539-7": "F1",
  "8786554-1": "F1",
  "8794664-9": "F1",
  "8797464-2": "F1",
  "8799372-8": "F1",
  "8803227-6": "F2",
  "8803860-6": "F1",
  "8807142-5": "F1",
  "8807319-3": "F1",
  "8811079-K": "F1",
  "8812701-3": "F1",
  "8812777-3": "F1",
  "8813481-8": "F1",
  "8813922-4": "F1",
  "8818297-9": "F1",
  "8820505-7": "F1",
  "8827031-2": "F1",
  "8833647-K": "F1",
  "8836118-0": "F1",
  "8840366-5": "F1",
  "8841325-3": "F1",
  "8842107-8": "F1",
  "8844023-4": "F2",
  "8845246-1": "F1",
  "8855265-2": "F1",
  "8859750-8": "F1",
  "8863223-0": "F1",
  "8869549-6": "F1",
  "8871549-7": "F1",
  "8871732-5": "F1",
  "8873806-3": "F1",
  "8874427-6": "F1",
  "8875254-6": "F1",
  "8875799-8": "F1",
  "8876496-K": "F1",
  "8876687-3": "F1",
  "8877954-1": "F1",
  "8878195-3": "F1",
  "8885022-K": "F1",
  "8885354-7": "F1",
  "8887236-3": "F1",
  "8890045-6": "F1",
  "8892963-2": "F1",
  "8895511-0": "F1",
  "8899545-7": "F1",
  "8901440-9": "F1",
  "8901893-5": "F1",
  "8901931-1": "F1",
  "8902426-9": "F1",
  "8903769-7": "F1",
  "8905737-K": "F1",
  "8905774-4": "F1",
  "8906369-8": "F1",
  "8906562-3": "F1",
  "8911070-K": "F1",
  "8915082-5": "F1",
  "8916322-6": "F1",
  "8924508-7": "F1",
  "8925338-1": "F1",
  "8925462-0": "F1",
  "8925929-0": "F1",
  "8933401-2": "F1",
  "8935060-3": "F1",
  "8935786-1": "F1",
  "8935902-3": "F1",
  "8936587-2": "F1",
  "8938574-1": "F1",
  "8940889-K": "F1",
  "8941976-K": "F1",
  "8942901-3": "F1",
  "8944593-0": "F1",
  "8946483-8": "F1",
  "8947346-2": "F1",
  "8949324-2": "F1",
  "8949417-6": "F1",
  "8950526-7": "F1",
  "8954569-2": "F1",
  "8960010-3": "F1",
  "8963541-1": "F2",
  "8973089-9": "F1",
  "8980033-1": "F1",
  "8982370-6": "F1",
  "8983537-2": "F1",
  "8984435-5": "F2",
  "8984698-6": "F1",
  "8991495-7": "F1",
  "8997020-2": "F1",
  "8998006-2": "F1",
  "9007341-9": "F1",
  "9010360-1": "F1",
  "9012543-5": "F1",
  "9014889-3": "F1",
  "9016479-1": "F1",
  "9018682-5": "F1",
  "9021799-2": "F1",
  "9023011-5": "F1",
  "9023554-0": "F1",
  "9025682-3": "F1",
  "9044304-6": "F1",
  "9046382-9": "F1",
  "9051099-1": "F1",
  "9052042-3": "F1",
  "9053654-0": "F2",
  "9059799-K": "F1",
  "9059829-5": "F1",
  "9063877-7": "F1",
  "9073809-7": "F1",
  "9077651-7": "F1",
  "9080842-7": "F1",
  "9081125-8": "F1",
  "9082120-2": "F1",
  "9084482-2": "F1",
  "9090971-1": "F1",
  "9094752-4": "F1",
  "9096346-5": "F1",
  "9101555-2": "F1",
  "9102139-0": "F1",
  "9103422-0": "F1",
  "9106115-5": "F1",
  "9106649-1": "F1",
  "9107961-5": "F1",
  "9110511-K": "F1",
  "9112733-4": "F1",
  "9115168-5": "F1",
  "9115868-K": "F1",
  "9115945-7": "F1",
  "9116112-5": "F1",
  "9116394-2": "F1",
  "9116635-6": "F1",
  "9117445-6": "F1",
  "9117969-5": "F1",
  "9118028-6": "F1",
  "9118423-0": "F1",
  "9119301-9": "F1",
  "9120168-2": "F1",
  "9125460-3": "F1",
  "9127137-0": "F1",
  "9133955-2": "F1",
  "9134351-7": "F1",
  "9135013-0": "F1",
  "9137723-3": "F1",
  "9138192-3": "F1",
  "9138299-7": "F1",
  "9141114-8": "F1",
  "9141283-7": "F1",
  "9144722-3": "F1",
  "9146035-1": "F1",
  "9146566-3": "F2",
  "9148223-1": "F1",
  "9148664-4": "F1",
  "9148848-5": "F1",
  "9162927-5": "F1",
  "9165598-5": "F1",
  "9169024-1": "F1",
  "9172087-6": "F1",
  "9173380-3": "F1",
  "9175641-2": "F1",
  "9175642-0": "F1",
  "9176202-1": "F1",
  "9176982-4": "F1",
  "9179016-5": "F1",
  "9180536-7": "F2",
  "9182203-2": "F1",
  "9182335-7": "F1",
  "9183866-4": "F1",
  "9185015-K": "F1",
  "9189097-6": "F1",
  "9192421-8": "F1",
  "9193459-0": "F1",
  "9197717-6": "F1",
  "9198283-8": "F1",
  "9198933-6": "F1",
  "9199327-9": "F1",
  "9200671-9": "F1",
  "9200880-0": "F1",
  "9201098-8": "F1",
  "9201735-4": "F1",
  "9202731-7": "F1",
  "9203002-4": "F1",
  "9204370-3": "F1",
  "9204607-9": "F1",
  "9220576-2": "F2",
  "9221410-9": "F1",
  "9221900-3": "F1",
  "9222013-3": "F1",
  "9223436-3": "F1",
  "9228758-0": "F1",
  "9228919-2": "F1",
  "9231737-4": "F1",
  "9233216-0": "F1",
  "9233269-1": "F1",
  "9233271-3": "F1",
  "9249903-0": "F1",
  "9258436-4": "F1",
  "9258525-5": "F1",
  "9263201-6": "F1",
  "9263619-4": "F1",
  "9264540-1": "F1",
  "9266743-K": "F1",
  "9267951-9": "F2",
  "9270355-K": "F1",
  "9271921-9": "F1",
  "9273559-1": "F1",
  "9274831-6": "F1",
  "9276460-5": "F1",
  "9278744-3": "F1",
  "9279680-9": "F1",
  "9281830-6": "F1",
  "9283710-6": "F1",
  "9284993-7": "F1",
  "9285053-6": "F1",
  "9285584-8": "F1",
  "9287014-6": "F2",
  "9288310-8": "F1",
  "9288311-6": "F1",
  "9289923-3": "F1",
  "9290031-2": "F1",
  "9291369-4": "F1",
  "9294390-9": "F1",
  "9294874-9": "F1",
  "9295068-9": "F1",
  "9295310-6": "F1",
  "9295960-0": "F2",
  "9296144-3": "F1",
  "9303831-2": "F1",
  "9306400-3": "F1",
  "9308105-6": "F1",
  "9310335-1": "F1",
  "9310397-1": "F1",
  "9312177-5": "F1",
  "9316784-8": "F1",
  "9317559-K": "F1",
  "9318888-8": "F1",
  "9322162-1": "F1",
  "9324516-4": "F1",
  "9325198-9": "F1",
  "9325284-5": "F1",
  "9327540-3": "F1",
  "9327766-K": "F1",
  "9329748-2": "F1",
  "9329826-8": "F1",
  "9331245-7": "F1",
  "9333599-6": "F1",
  "9334897-4": "F1",
  "9336610-7": "F1",
  "9337029-5": "F1",
  "9338016-9": "F1",
  "9339311-2": "F1",
  "9344481-7": "F1",
  "9344873-1": "F1",
  "9347061-3": "F1",
  "9348870-9": "F1",
  "9351977-9": "F1",
  "9359536-K": "F1",
  "9360128-9": "F1",
  "9364569-3": "F1",
  "9366861-8": "F1",
  "9368155-K": "F1",
  "9370511-4": "F1",
  "9372894-7": "F1",
  "9376334-3": "F1",
  "9379511-3": "F1",
  "9379580-6": "F1",
  "9379706-K": "F1",
  "9382580-2": "F1",
  "9383490-9": "F1",
  "9392320-0": "F1",
  "9392891-1": "F1",
  "9394975-7": "F1",
  "9396906-5": "F1",
  "9398924-4": "F1",
  "9399012-9": "F1",
  "9401855-2": "F1",
  "9404801-K": "F1",
  "9411969-3": "F1",
  "9412634-7": "F1",
  "9414440-K": "F1",
  "9414790-5": "F1",
  "9416445-1": "F1",
  "9418115-1": "F1",
  "9422075-0": "F1",
  "9423986-9": "F1",
  "9425733-6": "F1",
  "9426075-2": "F1",
  "9426209-7": "F1",
  "9427176-2": "F1",
  "9433471-3": "F1",
  "9440089-9": "F1",
  "9440127-5": "F1",
  "9440690-0": "F2",
  "9440857-1": "F1",
  "9442243-4": "F1",
  "9442983-8": "F2",
  "9444424-1": "F1",
  "9444687-2": "F1",
  "9445075-6": "F1",
  "9446358-0": "F1",
  "9446438-2": "F1",
  "9448229-1": "F1",
  "9448796-K": "F1",
  "9450221-7": "F1",
  "9454611-7": "F1",
  "9455488-8": "F1",
  "9456571-5": "F1",
  "9458137-0": "F1",
  "9461338-8": "F1",
  "9462013-9": "F1",
  "9462588-2": "F1",
  "9462769-9": "F2",
  "9463266-8": "F1",
  "9464960-9": "F2",
  "9465000-3": "F1",
  "9467396-8": "F1",
  "9467578-2": "F1",
  "9469196-6": "F1",
  "9477534-5": "F1",
  "9484395-2": "F1",
  "9486964-1": "F1",
  "9497974-9": "F1",
  "9500655-8": "F1",
  "9501514-K": "F1",
  "9501539-5": "F1",
  "9501952-8": "F1",
  "9502863-2": "F1",
  "9502988-4": "F1",
  "9503525-6": "F1",
  "9504935-4": "F1",
  "9506235-0": "F1",
  "9506335-7": "F1",
  "9509015-K": "F1",
  "9510503-3": "F1",
  "9512230-2": "F1",
  "9512511-5": "F1",
  "9512540-9": "F1",
  "9513894-2": "F1",
  "9516102-2": "F2",
  "9518912-1": "F1",
  "9519273-4": "F1",
  "9519696-9": "F1",
  "9521366-9": "F1",
  "9525106-4": "F1",
  "9525368-7": "F1",
  "9525566-3": "F1",
  "9529710-2": "F1",
  "9530533-4": "F1",
  "9531232-2": "F1",
  "9531518-6": "F1",
  "9533613-2": "F1",
  "9534342-2": "F1",
  "9539567-8": "F1",
  "9540164-3": "F1",
  "9546532-3": "F1",
  "9546722-9": "F1",
  "9548588-K": "F1",
  "9548916-8": "F1",
  "9549337-8": "F1",
  "9549348-3": "F1",
  "9549559-1": "F1",
  "9549668-7": "F1",
  "9551097-3": "F1",
  "9551936-9": "F1",
  "9552439-7": "F1",
  "9552660-8": "F1",
  "9554435-5": "F1",
  "9554851-2": "F1",
  "9556326-0": "F1",
  "9557534-K": "F1",
  "9557544-7": "F1",
  "9557659-1": "F1",
  "9557683-4": "F1",
  "9557972-8": "F2",
  "9558302-4": "F1",
  "9558926-K": "F1",
  "9559712-2": "F1",
  "9560394-7": "F1",
  "9564951-3": "F1",
  "9565338-3": "F2",
  "9565364-2": "F2",
  "9566442-3": "F1",
  "9566593-4": "F1",
  "9567452-6": "F1",
  "9568338-K": "F1",
  "9578495-K": "F2",
  "9587967-5": "F1",
  "9592127-2": "F1",
  "9592731-9": "F1",
  "9593335-1": "F1",
  "9593424-2": "F1",
  "9593688-1": "F1",
  "9593725-K": "F1",
  "9595480-4": "F2",
  "9595502-9": "F1",
  "9596738-8": "F1",
  "9597808-8": "F1",
  "9597873-8": "F1",
  "9605795-4": "F1",
  "9607532-4": "F1",
  "9609033-1": "F1",
  "9610366-2": "F1",
  "9617797-6": "F1",
  "9621438-3": "F1",
  "9621675-0": "F1",
  "9622244-0": "F1",
  "9622815-5": "F1",
  "9623166-0": "F1",
  "9624234-4": "F2",
  "9624916-0": "F1",
  "9625995-6": "F1",
  "9626868-8": "F1",
  "9628556-6": "F1",
  "9630409-9": "F1",
  "9630455-2": "F1",
  "9630862-0": "F1",
  "9631471-K": "F1",
  "9631949-5": "F1",
  "9632342-5": "F1",
  "9633011-1": "F1",
  "9633637-3": "F1",
  "9633697-7": "F1",
  "9635126-7": "F2",
  "9636012-6": "F1",
  "9636303-6": "F1",
  "9638364-9": "F1",
  "9638509-9": "F1",
  "9639094-7": "F1",
  "9640125-6": "F1",
  "9640234-1": "F1",
  "9640300-3": "F1",
  "9640445-K": "F1",
  "9640750-5": "F1",
  "9642123-0": "F1",
  "9644069-3": "F2",
  "9645653-0": "F1",
  "9646199-2": "F1",
  "9646384-7": "F1",
  "9646667-6": "F2",
  "9647644-2": "F1",
  "9648678-2": "F1",
  "9650042-4": "F1",
  "9650173-0": "F1",
  "9651401-8": "F1",
  "9652350-5": "F1",
  "9652761-6": "F1",
  "9653219-9": "F1",
  "9656335-3": "F1",
  "9657618-8": "F1",
  "9658630-2": "F1",
  "9659117-9": "F1",
  "9660235-9": "F1",
  "9670082-2": "F1",
  "9670232-9": "F1",
  "9670804-1": "F2",
  "9674346-7": "F1",
  "9676537-1": "F1",
  "9677230-0": "F1",
  "9680630-2": "F1",
  "9682433-5": "F1",
  "9683586-8": "F1",
  "9687781-1": "F2",
  "9687782-K": "F2",
  "9688184-3": "F1",
  "9690410-K": "F1",
  "9691432-6": "F1",
  "9692116-0": "F1",
  "9693087-9": "F1",
  "9693095-K": "F1",
  "9694916-2": "F2",
  "9696418-8": "F1",
  "9697588-0": "F1",
  "96987050-9": "F1",
  "9698813-3": "F1",
  "9699739-6": "F1",
  "9700086-7": "F1",
  "9700176-6": "F1",
  "9700648-2": "F1",
  "9701681-K": "F1",
  "9707898-K": "F1",
  "9710694-0": "F1",
  "9711091-3": "F1",
  "9711215-0": "F1",
  "9711578-8": "F1",
  "9711876-0": "F1",
  "9711877-9": "F1",
  "9712068-4": "F1",
  "9712176-1": "F1",
  "9716632-3": "F1",
  "9717867-4": "F1",
  "9718065-2": "F2",
  "9719249-9": "F1",
  "9719571-4": "F1",
  "9720656-2": "F1",
  "9720697-K": "F1",
  "9720702-K": "F1",
  "9721000-4": "F1",
  "9721108-6": "F2",
  "9721535-9": "F1",
  "9722196-0": "F1",
  "9722235-5": "F1",
  "9723056-0": "F1",
  "9723732-8": "F1",
  "9723740-9": "F1",
  "9724065-5": "F1",
  "9724551-7": "F1",
  "9727940-3": "F1",
  "9728147-5": "F1",
  "9728428-8": "F1",
  "9729097-0": "F1",
  "9733565-6": "F1",
  "9733762-4": "F1",
  "9736247-5": "F1",
  "9736664-0": "F1",
  "9737605-0": "F1",
  "9738210-7": "F1",
  "9738709-5": "F1",
  "9738915-2": "F1",
  "9739639-6": "F1",
  "9740110-1": "F1",
  "9740240-K": "F1",
  "9741404-1": "F1",
  "9741516-1": "F1",
  "9742392-K": "F1",
  "9743246-5": "F1",
  "9745754-9": "F1",
  "9750855-0": "F1",
  "9751650-2": "F1",
  "9752428-9": "F1",
  "9753078-5": "F1",
  "9753377-6": "F1",
  "9755220-7": "F2",
  "9755377-7": "F1",
  "9758679-9": "F1",
  "9761697-3": "F1",
  "9761967-0": "F1",
  "9762579-4": "F1",
  "9763799-7": "F1",
  "9767701-8": "F1",
  "9770589-5": "F1",
  "9774444-0": "F1",
  "9777140-5": "F1",
  "9782082-1": "F1",
  "9782817-2": "F1",
  "9783103-3": "F1",
  "9789417-5": "F1",
  "9791100-2": "F1",
  "9791868-6": "F1",
  "9791901-1": "F2",
  "9792389-2": "F1",
  "9793523-8": "F1",
  "9799498-6": "F1",
  "9802539-1": "F2",
  "9804590-2": "F1",
  "9805915-6": "F1",
  "9808516-5": "F1",
  "9809410-5": "F1",
  "9810024-5": "F1",
  "9812198-6": "F1",
  "9813206-6": "F1",
  "9814067-0": "F1",
  "9814436-6": "F1",
  "9815953-3": "F2",
  "9817453-2": "F1",
  "9817764-7": "F2",
  "9818430-9": "F1",
  "9819127-5": "F1",
  "9821684-7": "F1",
  "9821735-5": "F1",
  "9823505-1": "F1",
  "9824171-K": "F1",
  "9824455-7": "F1",
  "9824589-8": "F1",
  "9825179-0": "F1",
  "9826002-1": "F1",
  "9827695-5": "F1",
  "9827804-4": "F1",
  "9828392-7": "F1",
  "9831508-K": "F1",
  "9833788-1": "F1",
  "9834000-9": "F1",
  "9838678-5": "F1",
  "9841418-5": "F1",
  "9844310-K": "F1",
  "9846141-8": "F1",
  "9848792-1": "F1",
  "9850599-7": "F1",
  "9851359-0": "F1",
  "9852623-4": "F1",
  "9858481-1": "F1",
  "9859191-5": "F1",
  "9860047-7": "F1",
  "9862152-0": "F1",
  "9862769-3": "F1",
  "9863472-K": "F1",
  "9863474-6": "F1",
  "9865260-4": "F1",
  "9866127-1": "F1",
  "9870025-0": "F1",
  "9871057-4": "F1",
  "9873919-K": "F1",
  "9874097-K": "F1",
  "9874232-8": "F1",
  "9875331-1": "F1",
  "9881569-4": "F1",
  "9883492-3": "F1",
  "9887022-9": "F1",
  "9887087-3": "F1",
  "9888440-8": "F1",
  "9889966-9": "F1",
  "9892808-1": "F1",
  "9893178-3": "F1",
  "9895687-5": "F2",
  "9897124-6": "F1",
  "9902874-2": "F1",
  "9907067-6": "F1",
  "9913375-9": "F1",
  "9914075-5": "F1",
  "9915299-0": "F1",
  "9919076-0": "F1",
  "9923222-6": "F1",
  "9923515-2": "F1",
  "9923901-8": "F1",
  "9924137-3": "F1",
  "9926498-5": "F1",
  "9926546-9": "F1",
  "9926700-3": "F1",
  "9926716-K": "F1",
  "9927923-0": "F1",
  "9929865-0": "F1",
  "9930482-0": "F1",
  "9930566-5": "F1",
  "9930635-1": "F1",
  "9930639-4": "F1",
  "9931742-6": "F1",
  "9932879-7": "F1",
  "9934289-7": "F1",
  "9935200-0": "F1",
  "9935421-6": "F1",
  "9938809-9": "F1",
  "9941293-3": "F1",
  "9941955-5": "F1",
  "9942057-K": "F1",
  "9943720-0": "F1",
  "9945167-K": "F1",
  "9945721-K": "F1",
  "9945924-7": "F1",
  "9946263-9": "F1",
  "9946362-7": "F1",
  "9946814-9": "F1",
  "9949629-0": "F1",
  "9949788-2": "F1",
  "9951172-9": "F1",
  "9953243-2": "F1",
  "9953541-5": "F1",
  "9954063-K": "F1",
  "9954730-8": "F1",
  "9955165-8": "F1",
  "9955420-7": "F1",
  "9955714-1": "F1",
  "9957232-9": "F1",
  "9958373-8": "F1",
  "9959802-6": "F1",
  "9964816-3": "F1",
  "9967212-9": "F1",
  "9967254-4": "F1",
  "9967557-8": "F2",
  "9970066-1": "F1",
  "9973260-1": "F1",
  "9976259-4": "F1",
  "9977035-K": "F1",
  "9978784-8": "F1",
  "9983248-7": "F2",
  "9986298-K": "F1",
  "9986897-K": "F1",
  "9992879-4": "F2",
  "9995250-4": "F1",
  "9995970-3": "F1",
  "9996697-1": "F1",
  "9997151-7": "F1",
  "9997913-5": "F1",
  "9998016-8": "F1",
  "9998084-2": "F1",
  "9999395-2": "F1"
};
function toNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string") {
    const normalized = value.trim().replace(/\s+/g, "").replace(/\.(?=\d{3}(?:\D|$))/g, "").replace(/,(?=\d{1,2}(?:\D|$))/g, ".").replace(/[$%]/g, "");
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}
function roundAmount(value) {
  return Math.round((toNumber(value) + Number.EPSILON) * 100) / 100;
}
function cleanRut(value) {
  return String(value ?? "").replace(/\./g, "").replace(/\s+/g, "").trim().toUpperCase();
}
function splitRutParts(value) {
  const cleaned = cleanRut(value);
  const compact = cleaned.replace(/-/g, "");
  if (!compact) {
    return {
      body: "",
      dv: "",
      formatted: ""
    };
  }
  const body = compact.slice(0, -1);
  const dv = compact.slice(-1);
  return {
    body,
    dv,
    formatted: body && dv ? `${body}-${dv}` : compact
  };
}
function getMonthPadded(value) {
  return String(Math.trunc(toNumber(value))).padStart(2, "0");
}
function getYear(value) {
  return String(Math.trunc(toNumber(value)));
}
function buildDocumentNumber(row) {
  return splitRutParts(row["Rut del Trabajador"]).formatted;
}
function isTransformableSourceRow(row) {
  return Boolean(cleanRut(row["Rut del Trabajador"]) && cleanRut(row["Rut de la Empresa"]));
}
const NON_SUMMABLE_SOURCE_COLUMNS = /* @__PURE__ */ new Set([
  "Año",
  "Mes",
  "Rut de la Empresa",
  "Rut del Trabajador",
  "Código de Contrato",
  "Nombre",
  "Apellido Paterno",
  "Apellido Materno",
  "Área",
  "Centro Costo (cod)",
  "Centro Costo"
]);
function buildContractCode(row) {
  const workerRut = cleanRut(row["Rut del Trabajador"]);
  if (workerRut && MAESTRO_FICHA_LOOKUP[workerRut]) {
    return MAESTRO_FICHA_LOOKUP[workerRut];
  }
  const rawValue = String(row["Código de Contrato"] ?? "").trim();
  if (!rawValue) {
    return "F1";
  }
  const normalized = rawValue.replace(/\s+/g, "").toUpperCase();
  const codeBody = (normalized.startsWith("F") ? normalized.slice(1) : normalized).replace(
    /^0+(?=\d)/,
    ""
  );
  return `F${codeBody || "1"}`;
}
function buildPersonName(row) {
  const fullName = [row.Nombre, row["Apellido Paterno"], row["Apellido Materno"]].map((part) => String(part ?? "").trim()).filter(Boolean).join(" ");
  return fullName || String(row.Nombre ?? "").trim() || "Sin nombre";
}
function isBlankValue(value) {
  return value === null || value === void 0 || value === "";
}
function mergeSourceRows(rows) {
  if (rows.length <= 1) {
    return rows;
  }
  const groupedRows = rows.reduce((map, row) => {
    const workerRut = cleanRut(row["Rut del Trabajador"]);
    const existingRow = map.get(workerRut);
    if (!existingRow) {
      map.set(workerRut, { ...row });
      return map;
    }
    Object.entries(row).forEach(([column, value]) => {
      if (NON_SUMMABLE_SOURCE_COLUMNS.has(column)) {
        if (isBlankValue(existingRow[column]) && !isBlankValue(value)) {
          existingRow[column] = value;
        }
        return;
      }
      existingRow[column] = roundAmount(toNumber(existingRow[column]) + toNumber(value));
    });
    return map;
  }, /* @__PURE__ */ new Map());
  return [...groupedRows.values()];
}
function hasNonZeroValue(value) {
  return Math.abs(roundAmount(value)) > 0;
}
function needsAdjustment(value) {
  return Math.abs(roundAmount(value)) > 1;
}
function sumRow(row, columns) {
  return roundAmount(columns.reduce((total, column) => total + toNumber(row[column]), 0));
}
function sumMappedColumns(row, mapDefinition) {
  return roundAmount(
    mapDefinition.reduce((total, [sourceColumn]) => {
      if (!(sourceColumn in row)) {
        return total;
      }
      return total + toNumber(row[sourceColumn]);
    }, 0)
  );
}
function getHaberesImponiblesTotal(row) {
  return sumMappedColumns(row, HABERES_IMPONIBLES_MAP);
}
function getHaberesNoImponiblesTotal(row) {
  return roundAmount(row["Remuneración No Imponible"]);
}
function getHaberesNoImponiblesTributablesTotal(row) {
  return roundAmount(
    roundAmount(row["Remuneración Total"]) - getHaberesImponiblesTotal(row) - getHaberesNoImponiblesTotal(row)
  );
}
function getOtrosDescuentosTargetTotal(row) {
  return roundAmount(
    roundAmount(row["Remuneración Total"]) - roundAmount(row["Descuentos Legales"]) - roundAmount(row["Sueldo Liquido A Pago"])
  );
}
function createLiquidacionRow(row) {
  const apvTotal = sumRow(row, ["APV (Régimen A)", "APV", "APV 2"]);
  const pagoPrevision = sumRow(row, ["AFP", "IPS"]);
  const pagoSaludObligatoria = sumRow(row, ["Salud 7% (Fonasa)", "Isapre"]);
  const totalDescuentosLegales = roundAmount(row["Descuentos Legales"]);
  const totalHaberesImponibles = getHaberesImponiblesTotal(row);
  const totalHaberesNoImponibles = getHaberesNoImponiblesTotal(row);
  const totalHaberesNoImponiblesTributables = getHaberesNoImponiblesTributablesTotal(row);
  const otrosAportesPatronales = sumRow(row, [
    "Capitalización Individual AFP",
    "Expectativa de Vida",
    "Seguro accidentes del Trabajo",
    "Seguro Cesantia Empleador",
    "Seguro Cesantia (Fondo Solidario)",
    "Seguro Invalidez y Supervivencia (SIS)"
  ]);
  const totalOtrosDescuentos = getOtrosDescuentosTargetTotal(row);
  const sueldoLiquido = roundAmount(row["Sueldo Liquido A Pago"]);
  const { formatted: companyRut } = splitRutParts(row["Rut de la Empresa"]);
  return {
    "Número de Documento": buildDocumentNumber(row),
    "Código de Ficha": buildContractCode(row),
    "RUT Empresa": companyRut,
    "Sueldo Base": roundAmount(row["Sueldo Base"]),
    "Días Laborales": 30,
    "Días Trabajados": roundAmount(row["Días Trabajados"]),
    "Días Licencias": roundAmount(row["Días Licencia"]),
    "Días Permisos": 0,
    "Días Ausencias": roundAmount(row["Días Ausencia"]),
    "Días Suspendidos": 0,
    "Número Horas No Trabajadas": 0,
    "Sobretiempo horas extras": roundAmount(row["HHs. Extra 50%"]),
    "Costo Empresa": roundAmount(toNumber(row["Remuneración Total"]) + otrosAportesPatronales),
    "Total Haberes Imponibles": totalHaberesImponibles,
    "Total Haberes No Imponibles No Tributables": totalHaberesNoImponibles,
    "Total Haberes No Imponibles Tributables": totalHaberesNoImponiblesTributables,
    "Total Descuentos Legales": totalDescuentosLegales,
    "Total Otros Descuentos": totalOtrosDescuentos,
    "Sueldo Líquido": sueldoLiquido,
    "Base Tributable": roundAmount(row["Renta Tributable"]),
    "Rebaja Zona Extrema": 0,
    "Impuesto": roundAmount(row["Impuestos"]),
    "Pago Previsión": pagoPrevision,
    "Pago Salud Obligatoria": pagoSaludObligatoria,
    "Pago Salud Voluntaria": roundAmount(row["Isapre sobre 7%"]),
    "Pago Previsión Voluntaria": apvTotal,
    "Seguro Cesantía (Trabajador)": roundAmount(row["Seguro Cesantia Trabajador"]),
    "Trabajo Pesado (Trabajador)": 0,
    "Seguro Cesantia (Empleador)": roundAmount(row["Seguro Cesantia Empleador"]),
    "Mutual Empleador": roundAmount(row["Seguro accidentes del Trabajo"]),
    "Pago SIS (Empleador)": roundAmount(row["Seguro Invalidez y Supervivencia (SIS)"]),
    "Trabajo Pesado (Empleador)": 0,
    "AFP prevision empleador": roundAmount(row["Capitalización Individual AFP"]),
    "Cotización Expectativa de Vida": roundAmount(row["Expectativa de Vida"]),
    "Previsión (Ley protección empleo)": 0,
    "Salud Obligatoria (Ley protección empleo)": 0,
    "Salud Voluntaria (Ley protección empleo)": 0,
    "Seguro Cesantía Trabajador (Ley protección empleo)": 0,
    "Seguro Cesantía Empleador (Ley protección empleo)": 0,
    "Ley Sanna (Ley protección empleo)": 0,
    "Trabajo Pesado Trabajador (Ley protección empleo)": 0,
    "Trabajo Pesado Empleador (Ley protección empleo)": 0,
    "SIS (Ley protección empleo)": 0,
    "Otros Aportes Patronales": otrosAportesPatronales,
    "Saldo Sobregiro": 0
  };
}
function createDetalleRows(row, mapDefinition) {
  const documentNumber = buildDocumentNumber(row);
  const contractCode = buildContractCode(row);
  const { formatted: companyRut } = splitRutParts(row["Rut de la Empresa"]);
  return mapDefinition.flatMap(([sourceColumn, conceptName, bukCode]) => {
    if (!(sourceColumn in row)) {
      return [];
    }
    const amount = roundAmount(row[sourceColumn]);
    if (!hasNonZeroValue(amount)) {
      return [];
    }
    return [
      {
        "Número de Documento": documentNumber,
        "Código de Ficha": contractCode,
        "Rut empresa": companyRut,
        Nombre: conceptName || buildPersonName(row),
        Monto: amount,
        "Codigo item": bukCode
      }
    ];
  });
}
function createAdjustmentDetalleRow(row, [conceptName, bukCode], amount, metadata = {}) {
  if (!needsAdjustment(amount)) {
    return [];
  }
  return [
    {
      "Número de Documento": buildDocumentNumber(row),
      "Código de Ficha": buildContractCode(row),
      "Rut empresa": splitRutParts(row["Rut de la Empresa"]).formatted,
      Nombre: conceptName,
      Monto: roundAmount(amount),
      "Codigo item": bukCode,
      ...metadata
    }
  ];
}
function createDetalleRowsWithAdjustment(row, mapDefinition, targetTotal, adjustmentConcept) {
  const detailRows = createDetalleRows(row, mapDefinition);
  const detailTotal = roundAmount(detailRows.reduce((total, detailRow) => total + toNumber(detailRow.Monto), 0));
  const adjustmentAmount = roundAmount(targetTotal - detailTotal);
  return [...detailRows, ...createAdjustmentDetalleRow(row, adjustmentConcept, adjustmentAmount)];
}
function createNonTaxableRowsWithAdjustments(row) {
  const baseRows = createDetalleRowsWithAdjustment(
    row,
    HABERES_NO_IMPONIBLES_MAP,
    getHaberesNoImponiblesTotal(row),
    AJUSTE_CONCEPTOS.haberesNoImponibles
  );
  return [
    ...baseRows,
    ...createAdjustmentDetalleRow(
      row,
      AJUSTE_CONCEPTOS.haberesCuadratura,
      getHaberesNoImponiblesTributablesTotal(row),
      {
        __excludeFromReconciliation: ["haberes-no-imponibles"]
      }
    )
  ];
}
function createDiscountRowsWithAdjustments(row) {
  return createDetalleRowsWithAdjustment(
    row,
    DESCUENTOS_MAP,
    getOtrosDescuentosTargetTotal(row),
    AJUSTE_CONCEPTOS.descuentos
  );
}
function aggregateDetalleRows(rows) {
  const groupedRows = rows.reduce((map, row) => {
    var _a;
    const key = [
      row["Número de Documento"],
      row["Código de Ficha"],
      row["Codigo item"]
    ].join("||");
    const existingRow = map.get(key);
    if (!existingRow) {
      map.set(key, {
        ...row
      });
      return map;
    }
    existingRow.Monto = roundAmount(toNumber(existingRow.Monto) + toNumber(row.Monto));
    if ((_a = row.__excludeFromReconciliation) == null ? void 0 : _a.length) {
      existingRow.__excludeFromReconciliation = Array.from(
        /* @__PURE__ */ new Set([
          ...existingRow.__excludeFromReconciliation ?? [],
          ...row.__excludeFromReconciliation
        ])
      );
    }
    return map;
  }, /* @__PURE__ */ new Map());
  return [...groupedRows.values()];
}
function toAoa(headers, rows) {
  return [headers, ...rows.map((row) => headers.map((header) => row[header] ?? ""))];
}
function buildDetailKey(documentNumber, contractCode) {
  return `${documentNumber}::${contractCode}`;
}
function buildDetailAmountIndex(rows, options = {}) {
  const excludedCodes = new Set(options.excludedCodes ?? []);
  const excludedNames = new Set(options.excludedNames ?? []);
  const excludeCheckId = options.excludeCheckId ?? null;
  return rows.reduce((index, row) => {
    var _a;
    if (excludedCodes.has(row["Codigo item"]) || excludedNames.has(row.Nombre) || excludeCheckId && ((_a = row.__excludeFromReconciliation) == null ? void 0 : _a.includes(excludeCheckId))) {
      return index;
    }
    const key = buildDetailKey(row["Número de Documento"], row["Código de Ficha"]);
    index[key] = roundAmount((index[key] ?? 0) + toNumber(row.Monto));
    return index;
  }, {});
}
function getIndexedAmount(index, documentNumber, contractCode) {
  return roundAmount(index[buildDetailKey(documentNumber, contractCode)] ?? 0);
}
function getReconciliationOutputValue({
  check,
  sourceRow,
  liquidacionRow,
  documentNumber,
  contractCode,
  haberesImponiblesIndex,
  haberesNoImponiblesIndex,
  descuentosIndex
}) {
  getIndexedAmount(haberesImponiblesIndex, documentNumber, contractCode);
  const haberesNoImponibles = getIndexedAmount(haberesNoImponiblesIndex, documentNumber, contractCode);
  switch (check.id) {
    case "haberes-imponibles":
      return roundAmount(liquidacionRow == null ? void 0 : liquidacionRow["Total Haberes Imponibles"]);
    case "haberes-no-imponibles":
      return haberesNoImponibles;
    case "descuentos-legales":
      return roundAmount(liquidacionRow == null ? void 0 : liquidacionRow["Total Descuentos Legales"]);
    case "total-haberes":
      return roundAmount(
        toNumber(liquidacionRow == null ? void 0 : liquidacionRow["Total Haberes Imponibles"]) + toNumber(liquidacionRow == null ? void 0 : liquidacionRow["Total Haberes No Imponibles No Tributables"]) + toNumber(liquidacionRow == null ? void 0 : liquidacionRow["Total Haberes No Imponibles Tributables"])
      );
    case "liquido-a-recibir":
      return roundAmount(liquidacionRow == null ? void 0 : liquidacionRow["Sueldo Líquido"]);
    case "impuesto":
      return roundAmount((liquidacionRow == null ? void 0 : liquidacionRow.Impuesto) ?? sourceRow.Impuestos);
    default:
      return check.outputColumns ? roundAmount(check.outputColumns.reduce((total, column) => total + toNumber(liquidacionRow == null ? void 0 : liquidacionRow[column]), 0)) : roundAmount(liquidacionRow == null ? void 0 : liquidacionRow[check.outputColumn]);
  }
}
function getReconciliationSourceValue({
  check,
  sourceRow,
  documentNumber,
  contractCode,
  haberesImponiblesIndex
}) {
  if (check.id === "haberes-imponibles") {
    return getIndexedAmount(haberesImponiblesIndex, documentNumber, contractCode);
  }
  return roundAmount(sourceRow[check.sourceColumn]);
}
function buildRowReconciliation(sourceRows, liquidacionesRows, detailRowsBySheet) {
  const haberesImponiblesIndex = buildDetailAmountIndex(detailRowsBySheet.haberesImponiblesRows);
  const haberesNoImponiblesIndex = buildDetailAmountIndex(detailRowsBySheet.haberesNoImponiblesRows, {
    excludeCheckId: "haberes-no-imponibles"
  });
  const rows = sourceRows.map((sourceRow, index) => {
    const liquidacionRow = liquidacionesRows[index];
    const documentNumber = (liquidacionRow == null ? void 0 : liquidacionRow["Número de Documento"]) ?? buildDocumentNumber(sourceRow);
    const contractCode = (liquidacionRow == null ? void 0 : liquidacionRow["Código de Ficha"]) ?? buildContractCode(sourceRow);
    const companyRut = (liquidacionRow == null ? void 0 : liquidacionRow["RUT Empresa"]) ?? splitRutParts(sourceRow["Rut de la Empresa"]).formatted;
    const checks = RECONCILIATION_CHECK_CONFIG.map((check) => {
      const sourceValue = getReconciliationSourceValue({
        check,
        sourceRow,
        documentNumber,
        contractCode,
        haberesImponiblesIndex
      });
      const outputValue = getReconciliationOutputValue({
        check,
        sourceRow,
        liquidacionRow,
        documentNumber,
        contractCode,
        haberesImponiblesIndex,
        haberesNoImponiblesIndex
      });
      const diff = roundAmount(outputValue - sourceValue);
      return {
        id: check.id,
        label: check.label,
        rule: check.rule,
        sourceValue,
        outputValue,
        diff,
        passed: Math.abs(diff) <= 1
      };
    });
    return {
      documentNumber,
      contractCode,
      companyRut,
      checks,
      allPassed: checks.every((check) => check.passed)
    };
  });
  const byRule = RECONCILIATION_CHECK_CONFIG.map((ruleConfig) => {
    const ruleRows = rows.map((row) => ({
      documentNumber: row.documentNumber,
      contractCode: row.contractCode,
      companyRut: row.companyRut,
      ...row.checks.find((check) => check.id === ruleConfig.id)
    }));
    const failedRows = ruleRows.filter((row) => !row.passed);
    return {
      id: ruleConfig.id,
      label: ruleConfig.label,
      rule: ruleConfig.rule,
      totalRows: ruleRows.length,
      passedCount: ruleRows.length - failedRows.length,
      failedCount: failedRows.length,
      sourceTotal: roundAmount(ruleRows.reduce((total, row) => total + row.sourceValue, 0)),
      outputTotal: roundAmount(ruleRows.reduce((total, row) => total + row.outputValue, 0)),
      diff: roundAmount(ruleRows.reduce((total, row) => total + row.diff, 0)),
      passed: failedRows.length === 0,
      failedRows: failedRows.slice(0, 200)
    };
  });
  return {
    rows,
    checks: byRule
  };
}
function getPeriodLabel(rows) {
  const firstRow = rows[0] ?? {};
  const year = getYear(firstRow["Año"]);
  const month = getMonthPadded(firstRow.Mes);
  return year && month ? `${year}-${month}` : "Periodo no detectado";
}
function transformWorkbookRows(sourceRows) {
  var _a;
  const transformableRows = mergeSourceRows(sourceRows.filter(isTransformableSourceRow));
  const liquidacionesRows = transformableRows.map(createLiquidacionRow);
  const haberesImponiblesRowsRaw = transformableRows.flatMap((row) => createDetalleRows(row, HABERES_IMPONIBLES_MAP));
  const haberesNoImponiblesRowsRaw = transformableRows.flatMap(
    (row) => createNonTaxableRowsWithAdjustments(row)
  );
  const descuentosRowsRaw = transformableRows.flatMap((row) => createDiscountRowsWithAdjustments(row));
  const haberesImponiblesRows = aggregateDetalleRows(haberesImponiblesRowsRaw);
  const haberesNoImponiblesRows = aggregateDetalleRows(haberesNoImponiblesRowsRaw);
  const descuentosRows = aggregateDetalleRows(descuentosRowsRaw);
  const lineasFiniquitoRows = [];
  const reconciliationSummary = buildRowReconciliation(transformableRows, liquidacionesRows, {
    haberesImponiblesRows: haberesImponiblesRowsRaw,
    haberesNoImponiblesRows: haberesNoImponiblesRowsRaw
  });
  const checks = reconciliationSummary.checks;
  const reconciliationChecks = reconciliationSummary.checks;
  const sheets = [
    {
      key: "liquidaciones",
      name: SHEET_NAMES.liquidaciones,
      headers: LIQUIDACIONES_HEADERS,
      rows: liquidacionesRows,
      aoa: toAoa(LIQUIDACIONES_HEADERS, liquidacionesRows)
    },
    {
      key: "haberesImponibles",
      name: SHEET_NAMES.haberesImponibles,
      headers: DETALLE_HEADERS,
      rows: haberesImponiblesRows,
      aoa: toAoa(DETALLE_HEADERS, haberesImponiblesRows)
    },
    {
      key: "haberesNoImponibles",
      name: SHEET_NAMES.haberesNoImponibles,
      headers: DETALLE_HEADERS,
      rows: haberesNoImponiblesRows,
      aoa: toAoa(DETALLE_HEADERS, haberesNoImponiblesRows)
    },
    {
      key: "descuentos",
      name: SHEET_NAMES.descuentos,
      headers: DETALLE_HEADERS,
      rows: descuentosRows,
      aoa: toAoa(DETALLE_HEADERS, descuentosRows)
    },
    {
      key: "lineasFiniquito",
      name: SHEET_NAMES.lineasFiniquito,
      headers: DETALLE_HEADERS,
      rows: lineasFiniquitoRows,
      aoa: toAoa(DETALLE_HEADERS, lineasFiniquitoRows)
    }
  ];
  return {
    sheets,
    checks,
    reconciliationChecks,
    reconciliationRows: reconciliationSummary.rows,
    summary: {
      rowCount: transformableRows.length,
      period: getPeriodLabel(transformableRows),
      companyRut: splitRutParts((_a = transformableRows[0]) == null ? void 0 : _a["Rut de la Empresa"]).formatted,
      liquidaciones: liquidacionesRows.length,
      haberesImponibles: haberesImponiblesRows.length,
      haberesNoImponibles: haberesNoImponiblesRows.length,
      descuentos: descuentosRows.length,
      lineasFiniquito: lineasFiniquitoRows.length,
      allChecksPassed: checks.every((check) => check.passed)
    }
  };
}
function getMissingColumns(headers) {
  return COLUMNAS_REQUERIDAS.filter((column) => !headers.includes(column));
}
function validateSourceHeaders(headers) {
  const missingColumns = getMissingColumns(headers);
  return {
    isValid: missingColumns.length === 0,
    missingColumns
  };
}
const HEADER_FILL = { fgColor: { rgb: "1F4E79" } };
const HEADER_FONT = { color: { rgb: "FFFFFF" }, bold: true };
const HEADER_BORDER = {
  top: { style: "thin", color: { rgb: "D8E2EC" } },
  bottom: { style: "thin", color: { rgb: "D8E2EC" } },
  left: { style: "thin", color: { rgb: "D8E2EC" } },
  right: { style: "thin", color: { rgb: "D8E2EC" } }
};
function getColumnWidth(header, rows, sampleSize = 40) {
  const base = header.length;
  const sampleRows = rows.slice(0, sampleSize);
  const maxValue = sampleRows.reduce((longest, row) => {
    const cell = row[header];
    const length = String(cell ?? "").length;
    return Math.max(longest, length);
  }, base);
  return Math.max(12, Math.min(34, maxValue + 2));
}
function applyHeaderStyle(worksheet, headers) {
  headers.forEach((header, index) => {
    const cellRef = utils.encode_cell({ r: 0, c: index });
    if (!worksheet[cellRef]) {
      return;
    }
    worksheet[cellRef].s = {
      fill: HEADER_FILL,
      font: HEADER_FONT,
      border: HEADER_BORDER,
      alignment: {
        vertical: "center",
        horizontal: "center",
        wrapText: true
      }
    };
  });
}
function buildExportWorkbook(transformation) {
  const workbook = utils.book_new();
  transformation.sheets.forEach((sheet) => {
    const worksheet = utils.aoa_to_sheet(sheet.aoa);
    worksheet["!cols"] = sheet.headers.map((header) => ({
      wch: getColumnWidth(header, sheet.rows)
    }));
    worksheet["!autofilter"] = {
      ref: utils.encode_range({
        s: { r: 0, c: 0 },
        e: { r: Math.max(sheet.rows.length, 1), c: sheet.headers.length - 1 }
      })
    };
    applyHeaderStyle(worksheet, sheet.headers);
    utils.book_append_sheet(workbook, worksheet, sheet.name);
  });
  return workbook;
}
function hasAnyContent(row) {
  return Object.values(row).some((value) => String(value ?? "").trim() !== "");
}
function formatValidationMessage(isValid, rowCount, sheetName) {
  if (!rowCount) {
    return "La hoja no contiene filas con datos para transformar.";
  }
  return isValid ? `Archivo válido. Se detectaron ${rowCount} filas en la hoja ${sheetName}.` : "El archivo no cumple con las columnas mínimas obligatorias.";
}
function getDisplayFileName(file) {
  return String((file == null ? void 0 : file.name) ?? "").trim() || "archivo_excel_sin_nombre";
}
function ActionStatusPanel({ feedback }) {
  if (!feedback) {
    return null;
  }
  const toneClasses = {
    default: "border-slate-200 bg-white/95 text-slate-700",
    success: "border-emerald-200 bg-emerald-50/90 text-emerald-800",
    warning: "border-amber-200 bg-amber-50/95 text-amber-900",
    error: "border-rose-200 bg-rose-50/95 text-rose-800",
    progress: "border-brand-200 bg-brand-50/95 text-brand-900"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      "aria-live": "polite",
      className: `rounded-[1.9rem] border p-5 shadow-soft backdrop-blur transition ${toneClasses[feedback.tone] ?? toneClasses.default}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.26em] opacity-70", children: feedback.eyebrow }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 text-2xl font-semibold tracking-[-0.03em]", children: feedback.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-6 opacity-90", children: feedback.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:min-w-[25rem]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.4rem] border border-white/70 bg-white/80 p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-400", children: "Resultado" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm font-semibold text-slate-900", children: feedback.result })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.4rem] border border-white/70 bg-white/80 p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-400", children: "Siguiente foco" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm font-semibold text-slate-900", children: feedback.nextStep })
          ] })
        ] })
      ] })
    }
  );
}
function App() {
  const [sourceFile, setSourceFile] = reactExports.useState(null);
  const [validation, setValidation] = reactExports.useState(null);
  const [result, setResult] = reactExports.useState(null);
  const [isTransforming, setIsTransforming] = reactExports.useState(false);
  const [globalError, setGlobalError] = reactExports.useState("");
  const [actionFeedback, setActionFeedback] = reactExports.useState({
    eyebrow: "Flujo guiado",
    title: "Carga un libro para comenzar",
    description: "Cada acción moverá la vista al centro del siguiente punto importante y lo dejará resaltado.",
    result: "Esperando archivo de remuneraciones.",
    nextStep: "Selecciona o arrastra un Excel.",
    tone: "default"
  });
  const [activeSpotlight, setActiveSpotlight] = reactExports.useState("uploader");
  const [pendingFocus, setPendingFocus] = reactExports.useState("uploader");
  const uploaderRef = reactExports.useRef(null);
  const resultRef = reactExports.useRef(null);
  const errorRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!pendingFocus) {
      return;
    }
    const targetRef = pendingFocus === "result" ? resultRef : pendingFocus === "error" ? errorRef : uploaderRef;
    if (!targetRef.current) {
      return;
    }
    setActiveSpotlight(pendingFocus);
    const frameId = window.requestAnimationFrame(() => {
      var _a, _b;
      (_a = targetRef.current) == null ? void 0 : _a.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
      (_b = targetRef.current) == null ? void 0 : _b.focus();
    });
    setPendingFocus("");
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [pendingFocus, result, globalError, sourceFile]);
  const handleFileSelected = async (file) => {
    if (!file) {
      return;
    }
    try {
      setGlobalError("");
      setResult(null);
      const arrayBuffer = await file.arrayBuffer();
      const workbook = readSync(arrayBuffer, { type: "array", raw: false });
      const firstSheetName = workbook.SheetNames[0];
      const firstSheet = workbook.Sheets[firstSheetName];
      const rows = utils.sheet_to_json(firstSheet, {
        defval: "",
        raw: false,
        blankrows: false
      });
      const filteredRows = rows.filter(hasAnyContent);
      const headers = Object.keys(filteredRows[0] ?? {});
      const validationResult = validateSourceHeaders(headers);
      const metadata = filteredRows[0] ?? {};
      setSourceFile({
        file,
        fileName: getDisplayFileName(file),
        workbook,
        sheetName: firstSheetName,
        headers,
        rows: filteredRows,
        previewRows: filteredRows.slice(0, 3),
        periodLabel: getPeriodLabel(filteredRows),
        companyRut: String(metadata["Rut de la Empresa"] ?? "").trim()
      });
      setValidation({
        ...validationResult,
        isValid: validationResult.isValid && filteredRows.length > 0,
        message: formatValidationMessage(validationResult.isValid, filteredRows.length, firstSheetName)
      });
      if (validationResult.isValid && filteredRows.length > 0) {
        setActionFeedback({
          eyebrow: "Archivo listo",
          title: "Libro validado correctamente",
          description: "La página ya se centró en el área de trabajo para que revises el preview y ejecutes la transformación.",
          result: `${filteredRows.length} filas detectadas en ${firstSheetName}.`,
          nextStep: 'Revisa el preview y usa "Transformar libro histórico".',
          tone: "success"
        });
      } else {
        setActionFeedback({
          eyebrow: "Validación incompleta",
          title: "El libro necesita correcciones",
          description: "La carga se leyó, pero faltan columnas mínimas para habilitar el proceso.",
          result: "Transformación bloqueada hasta completar columnas requeridas.",
          nextStep: "Corrige el Excel y vuelve a cargarlo.",
          tone: "warning"
        });
      }
      setPendingFocus("uploader");
    } catch (error) {
      setSourceFile(null);
      setResult(null);
      setValidation({
        isValid: false,
        missingColumns: [],
        message: "No se pudo leer el archivo. Asegúrate de cargar un Excel válido (.xls o .xlsx)."
      });
      setActionFeedback({
        eyebrow: "Lectura fallida",
        title: "No se pudo procesar el archivo",
        description: "La acción terminó con error al leer el contenido del archivo, no solo su nombre o extensión.",
        result: "El contenido no pudo interpretarse como un libro Excel válido.",
        nextStep: "Carga nuevamente el archivo .xls o .xlsx y vuelve a intentar.",
        tone: "error"
      });
      setPendingFocus("uploader");
    }
  };
  const handleTransform = () => {
    if (!sourceFile || !(validation == null ? void 0 : validation.isValid)) {
      return;
    }
    try {
      setIsTransforming(true);
      setGlobalError("");
      setActionFeedback({
        eyebrow: "Procesando",
        title: "Transformación en curso",
        description: "La acción está ejecutándose y, al terminar, el foco saltará al resumen central del resultado.",
        result: "Generando hojas, totales y checks.",
        nextStep: "Espera el resumen final.",
        tone: "progress"
      });
      setPendingFocus("uploader");
      const transformation = transformWorkbookRows(sourceFile.rows);
      const workbook = buildExportWorkbook(transformation);
      const displayChecks = transformation.reconciliationChecks ?? transformation.checks;
      reactExports.startTransition(() => {
        setResult({
          ...transformation,
          workbook,
          fileName: "Liquidaciones_Historicas.xlsx"
        });
        setActionFeedback({
          eyebrow: "Transformación completa",
          title: "Resultado listo y centrado",
          description: "La vista se movió al resumen principal para mostrar el estado general, los volúmenes y el siguiente paso sugerido.",
          result: `${transformation.summary.liquidaciones} liquidaciones y ${displayChecks.filter((check) => check.passed).length}/${displayChecks.length} checks aprobados.`,
          nextStep: "Descarga el Excel o revisa los checks.",
          tone: displayChecks.every((check) => check.passed) ? "success" : "warning"
        });
        setPendingFocus("result");
      });
    } catch (error) {
      setGlobalError(error.message);
      setActionFeedback({
        eyebrow: "Error de transformación",
        title: "La transformación no pudo completarse",
        description: "La página se enfocará en el mensaje de error para que sea lo primero visible.",
        result: error.message,
        nextStep: "Revisa el error y vuelve a intentar.",
        tone: "error"
      });
      setPendingFocus("error");
    } finally {
      setIsTransforming(false);
    }
  };
  const handleDownload = () => {
    if (!(result == null ? void 0 : result.workbook)) {
      return;
    }
    writeFileSync(result.workbook, result.fileName);
    setActionFeedback({
      eyebrow: "Descarga ejecutada",
      title: "Archivo exportado desde el navegador",
      description: "La descarga ya se disparó y el foco vuelve al resumen para mantener visible el resultado y el próximo paso.",
      result: result.fileName,
      nextStep: "Revisa los checks o procesa otro archivo.",
      tone: "success"
    });
    setPendingFocus("result");
  };
  const handleRestart = () => {
    setSourceFile(null);
    setValidation(null);
    setResult(null);
    setGlobalError("");
    setIsTransforming(false);
    setActionFeedback({
      eyebrow: "Reinicio completo",
      title: "Página lista para una nueva carga",
      description: "La vista vuelve al bloque principal para que la siguiente acción quede al centro de inmediato.",
      result: "Estado anterior limpiado.",
      nextStep: "Carga un nuevo libro de remuneraciones.",
      tone: "default"
    });
    setPendingFocus("uploader");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-app text-ink", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "hero-shell overflow-hidden rounded-[2.2rem] border border-white/70 px-6 py-7 shadow-panel sm:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center rounded-full border border-white/80 bg-white/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-600 backdrop-blur", children: "NPR / BUK" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-5 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl", children: "Cargador de libros históricos de remuneraciones" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base", children: "Transforma un libro de remuneraciones en el layout de Liquidaciones Históricas para BUK, con validación previa, resumen de salida y checks de consistencia." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-wrap gap-3 text-sm font-semibold text-slate-600", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#resultado", className: "rounded-full border border-white/70 bg-white/80 px-4 py-2 shadow-soft transition hover:border-brand-300 hover:text-brand-700", children: "Resultado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#validaciones", className: "rounded-full border border-white/70 bg-white/80 px-4 py-2 shadow-soft transition hover:border-brand-300 hover:text-brand-700", children: "Checks" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mt-8 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ActionStatusPanel, { feedback: actionFeedback }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-4 md:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.7rem] border border-white/70 bg-white/90 p-5 shadow-soft", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-400", children: "Input esperado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-2xl font-semibold text-ink", children: "Libro remuneraciones" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-slate-500", children: "Primera hoja del Excel con columnas del libro histórico." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.7rem] border border-white/70 bg-white/90 p-5 shadow-soft", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-400", children: "Output" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-2xl font-semibold text-ink", children: "5 hojas BUK" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-slate-500", children: "Liquidaciones, haberes imponibles, no imponibles, descuentos y finiquito." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[1.7rem] border border-white/70 bg-white/90 p-5 shadow-soft", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.24em] text-slate-400", children: "Control" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-2xl font-semibold text-ink", children: "7 checks cruzados" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-slate-500", children: "Totales clave comparados entre fuente y hoja Liquidaciones." })
        ] })
      ] }),
      globalError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          ref: errorRef,
          tabIndex: -1,
          className: `rounded-[1.7rem] border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700 shadow-soft outline-none ${activeSpotlight === "error" ? "spotlight-card spotlight-error" : ""}`,
          children: globalError
        }
      ) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: uploaderRef,
          tabIndex: -1,
          className: `outline-none ${activeSpotlight === "uploader" ? "spotlight-card spotlight-brand rounded-[2rem]" : ""}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            FileUploader,
            {
              sourceFile,
              validation,
              onFileSelected: handleFileSelected,
              onTransform: handleTransform,
              isTransforming,
              actionTone: isTransforming ? "processing" : (validation == null ? void 0 : validation.isValid) && sourceFile ? "ready" : validation && !validation.isValid ? "error" : "idle"
            }
          )
        }
      ),
      result ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: resultRef,
          tabIndex: -1,
          className: `outline-none ${activeSpotlight === "result" ? "spotlight-card spotlight-success rounded-[2rem]" : ""}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(TransformResult, { result, onDownload: handleDownload, onRestart: handleRestart })
        }
      ) : null
    ] })
  ] }) });
}
client.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);
