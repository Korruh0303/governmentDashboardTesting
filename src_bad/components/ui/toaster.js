"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Toaster = Toaster;
var _useToast = require("@/hooks/use-toast");
var _toast = require("@/components/ui/toast");
var _jsxRuntime = require("react/jsx-runtime");
var _excluded = ["id", "title", "description", "action"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function Toaster() {
  var {
    toasts
  } = (0, _useToast.useToast)();
  return (0, _jsxRuntime.jsxs)(_toast.ToastProvider, {
    children: [toasts.map(function (_ref) {
      var {
          id,
          title,
          description,
          action
        } = _ref,
        props = _objectWithoutProperties(_ref, _excluded);
      return (0, _jsxRuntime.jsxs)(_toast.Toast, _objectSpread(_objectSpread({}, props), {}, {
        children: [(0, _jsxRuntime.jsxs)("div", {
          className: "grid gap-1",
          children: [title && (0, _jsxRuntime.jsx)(_toast.ToastTitle, {
            children: title
          }), description && (0, _jsxRuntime.jsx)(_toast.ToastDescription, {
            children: description
          })]
        }), action, (0, _jsxRuntime.jsx)(_toast.ToastClose, {})]
      }), id);
    }), (0, _jsxRuntime.jsx)(_toast.ToastViewport, {})]
  });
}