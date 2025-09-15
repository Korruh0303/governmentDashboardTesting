import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function DashboardLayout(_ref) {
  var {
    children
  } = _ref;
  return _jsxs(SidebarProvider, {
    defaultOpen: true,
    className: "bg-gradient-to-br from-background to-muted",
    children: [_jsx(AppSidebar, {}), _jsxs("div", {
      className: "flex min-h-svh flex-1 flex-col transition-all duration-300 ease-in-out min-w-0",
      children: [_jsx("header", {
        className: "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        children: _jsxs("div", {
          className: "flex h-14 items-center px-4 lg:px-6 gap-3",
          children: [_jsx(SidebarTrigger, {
            className: "shrink-0"
          }), _jsx("div", {
            className: "flex-1"
          }), _jsx("div", {
            className: "flex items-center gap-2 text-sm text-muted-foreground",
            children: _jsx("span", {
              children: "GovernmentDashboard"
            })
          })]
        })
      }), _jsx("main", {
        className: "flex-1 overflow-y-auto p-6 min-h-0",
        children: children
      })]
    })]
  });
}