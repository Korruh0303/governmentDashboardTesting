"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PaginationPrevious = exports.PaginationNext = exports.PaginationLink = exports.PaginationItem = exports.PaginationEllipsis = exports.PaginationContent = exports.Pagination = void 0;
var React = _interopRequireWildcard(require("react"));
var _lucideReact = require("lucide-react");
var _utils = require("@/lib/utils");
var _button = require("@/components/ui/button");
var _jsxRuntime = require("react/jsx-runtime");
var _excluded = ["className"],
  _excluded2 = ["className"],
  _excluded3 = ["className"],
  _excluded4 = ["className", "isActive", "size"],
  _excluded5 = ["className"],
  _excluded6 = ["className"],
  _excluded7 = ["className"];
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
var Pagination = _ref => {
  var {
      className
    } = _ref,
    props = _objectWithoutProperties(_ref, _excluded);
  return (0, _jsxRuntime.jsx)("nav", _objectSpread({
    role: "navigation",
    "aria-label": "pagination",
    className: (0, _utils.cn)("mx-auto flex w-full justify-center", className)
  }, props));
};
exports.Pagination = Pagination;
Pagination.displayName = "Pagination";
var PaginationContent = exports.PaginationContent = React.forwardRef((_ref2, ref) => {
  var {
      className
    } = _ref2,
    props = _objectWithoutProperties(_ref2, _excluded2);
  return (0, _jsxRuntime.jsx)("ul", _objectSpread({
    ref: ref,
    className: (0, _utils.cn)("flex flex-row items-center gap-1", className)
  }, props));
});
PaginationContent.displayName = "PaginationContent";
var PaginationItem = exports.PaginationItem = React.forwardRef((_ref3, ref) => {
  var {
      className
    } = _ref3,
    props = _objectWithoutProperties(_ref3, _excluded3);
  return (0, _jsxRuntime.jsx)("li", _objectSpread({
    ref: ref,
    className: (0, _utils.cn)("", className)
  }, props));
});
PaginationItem.displayName = "PaginationItem";
var PaginationLink = _ref4 => {
  var {
      className,
      isActive,
      size = "icon"
    } = _ref4,
    props = _objectWithoutProperties(_ref4, _excluded4);
  return (0, _jsxRuntime.jsx)("a", _objectSpread({
    "aria-current": isActive ? "page" : undefined,
    className: (0, _utils.cn)((0, _button.buttonVariants)({
      variant: isActive ? "outline" : "ghost",
      size
    }), className)
  }, props));
};
exports.PaginationLink = PaginationLink;
PaginationLink.displayName = "PaginationLink";
var PaginationPrevious = _ref5 => {
  var {
      className
    } = _ref5,
    props = _objectWithoutProperties(_ref5, _excluded5);
  return (0, _jsxRuntime.jsxs)(PaginationLink, _objectSpread(_objectSpread({
    "aria-label": "Go to previous page",
    size: "default",
    className: (0, _utils.cn)("gap-1 pl-2.5", className)
  }, props), {}, {
    children: [(0, _jsxRuntime.jsx)(_lucideReact.ChevronLeft, {
      className: "h-4 w-4"
    }), (0, _jsxRuntime.jsx)("span", {
      children: "Previous"
    })]
  }));
};
exports.PaginationPrevious = PaginationPrevious;
PaginationPrevious.displayName = "PaginationPrevious";
var PaginationNext = _ref6 => {
  var {
      className
    } = _ref6,
    props = _objectWithoutProperties(_ref6, _excluded6);
  return (0, _jsxRuntime.jsxs)(PaginationLink, _objectSpread(_objectSpread({
    "aria-label": "Go to next page",
    size: "default",
    className: (0, _utils.cn)("gap-1 pr-2.5", className)
  }, props), {}, {
    children: [(0, _jsxRuntime.jsx)("span", {
      children: "Next"
    }), (0, _jsxRuntime.jsx)(_lucideReact.ChevronRight, {
      className: "h-4 w-4"
    })]
  }));
};
exports.PaginationNext = PaginationNext;
PaginationNext.displayName = "PaginationNext";
var PaginationEllipsis = _ref7 => {
  var {
      className
    } = _ref7,
    props = _objectWithoutProperties(_ref7, _excluded7);
  return (0, _jsxRuntime.jsxs)("span", _objectSpread(_objectSpread({
    "aria-hidden": true,
    className: (0, _utils.cn)("flex h-9 w-9 items-center justify-center", className)
  }, props), {}, {
    children: [(0, _jsxRuntime.jsx)(_lucideReact.MoreHorizontal, {
      className: "h-4 w-4"
    }), (0, _jsxRuntime.jsx)("span", {
      className: "sr-only",
      children: "More pages"
    })]
  }));
};
exports.PaginationEllipsis = PaginationEllipsis;
PaginationEllipsis.displayName = "PaginationEllipsis";