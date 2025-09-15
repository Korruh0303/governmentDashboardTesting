"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MetricCard = MetricCard;
var _utils = require("@/lib/utils");
var _jsxRuntime = require("react/jsx-runtime");
function MetricCard(_ref) {
  var {
    title,
    value,
    change,
    changeType = "neutral",
    icon,
    className,
    variant = "default"
  } = _ref;
  return (0, _jsxRuntime.jsx)("div", {
    className: (0, _utils.cn)("rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300", variant === "default" && "bg-card border", variant === "primary" && "gradient-primary text-white shadow-aqua", variant === "secondary" && "gradient-secondary text-white", className),
    children: (0, _jsxRuntime.jsxs)("div", {
      className: "flex items-center justify-between",
      children: [(0, _jsxRuntime.jsxs)("div", {
        className: "flex-1",
        children: [(0, _jsxRuntime.jsx)("p", {
          className: (0, _utils.cn)("text-sm font-medium", variant === "default" ? "text-muted-foreground" : "text-white/80"),
          children: title
        }), (0, _jsxRuntime.jsx)("p", {
          className: (0, _utils.cn)("text-2xl font-bold mt-2", variant === "default" ? "text-foreground" : "text-white"),
          children: value
        }), change && (0, _jsxRuntime.jsxs)("p", {
          className: (0, _utils.cn)("text-xs mt-1 flex items-center gap-1", variant === "default" && changeType === "positive" && "text-success", variant === "default" && changeType === "negative" && "text-destructive", variant === "default" && changeType === "neutral" && "text-muted-foreground", variant !== "default" && "text-white/70"),
          children: [changeType === "positive" && "↗", changeType === "negative" && "↘", change]
        })]
      }), icon && (0, _jsxRuntime.jsx)("div", {
        className: (0, _utils.cn)("flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center", variant === "default" && "bg-muted", variant !== "default" && "bg-white/10"),
        children: icon
      })]
    })
  });
}