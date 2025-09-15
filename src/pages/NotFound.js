import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var NotFound = () => {
  var location = useLocation();
  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);
  return _jsx("div", {
    className: "flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted",
    children: _jsxs("div", {
      className: "text-center space-y-6 max-w-md mx-auto p-8",
      children: [_jsxs("div", {
        className: "space-y-2",
        children: [_jsx("h1", {
          className: "text-6xl font-bold text-primary",
          children: "404"
        }), _jsx("h2", {
          className: "text-2xl font-semibold text-foreground",
          children: "Page Not Found"
        }), _jsx("p", {
          className: "text-muted-foreground",
          children: "The requested page could not be found in the Aquaculture Management System."
        })]
      }), _jsxs("div", {
        className: "space-y-3",
        children: [_jsx(Button, {
          onClick: () => window.location.href = '/',
          className: "w-full",
          size: "lg",
          children: "Return to Dashboard"
        }), _jsx("p", {
          className: "text-xs text-muted-foreground",
          children: "Lake Tanganyika Aquaculture Portal - Kigoma Region"
        })]
      })]
    })
  });
};
export default NotFound;