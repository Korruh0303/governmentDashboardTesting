"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _toaster = require("@/components/ui/toaster");
var _sonner = require("@/components/ui/sonner");
var _tooltip = require("@/components/ui/tooltip");
var _reactQuery = require("@tanstack/react-query");
var _reactRouterDom = require("react-router-dom");
var _DashboardLayout = require("@/components/layout/DashboardLayout");
var _Dashboard = _interopRequireDefault(require("./pages/Dashboard"));
var _FarmRegistration = _interopRequireDefault(require("./pages/FarmRegistration"));
var _FarmFiltration = _interopRequireDefault(require("./pages/FarmFiltration"));
var _NationalAnalytics = _interopRequireDefault(require("./pages/NationalAnalytics"));
var _FarmOnboarding = _interopRequireDefault(require("./pages/FarmOnboarding"));
var _NotFound = _interopRequireDefault(require("./pages/NotFound"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var queryClient = new _reactQuery.QueryClient();
var App = () => (0, _jsxRuntime.jsx)(_reactQuery.QueryClientProvider, {
  client: queryClient,
  children: (0, _jsxRuntime.jsxs)(_tooltip.TooltipProvider, {
    children: [(0, _jsxRuntime.jsx)(_toaster.Toaster, {}), (0, _jsxRuntime.jsx)(_sonner.Toaster, {}), (0, _jsxRuntime.jsx)(_reactRouterDom.BrowserRouter, {
      children: (0, _jsxRuntime.jsx)(_DashboardLayout.DashboardLayout, {
        children: (0, _jsxRuntime.jsxs)(_reactRouterDom.Routes, {
          children: [(0, _jsxRuntime.jsx)(_reactRouterDom.Route, {
            path: "/",
            element: (0, _jsxRuntime.jsx)(_Dashboard.default, {})
          }), (0, _jsxRuntime.jsx)(_reactRouterDom.Route, {
            path: "/registration",
            element: (0, _jsxRuntime.jsx)(_FarmRegistration.default, {})
          }), (0, _jsxRuntime.jsx)(_reactRouterDom.Route, {
            path: "/filtration",
            element: (0, _jsxRuntime.jsx)(_FarmFiltration.default, {})
          }), (0, _jsxRuntime.jsx)(_reactRouterDom.Route, {
            path: "/analytics",
            element: (0, _jsxRuntime.jsx)(_NationalAnalytics.default, {})
          }), (0, _jsxRuntime.jsx)(_reactRouterDom.Route, {
            path: "/onboarding",
            element: (0, _jsxRuntime.jsx)(_FarmOnboarding.default, {})
          }), (0, _jsxRuntime.jsx)(_reactRouterDom.Route, {
            path: "*",
            element: (0, _jsxRuntime.jsx)(_NotFound.default, {})
          })]
        })
      })
    })]
  })
});
var _default = exports.default = App;