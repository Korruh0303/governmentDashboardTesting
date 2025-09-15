import { NavLink, useLocation } from "react-router-dom";
import { FileText, Filter, BarChart3, UserPlus, Fish, Waves } from "lucide-react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var navigationItems = [{
  title: "Dashboard",
  url: "/",
  icon: BarChart3,
  description: "Overview & key metrics"
}, {
  title: "Farm Registration",
  url: "/registration",
  icon: FileText,
  description: "Complete registry of all farms"
}, {
  title: "Farm Filtration",
  url: "/filtration",
  icon: Filter,
  description: "Filter by location & compliance"
}, {
  title: "National Analytics",
  url: "/analytics",
  icon: BarChart3,
  description: "Production trends & statistics"
}, {
  title: "Farm Onboarding",
  url: "/onboarding",
  icon: UserPlus,
  description: "Register new farms"
}];
export function AppSidebar() {
  var {
    state
  } = useSidebar();
  var location = useLocation();
  var currentPath = location.pathname;
  var isCollapsed = state === "collapsed";
  var isActive = path => currentPath === path;
  var getNavCls = active => active ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium border-r-2 border-accent" : "hover:bg-sidebar-accent/50 text-sidebar-foreground/80 hover:text-sidebar-foreground";
  return _jsx(Sidebar, {
    className: "".concat(isCollapsed ? "w-16" : "w-64", " transition-all duration-300 border-r"),
    collapsible: "icon",
    children: _jsxs(SidebarContent, {
      className: "bg-sidebar",
      children: [_jsx("div", {
        className: "p-6 border-b border-sidebar-border",
        children: _jsxs("div", {
          className: "flex items-center gap-3 min-w-0",
          children: [_jsx("div", {
            className: "flex-shrink-0",
            children: _jsx("div", {
              className: "w-10 h-10 rounded-lg gradient-primary flex items-center justify-center",
              children: _jsx(Fish, {
                className: "w-6 h-6 text-white"
              })
            })
          }), !isCollapsed && _jsx("div", {
            className: "min-w-0",
            children: _jsx("h2", {
              className: "text-base font-bold text-sidebar-foreground truncate",
              children: "AquaTracker"
            })
          })]
        })
      }), _jsxs(SidebarGroup, {
        className: "px-4 py-6",
        children: [_jsx(SidebarGroupLabel, {
          className: "text-sidebar-foreground/60 text-xs uppercase tracking-wider font-semibold mb-4",
          children: !isCollapsed ? "Dashboard Navigation" : "Menu"
        }), _jsx(SidebarGroupContent, {
          children: _jsx(SidebarMenu, {
            className: "space-y-2",
            children: navigationItems.map(item => _jsx(SidebarMenuItem, {
              children: _jsx(SidebarMenuButton, {
                asChild: true,
                className: "h-auto p-0",
                children: _jsxs(NavLink, {
                  to: item.url,
                  className: "".concat(getNavCls(isActive(item.url)), " flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group"),
                  children: [_jsx(item.icon, {
                    className: "w-5 h-5 flex-shrink-0"
                  }), !isCollapsed && _jsxs("div", {
                    className: "flex-1 min-w-0",
                    children: [_jsx("div", {
                      className: "font-medium text-sm",
                      children: item.title
                    }), _jsx("div", {
                      className: "text-xs opacity-70 mt-1 line-clamp-1",
                      children: item.description
                    })]
                  })]
                })
              })
            }, item.title))
          })
        })]
      }), _jsx("div", {
        className: "mt-auto p-4 border-t border-sidebar-border",
        children: _jsxs("div", {
          className: "flex items-center gap-3",
          children: [_jsx(Waves, {
            className: "w-5 h-5 text-accent"
          }), !isCollapsed && _jsxs("div", {
            className: "text-xs text-sidebar-foreground/60",
            children: ["Government of Tanzania", _jsx("br", {}), "Ministry of Livestock & Fisheries"]
          })]
        })
      })]
    })
  });
}