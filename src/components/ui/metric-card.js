import { cn } from "@/lib/utils";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function MetricCard(_ref) {
  var {
    title,
    value,
    change,
    changeType = "neutral",
    icon,
    className,
    variant = "default"
  } = _ref;
  return _jsx("div", {
    className: cn("rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300", variant === "default" && "bg-card border", variant === "primary" && "gradient-primary text-white shadow-aqua", variant === "secondary" && "gradient-secondary text-white", className),
    children: _jsxs("div", {
      className: "flex items-center justify-between",
      children: [_jsxs("div", {
        className: "flex-1",
        children: [_jsx("p", {
          className: cn("text-sm font-medium", variant === "default" ? "text-muted-foreground" : "text-white/80"),
          children: title
        }), _jsx("p", {
          className: cn("text-2xl font-bold mt-2", variant === "default" ? "text-foreground" : "text-white"),
          children: value
        }), change && _jsxs("p", {
          className: cn("text-xs mt-1 flex items-center gap-1", variant === "default" && changeType === "positive" && "text-success", variant === "default" && changeType === "negative" && "text-destructive", variant === "default" && changeType === "neutral" && "text-muted-foreground", variant !== "default" && "text-white/70"),
          children: [changeType === "positive" && "↗", changeType === "negative" && "↘", change]
        })]
      }), icon && _jsx("div", {
        className: cn("flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center", variant === "default" && "bg-muted", variant !== "default" && "bg-white/10"),
        children: icon
      })]
    })
  });
}