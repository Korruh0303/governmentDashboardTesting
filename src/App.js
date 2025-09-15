import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import FarmRegistration from "./pages/FarmRegistration";
import FarmFiltration from "./pages/FarmFiltration";
import NationalAnalytics from "./pages/NationalAnalytics";
import FarmOnboarding from "./pages/FarmOnboarding";
import NotFound from "./pages/NotFound";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var queryClient = new QueryClient();
var App = () => _jsx(QueryClientProvider, {
  client: queryClient,
  children: _jsxs(TooltipProvider, {
    children: [_jsx(Toaster, {}), _jsx(Sonner, {}), _jsx(BrowserRouter, {
      children: _jsx(DashboardLayout, {
        children: _jsxs(Routes, {
          children: [_jsx(Route, {
            path: "/",
            element: _jsx(Dashboard, {})
          }), _jsx(Route, {
            path: "/registration",
            element: _jsx(FarmRegistration, {})
          }), _jsx(Route, {
            path: "/filtration",
            element: _jsx(FarmFiltration, {})
          }), _jsx(Route, {
            path: "/analytics",
            element: _jsx(NationalAnalytics, {})
          }), _jsx(Route, {
            path: "/onboarding",
            element: _jsx(FarmOnboarding, {})
          }), _jsx(Route, {
            path: "*",
            element: _jsx(NotFound, {})
          })]
        })
      })
    })]
  })
});
export default App;