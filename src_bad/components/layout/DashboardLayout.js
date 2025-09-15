"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DashboardLayout = DashboardLayout;
var _sidebar = require("@/components/ui/sidebar");
var _AppSidebar = require("./AppSidebar");
var _jsxRuntime = require("react/jsx-runtime");
function DashboardLayout(_ref) {
  var {
    children
  } = _ref;
  return (0, _jsxRuntime.jsxs)(_sidebar.SidebarProvider, {
    defaultOpen: true,
    className: "bg-gradient-to-br from-background to-muted",
    children: [(0, _jsxRuntime.jsx)(_AppSidebar.AppSidebar, {}), (0, _jsxRuntime.jsxs)("div", {
      className: "flex min-h-svh flex-1 flex-col transition-all duration-300 ease-in-out min-w-0",
      children: [(0, _jsxRuntime.jsx)("header", {
        className: "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        children: (0, _jsxRuntime.jsxs)("div", {
          className: "flex h-14 items-center px-4 lg:px-6 gap-3",
          children: [(0, _jsxRuntime.jsx)(_sidebar.SidebarTrigger, {
            className: "shrink-0"
          }), (0, _jsxRuntime.jsx)("div", {
            className: "flex-1"
          }), (0, _jsxRuntime.jsx)("div", {
            className: "flex items-center gap-2 text-sm text-muted-foreground",
            children: (0, _jsxRuntime.jsx)("span", {
              children: "GovernmentDashboard"
            })
          })]
        })
      }), (0, _jsxRuntime.jsx)("main", {
        className: "flex-1 overflow-y-auto p-6 min-h-0",
        children: children
      })]
    })]
  });
}