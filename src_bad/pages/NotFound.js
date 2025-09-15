"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactRouterDom = require("react-router-dom");
var _react = require("react");
var _button = require("@/components/ui/button");
var _jsxRuntime = require("react/jsx-runtime");
var NotFound = () => {
  var location = (0, _reactRouterDom.useLocation)();
  (0, _react.useEffect)(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);
  return (0, _jsxRuntime.jsx)("div", {
    className: "flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted",
    children: (0, _jsxRuntime.jsxs)("div", {
      className: "text-center space-y-6 max-w-md mx-auto p-8",
      children: [(0, _jsxRuntime.jsxs)("div", {
        className: "space-y-2",
        children: [(0, _jsxRuntime.jsx)("h1", {
          className: "text-6xl font-bold text-primary",
          children: "404"
        }), (0, _jsxRuntime.jsx)("h2", {
          className: "text-2xl font-semibold text-foreground",
          children: "Page Not Found"
        }), (0, _jsxRuntime.jsx)("p", {
          className: "text-muted-foreground",
          children: "The requested page could not be found in the Aquaculture Management System."
        })]
      }), (0, _jsxRuntime.jsxs)("div", {
        className: "space-y-3",
        children: [(0, _jsxRuntime.jsx)(_button.Button, {
          onClick: () => window.location.href = '/',
          className: "w-full",
          size: "lg",
          children: "Return to Dashboard"
        }), (0, _jsxRuntime.jsx)("p", {
          className: "text-xs text-muted-foreground",
          children: "Lake Tanganyika Aquaculture Portal - Kigoma Region"
        })]
      })]
    })
  });
};
var _default = exports.default = NotFound;