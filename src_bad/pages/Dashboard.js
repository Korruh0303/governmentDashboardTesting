"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = Dashboard;
var _metricCard = require("@/components/ui/metric-card");
var _reactRouterDom = require("react-router-dom");
var _card = require("@/components/ui/card");
var _badge = require("@/components/ui/badge");
var _progress = require("@/components/ui/progress");
var _lucideReact = require("lucide-react");
var _mockData = require("@/data/mockData");
var _jsxRuntime = require("react/jsx-runtime");
function Dashboard() {
  var totalFarms = _mockData.mockFarms.length;
  var activeFarms = _mockData.mockFarms.filter(farm => farm.status === "active").length;
  var inactiveFarms = totalFarms - activeFarms;
  var totalCages = _mockData.mockFarms.reduce((sum, farm) => sum + farm.farmSize, 0);
  var licensedFarms = _mockData.mockFarms.filter(farm => farm.licenseStatus === "active").length;
  var avgProduction = _mockData.mockFarms.reduce((sum, farm) => sum + farm.totalProduction, 0) / totalFarms;
  var totalProduction = _mockData.mockFarms.reduce((sum, farm) => sum + farm.totalProduction, 0);
  var estimatedRevenueTZS = totalProduction * _mockData.PRICE_PER_TON_TZS;
  var recentActivity = [{
    id: 1,
    action: "New farm registered",
    farm: "Ujuzi Fish Farm",
    time: "2 hours ago",
    type: "success"
  }, {
    id: 2,
    action: "License expired",
    farm: "Malaika Aquaculture",
    time: "1 day ago",
    type: "warning"
  }, {
    id: 3,
    action: "Production reported",
    farm: "Bahari Fish Farm",
    time: "3 days ago",
    type: "info"
  }, {
    id: 4,
    action: "Compliance check completed",
    farm: "Tanganyika Fisheries",
    time: "1 week ago",
    type: "success"
  }];
  var locationStats = [{
    location: "Kigoma Urban",
    farms: 8,
    percentage: 33
  }, {
    location: "Kasulu",
    farms: 6,
    percentage: 25
  }, {
    location: "Kibondo",
    farms: 5,
    percentage: 21
  }, {
    location: "Kakonko",
    farms: 3,
    percentage: 13
  }, {
    location: "Uvinza",
    farms: 2,
    percentage: 8
  }];
  return (0, _jsxRuntime.jsxs)("div", {
    className: "space-y-6",
    children: [(0, _jsxRuntime.jsxs)("div", {
      className: "space-y-2",
      children: [(0, _jsxRuntime.jsx)("h1", {
        className: "text-3xl font-bold tracking-tight text-foreground",
        children: "GovernmentDashboard"
      }), (0, _jsxRuntime.jsx)("p", {
        className: "text-muted-foreground",
        children: "Welcome to the Aquaculture Management System"
      })]
    }), (0, _jsxRuntime.jsxs)("div", {
      className: "grid gap-4 md:grid-cols-2 lg:grid-cols-4",
      children: [(0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Total Farms",
        value: totalFarms.toString(),
        change: "+12% from last month",
        changeType: "positive",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Fish, {
          className: "w-6 h-6 text-primary"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Active Farms",
        value: activeFarms.toString(),
        change: "".concat(inactiveFarms, " inactive"),
        changeType: "neutral",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.CheckCircle, {
          className: "w-6 h-6 text-success"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Total Cages",
        value: totalCages.toString(),
        change: "+15% from last month",
        changeType: "positive",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Waves, {
          className: "w-6 h-6 text-accent"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Avg. Monthly Production",
        value: "".concat(avgProduction.toFixed(0), " kg"),
        change: "+5% from last month",
        changeType: "positive",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.TrendingUp, {
          className: "w-6 h-6 text-primary"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Estimated Revenue",
        value: "TZS ".concat(estimatedRevenueTZS.toFixed(1), "M"),
        change: "@ ".concat(_mockData.PRICE_PER_TON_TZS, "M per ton"),
        changeType: "neutral",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.TrendingUp, {
          className: "w-6 h-6 text-success"
        })
      })]
    }), (0, _jsxRuntime.jsxs)("div", {
      className: "grid gap-6 lg:grid-cols-3",
      children: [(0, _jsxRuntime.jsxs)(_card.Card, {
        className: "lg:col-span-1",
        children: [(0, _jsxRuntime.jsxs)(_card.CardHeader, {
          children: [(0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.MapPin, {
              className: "w-5 h-5 text-primary"
            }), "Farms by Location"]
          }), (0, _jsxRuntime.jsx)(_card.CardDescription, {
            children: "Distribution across Kigoma districts"
          })]
        }), (0, _jsxRuntime.jsx)(_card.CardContent, {
          className: "space-y-4",
          children: locationStats.map((stat, index) => (0, _jsxRuntime.jsxs)("div", {
            className: "space-y-2",
            children: [(0, _jsxRuntime.jsxs)("div", {
              className: "flex justify-between text-sm",
              children: [(0, _jsxRuntime.jsx)("span", {
                className: "text-foreground",
                children: stat.location
              }), (0, _jsxRuntime.jsxs)("span", {
                className: "text-muted-foreground",
                children: [stat.farms, " farms"]
              })]
            }), (0, _jsxRuntime.jsx)(_progress.Progress, {
              value: stat.percentage,
              className: "h-2"
            })]
          }, index))
        })]
      }), (0, _jsxRuntime.jsxs)(_card.Card, {
        className: "lg:col-span-1",
        children: [(0, _jsxRuntime.jsxs)(_card.CardHeader, {
          children: [(0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.AlertTriangle, {
              className: "w-5 h-5 text-warning"
            }), "License Compliance"]
          }), (0, _jsxRuntime.jsx)(_card.CardDescription, {
            children: "Current licensing status"
          })]
        }), (0, _jsxRuntime.jsxs)(_card.CardContent, {
          className: "space-y-4",
          children: [(0, _jsxRuntime.jsxs)("div", {
            className: "flex items-center justify-between",
            children: [(0, _jsxRuntime.jsxs)("div", {
              className: "space-y-1",
              children: [(0, _jsxRuntime.jsx)("p", {
                className: "text-2xl font-bold text-success",
                children: licensedFarms
              }), (0, _jsxRuntime.jsx)("p", {
                className: "text-xs text-muted-foreground",
                children: "Active Licenses"
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              className: "space-y-1 text-right",
              children: [(0, _jsxRuntime.jsx)("p", {
                className: "text-2xl font-bold text-destructive",
                children: totalFarms - licensedFarms
              }), (0, _jsxRuntime.jsx)("p", {
                className: "text-xs text-muted-foreground",
                children: "Expired/Pending"
              })]
            })]
          }), (0, _jsxRuntime.jsx)(_progress.Progress, {
            value: licensedFarms / totalFarms * 100,
            className: "h-2"
          }), (0, _jsxRuntime.jsxs)("div", {
            className: "flex justify-between text-xs text-muted-foreground",
            children: [(0, _jsxRuntime.jsxs)("span", {
              children: [Math.round(licensedFarms / totalFarms * 100), "% Compliant"]
            }), (0, _jsxRuntime.jsxs)("span", {
              children: [totalFarms - licensedFarms, " Need Attention"]
            })]
          })]
        })]
      }), (0, _jsxRuntime.jsxs)(_card.Card, {
        className: "lg:col-span-1",
        children: [(0, _jsxRuntime.jsxs)(_card.CardHeader, {
          children: [(0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Calendar, {
              className: "w-5 h-5 text-accent"
            }), "Recent Activity"]
          }), (0, _jsxRuntime.jsx)(_card.CardDescription, {
            children: "Latest system updates"
          })]
        }), (0, _jsxRuntime.jsx)(_card.CardContent, {
          children: (0, _jsxRuntime.jsx)("div", {
            className: "space-y-3",
            children: recentActivity.map(activity => (0, _jsxRuntime.jsxs)("div", {
              className: "flex items-start space-x-3",
              children: [(0, _jsxRuntime.jsx)(_badge.Badge, {
                variant: activity.type === "success" ? "default" : activity.type === "warning" ? "destructive" : "secondary",
                className: "mt-0.5",
                children: activity.type === "success" ? "✓" : activity.type === "warning" ? "!" : "i"
              }), (0, _jsxRuntime.jsxs)("div", {
                className: "space-y-1 flex-1",
                children: [(0, _jsxRuntime.jsx)("p", {
                  className: "text-sm font-medium text-foreground",
                  children: activity.action
                }), (0, _jsxRuntime.jsxs)("p", {
                  className: "text-xs text-muted-foreground",
                  children: [activity.farm, " \u2022 ", activity.time]
                })]
              })]
            }, activity.id))
          })
        })]
      })]
    }), (0, _jsxRuntime.jsxs)(_card.Card, {
      children: [(0, _jsxRuntime.jsxs)(_card.CardHeader, {
        children: [(0, _jsxRuntime.jsx)(_card.CardTitle, {
          children: "Quick Actions"
        }), (0, _jsxRuntime.jsx)(_card.CardDescription, {
          children: "Common tasks and shortcuts"
        })]
      }), (0, _jsxRuntime.jsx)(_card.CardContent, {
        children: (0, _jsxRuntime.jsxs)("div", {
          className: "grid gap-4 md:grid-cols-2 lg:grid-cols-4",
          children: [(0, _jsxRuntime.jsxs)(_reactRouterDom.Link, {
            to: "/onboarding",
            className: "flex flex-col items-center space-y-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors",
            "aria-label": "Register New Farm",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Users, {
              className: "w-8 h-8 text-primary"
            }), (0, _jsxRuntime.jsx)("span", {
              className: "text-sm font-medium",
              children: "Register New Farm"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactRouterDom.Link, {
            to: "/registration",
            className: "flex flex-col items-center space-y-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors",
            "aria-label": "View All Farms",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Fish, {
              className: "w-8 h-8 text-primary"
            }), (0, _jsxRuntime.jsx)("span", {
              className: "text-sm font-medium",
              children: "View All Farms"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactRouterDom.Link, {
            to: "/filtration",
            className: "flex flex-col items-center space-y-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors",
            "aria-label": "Check Compliance",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.AlertTriangle, {
              className: "w-8 h-8 text-warning"
            }), (0, _jsxRuntime.jsx)("span", {
              className: "text-sm font-medium",
              children: "Check Compliance"
            })]
          }), (0, _jsxRuntime.jsxs)(_reactRouterDom.Link, {
            to: "/analytics",
            className: "flex flex-col items-center space-y-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors",
            "aria-label": "View Analytics",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.TrendingUp, {
              className: "w-8 h-8 text-success"
            }), (0, _jsxRuntime.jsx)("span", {
              className: "text-sm font-medium",
              children: "View Analytics"
            })]
          })]
        })
      })]
    })]
  });
}