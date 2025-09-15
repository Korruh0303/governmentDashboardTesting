import { MetricCard } from "@/components/ui/metric-card";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Fish, Users, MapPin, TrendingUp, AlertTriangle, CheckCircle, Calendar, Waves } from "lucide-react";
import { mockFarms, PRICE_PER_TON_TZS } from "@/data/mockData";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function Dashboard() {
  var totalFarms = mockFarms.length;
  var activeFarms = mockFarms.filter(farm => farm.status === "active").length;
  var inactiveFarms = totalFarms - activeFarms;
  var totalCages = mockFarms.reduce((sum, farm) => sum + farm.farmSize, 0);
  var licensedFarms = mockFarms.filter(farm => farm.licenseStatus === "active").length;
  var avgProduction = mockFarms.reduce((sum, farm) => sum + farm.totalProduction, 0) / totalFarms;
  var totalProduction = mockFarms.reduce((sum, farm) => sum + farm.totalProduction, 0);
  var estimatedRevenueTZS = totalProduction * PRICE_PER_TON_TZS;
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
  return _jsxs("div", {
    className: "space-y-6",
    children: [_jsxs("div", {
      className: "space-y-2",
      children: [_jsx("h1", {
        className: "text-3xl font-bold tracking-tight text-foreground",
        children: "GovernmentDashboard"
      }), _jsx("p", {
        className: "text-muted-foreground",
        children: "Welcome to the Aquaculture Management System"
      })]
    }), _jsxs("div", {
      className: "grid gap-4 md:grid-cols-2 lg:grid-cols-4",
      children: [_jsx(MetricCard, {
        title: "Total Farms",
        value: totalFarms.toString(),
        change: "+12% from last month",
        changeType: "positive",
        icon: _jsx(Fish, {
          className: "w-6 h-6 text-primary"
        })
      }), _jsx(MetricCard, {
        title: "Active Farms",
        value: activeFarms.toString(),
        change: "".concat(inactiveFarms, " inactive"),
        changeType: "neutral",
        icon: _jsx(CheckCircle, {
          className: "w-6 h-6 text-success"
        })
      }), _jsx(MetricCard, {
        title: "Total Cages",
        value: totalCages.toString(),
        change: "+15% from last month",
        changeType: "positive",
        icon: _jsx(Waves, {
          className: "w-6 h-6 text-accent"
        })
      }), _jsx(MetricCard, {
        title: "Avg. Monthly Production",
        value: "".concat(avgProduction.toFixed(0), " kg"),
        change: "+5% from last month",
        changeType: "positive",
        icon: _jsx(TrendingUp, {
          className: "w-6 h-6 text-primary"
        })
      }), _jsx(MetricCard, {
        title: "Estimated Revenue",
        value: "TZS ".concat(estimatedRevenueTZS.toFixed(1), "M"),
        change: "@ ".concat(PRICE_PER_TON_TZS, "M per ton"),
        changeType: "neutral",
        icon: _jsx(TrendingUp, {
          className: "w-6 h-6 text-success"
        })
      })]
    }), _jsxs("div", {
      className: "grid gap-6 lg:grid-cols-3",
      children: [_jsxs(Card, {
        className: "lg:col-span-1",
        children: [_jsxs(CardHeader, {
          children: [_jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(MapPin, {
              className: "w-5 h-5 text-primary"
            }), "Farms by Location"]
          }), _jsx(CardDescription, {
            children: "Distribution across Kigoma districts"
          })]
        }), _jsx(CardContent, {
          className: "space-y-4",
          children: locationStats.map((stat, index) => _jsxs("div", {
            className: "space-y-2",
            children: [_jsxs("div", {
              className: "flex justify-between text-sm",
              children: [_jsx("span", {
                className: "text-foreground",
                children: stat.location
              }), _jsxs("span", {
                className: "text-muted-foreground",
                children: [stat.farms, " farms"]
              })]
            }), _jsx(Progress, {
              value: stat.percentage,
              className: "h-2"
            })]
          }, index))
        })]
      }), _jsxs(Card, {
        className: "lg:col-span-1",
        children: [_jsxs(CardHeader, {
          children: [_jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(AlertTriangle, {
              className: "w-5 h-5 text-warning"
            }), "License Compliance"]
          }), _jsx(CardDescription, {
            children: "Current licensing status"
          })]
        }), _jsxs(CardContent, {
          className: "space-y-4",
          children: [_jsxs("div", {
            className: "flex items-center justify-between",
            children: [_jsxs("div", {
              className: "space-y-1",
              children: [_jsx("p", {
                className: "text-2xl font-bold text-success",
                children: licensedFarms
              }), _jsx("p", {
                className: "text-xs text-muted-foreground",
                children: "Active Licenses"
              })]
            }), _jsxs("div", {
              className: "space-y-1 text-right",
              children: [_jsx("p", {
                className: "text-2xl font-bold text-destructive",
                children: totalFarms - licensedFarms
              }), _jsx("p", {
                className: "text-xs text-muted-foreground",
                children: "Expired/Pending"
              })]
            })]
          }), _jsx(Progress, {
            value: licensedFarms / totalFarms * 100,
            className: "h-2"
          }), _jsxs("div", {
            className: "flex justify-between text-xs text-muted-foreground",
            children: [_jsxs("span", {
              children: [Math.round(licensedFarms / totalFarms * 100), "% Compliant"]
            }), _jsxs("span", {
              children: [totalFarms - licensedFarms, " Need Attention"]
            })]
          })]
        })]
      }), _jsxs(Card, {
        className: "lg:col-span-1",
        children: [_jsxs(CardHeader, {
          children: [_jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(Calendar, {
              className: "w-5 h-5 text-accent"
            }), "Recent Activity"]
          }), _jsx(CardDescription, {
            children: "Latest system updates"
          })]
        }), _jsx(CardContent, {
          children: _jsx("div", {
            className: "space-y-3",
            children: recentActivity.map(activity => _jsxs("div", {
              className: "flex items-start space-x-3",
              children: [_jsx(Badge, {
                variant: activity.type === "success" ? "default" : activity.type === "warning" ? "destructive" : "secondary",
                className: "mt-0.5",
                children: activity.type === "success" ? "✓" : activity.type === "warning" ? "!" : "i"
              }), _jsxs("div", {
                className: "space-y-1 flex-1",
                children: [_jsx("p", {
                  className: "text-sm font-medium text-foreground",
                  children: activity.action
                }), _jsxs("p", {
                  className: "text-xs text-muted-foreground",
                  children: [activity.farm, " \u2022 ", activity.time]
                })]
              })]
            }, activity.id))
          })
        })]
      })]
    }), _jsxs(Card, {
      children: [_jsxs(CardHeader, {
        children: [_jsx(CardTitle, {
          children: "Quick Actions"
        }), _jsx(CardDescription, {
          children: "Common tasks and shortcuts"
        })]
      }), _jsx(CardContent, {
        children: _jsxs("div", {
          className: "grid gap-4 md:grid-cols-2 lg:grid-cols-4",
          children: [_jsxs(Link, {
            to: "/onboarding",
            className: "flex flex-col items-center space-y-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors",
            "aria-label": "Register New Farm",
            children: [_jsx(Users, {
              className: "w-8 h-8 text-primary"
            }), _jsx("span", {
              className: "text-sm font-medium",
              children: "Register New Farm"
            })]
          }), _jsxs(Link, {
            to: "/registration",
            className: "flex flex-col items-center space-y-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors",
            "aria-label": "View All Farms",
            children: [_jsx(Fish, {
              className: "w-8 h-8 text-primary"
            }), _jsx("span", {
              className: "text-sm font-medium",
              children: "View All Farms"
            })]
          }), _jsxs(Link, {
            to: "/filtration",
            className: "flex flex-col items-center space-y-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors",
            "aria-label": "Check Compliance",
            children: [_jsx(AlertTriangle, {
              className: "w-8 h-8 text-warning"
            }), _jsx("span", {
              className: "text-sm font-medium",
              children: "Check Compliance"
            })]
          }), _jsxs(Link, {
            to: "/analytics",
            className: "flex flex-col items-center space-y-2 p-4 border rounded-lg hover:bg-muted/50 transition-colors",
            "aria-label": "View Analytics",
            children: [_jsx(TrendingUp, {
              className: "w-8 h-8 text-success"
            }), _jsx("span", {
              className: "text-sm font-medium",
              children: "View Analytics"
            })]
          })]
        })
      })]
    })]
  });
}