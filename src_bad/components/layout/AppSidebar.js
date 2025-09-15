"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AppSidebar = AppSidebar;
var _reactRouterDom = require("react-router-dom");
var _lucideReact = require("lucide-react");
var _sidebar = require("@/components/ui/sidebar");
var _jsxRuntime = require("react/jsx-runtime");
var navigationItems = [{
  title: "Dashboard",
  url: "/",
  icon: _lucideReact.BarChart3,
  description: "Overview & key metrics"
}, {
  title: "Farm Registration",
  url: "/registration",
  icon: _lucideReact.FileText,
  description: "Complete registry of all farms"
}, {
  title: "Farm Filtration",
  url: "/filtration",
  icon: _lucideReact.Filter,
  description: "Filter by location & compliance"
}, {
  title: "National Analytics",
  url: "/analytics",
  icon: _lucideReact.BarChart3,
  description: "Production trends & statistics"
}, {
  title: "Farm Onboarding",
  url: "/onboarding",
  icon: _lucideReact.UserPlus,
  description: "Register new farms"
}];
function AppSidebar() {
  var {
    state
  } = (0, _sidebar.useSidebar)();
  var location = (0, _reactRouterDom.useLocation)();
  var currentPath = location.pathname;
  var isCollapsed = state === "collapsed";
  var isActive = path => currentPath === path;
  var getNavCls = active => active ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium border-r-2 border-accent" : "hover:bg-sidebar-accent/50 text-sidebar-foreground/80 hover:text-sidebar-foreground";
  return (0, _jsxRuntime.jsx)(_sidebar.Sidebar, {
    className: "".concat(isCollapsed ? "w-16" : "w-64", " transition-all duration-300 border-r"),
    collapsible: "icon",
    children: (0, _jsxRuntime.jsxs)(_sidebar.SidebarContent, {
      className: "bg-sidebar",
      children: [(0, _jsxRuntime.jsx)("div", {
        className: "p-6 border-b border-sidebar-border",
        children: (0, _jsxRuntime.jsxs)("div", {
          className: "flex items-center gap-3 min-w-0",
          children: [(0, _jsxRuntime.jsx)("div", {
            className: "flex-shrink-0",
            children: (0, _jsxRuntime.jsx)("div", {
              className: "w-10 h-10 rounded-lg gradient-primary flex items-center justify-center",
              children: (0, _jsxRuntime.jsx)(_lucideReact.Fish, {
                className: "w-6 h-6 text-white"
              })
            })
          }), !isCollapsed && (0, _jsxRuntime.jsx)("div", {
            className: "min-w-0",
            children: (0, _jsxRuntime.jsx)("h2", {
              className: "text-base font-bold text-sidebar-foreground truncate",
              children: "AquaTracker"
            })
          })]
        })
      }), (0, _jsxRuntime.jsxs)(_sidebar.SidebarGroup, {
        className: "px-4 py-6",
        children: [(0, _jsxRuntime.jsx)(_sidebar.SidebarGroupLabel, {
          className: "text-sidebar-foreground/60 text-xs uppercase tracking-wider font-semibold mb-4",
          children: !isCollapsed ? "Dashboard Navigation" : "Menu"
        }), (0, _jsxRuntime.jsx)(_sidebar.SidebarGroupContent, {
          children: (0, _jsxRuntime.jsx)(_sidebar.SidebarMenu, {
            className: "space-y-2",
            children: navigationItems.map(item => (0, _jsxRuntime.jsx)(_sidebar.SidebarMenuItem, {
              children: (0, _jsxRuntime.jsx)(_sidebar.SidebarMenuButton, {
                asChild: true,
                className: "h-auto p-0",
                children: (0, _jsxRuntime.jsxs)(_reactRouterDom.NavLink, {
                  to: item.url,
                  className: "".concat(getNavCls(isActive(item.url)), " flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group"),
                  children: [(0, _jsxRuntime.jsx)(item.icon, {
                    className: "w-5 h-5 flex-shrink-0"
                  }), !isCollapsed && (0, _jsxRuntime.jsxs)("div", {
                    className: "flex-1 min-w-0",
                    children: [(0, _jsxRuntime.jsx)("div", {
                      className: "font-medium text-sm",
                      children: item.title
                    }), (0, _jsxRuntime.jsx)("div", {
                      className: "text-xs opacity-70 mt-1 line-clamp-1",
                      children: item.description
                    })]
                  })]
                })
              })
            }, item.title))
          })
        })]
      }), (0, _jsxRuntime.jsx)("div", {
        className: "mt-auto p-4 border-t border-sidebar-border",
        children: (0, _jsxRuntime.jsxs)("div", {
          className: "flex items-center gap-3",
          children: [(0, _jsxRuntime.jsx)(_lucideReact.Waves, {
            className: "w-5 h-5 text-accent"
          }), !isCollapsed && (0, _jsxRuntime.jsxs)("div", {
            className: "text-xs text-sidebar-foreground/60",
            children: ["Government of Tanzania", (0, _jsxRuntime.jsx)("br", {}), "Ministry of Livestock & Fisheries"]
          })]
        })
      })]
    })
  });
}