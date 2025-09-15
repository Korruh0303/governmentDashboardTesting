"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = FarmRegistration;
var _react = require("react");
var _lucideReact = require("lucide-react");
var _input = require("@/components/ui/input");
var _select = require("@/components/ui/select");
var _card = require("@/components/ui/card");
var _badge = require("@/components/ui/badge");
var _metricCard = require("@/components/ui/metric-card");
var _mockData = require("@/data/mockData");
var _jsxRuntime = require("react/jsx-runtime");
function FarmRegistration() {
  var [searchTerm, setSearchTerm] = (0, _react.useState)("");
  var [selectedFarm, setSelectedFarm] = (0, _react.useState)("");
  var metrics = (0, _react.useMemo)(() => {
    var totalFarms = _mockData.mockFarms.length;
    var activeFarms = _mockData.mockFarms.filter(f => f.status === 'active').length;
    var inactiveFarms = totalFarms - activeFarms;
    var totalCages = _mockData.mockFarms.reduce((sum, f) => sum + f.farmSize, 0);
    var registeredFarms = _mockData.mockFarms.filter(f => f.licenseStatus === 'active').length;
    return {
      totalFarms,
      registeredFarms,
      totalCages,
      activeFarms,
      inactiveFarms
    };
  }, []);
  var filteredFarms = (0, _react.useMemo)(() => {
    if (!searchTerm) return _mockData.mockFarms;
    return _mockData.mockFarms.filter(farm => farm.farmName.toLowerCase().includes(searchTerm.toLowerCase()) || farm.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) || farm.location.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);
  var getStatusBadge = status => {
    var variants = {
      active: "bg-success text-success-foreground",
      inactive: "bg-muted text-muted-foreground",
      expired: "bg-destructive text-destructive-foreground",
      pending: "bg-warning text-warning-foreground"
    };
    return variants[status] || "bg-muted";
  };
  return (0, _jsxRuntime.jsxs)("div", {
    className: "p-6 space-y-6",
    children: [(0, _jsxRuntime.jsx)("div", {
      className: "flex items-center justify-between",
      children: (0, _jsxRuntime.jsxs)("div", {
        children: [(0, _jsxRuntime.jsx)("h1", {
          className: "text-3xl font-bold text-foreground",
          children: "Farm Registration"
        }), (0, _jsxRuntime.jsx)("p", {
          className: "text-muted-foreground mt-1",
          children: "Complete registry of all aquaculture farms in Kigoma Region"
        })]
      })
    }), (0, _jsxRuntime.jsxs)("div", {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6",
      children: [(0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Total Farms",
        value: metrics.totalFarms,
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Building2, {
          className: "w-6 h-6 text-primary"
        }),
        variant: "primary"
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Registered Farms",
        value: metrics.registeredFarms,
        change: "+12% this month",
        changeType: "positive",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Fish, {
          className: "w-6 h-6 text-secondary"
        }),
        variant: "secondary"
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Total Cages",
        value: metrics.totalCages,
        change: "+8 new cages",
        changeType: "positive",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Activity, {
          className: "w-6 h-6 text-accent"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Active Farms",
        value: metrics.activeFarms,
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Users, {
          className: "w-6 h-6 text-success"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Inactive Farms",
        value: metrics.inactiveFarms,
        icon: (0, _jsxRuntime.jsx)(_lucideReact.AlertCircle, {
          className: "w-6 h-6 text-warning"
        })
      })]
    }), (0, _jsxRuntime.jsxs)(_card.Card, {
      children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
        children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
          className: "flex items-center gap-2",
          children: [(0, _jsxRuntime.jsx)(_lucideReact.Search, {
            className: "w-5 h-5"
          }), "Search Farms"]
        })
      }), (0, _jsxRuntime.jsx)(_card.CardContent, {
        children: (0, _jsxRuntime.jsxs)("div", {
          className: "flex gap-4",
          children: [(0, _jsxRuntime.jsx)("div", {
            className: "flex-1",
            children: (0, _jsxRuntime.jsx)(_input.Input, {
              placeholder: "Search by farm name, farmer name, or location...",
              value: searchTerm,
              onChange: e => setSearchTerm(e.target.value),
              className: "w-full"
            })
          }), (0, _jsxRuntime.jsxs)(_select.Select, {
            value: selectedFarm,
            onValueChange: setSelectedFarm,
            children: [(0, _jsxRuntime.jsx)(_select.SelectTrigger, {
              className: "w-64",
              children: (0, _jsxRuntime.jsx)(_select.SelectValue, {
                placeholder: "Select specific farm"
              })
            }), (0, _jsxRuntime.jsxs)(_select.SelectContent, {
              children: [(0, _jsxRuntime.jsx)(_select.SelectItem, {
                value: "all",
                children: "All Farms"
              }), _mockData.mockFarms.map(farm => (0, _jsxRuntime.jsx)(_select.SelectItem, {
                value: farm.id,
                children: farm.farmName
              }, farm.id))]
            })]
          })]
        })
      })]
    }), (0, _jsxRuntime.jsx)("div", {
      className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
      children: filteredFarms.map(farm => (0, _jsxRuntime.jsxs)(_card.Card, {
        className: "hover:shadow-lg transition-shadow duration-300",
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          className: "pb-3",
          children: (0, _jsxRuntime.jsxs)("div", {
            className: "flex items-start justify-between",
            children: [(0, _jsxRuntime.jsxs)("div", {
              children: [(0, _jsxRuntime.jsx)(_card.CardTitle, {
                className: "text-lg",
                children: farm.farmName
              }), (0, _jsxRuntime.jsx)("p", {
                className: "text-sm text-muted-foreground mt-1",
                children: farm.farmerName
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              className: "flex gap-2",
              children: [(0, _jsxRuntime.jsx)(_badge.Badge, {
                className: getStatusBadge(farm.status),
                children: farm.status
              }), (0, _jsxRuntime.jsx)(_badge.Badge, {
                className: getStatusBadge(farm.licenseStatus),
                children: farm.licenseStatus
              })]
            })]
          })
        }), (0, _jsxRuntime.jsxs)(_card.CardContent, {
          className: "space-y-3",
          children: [(0, _jsxRuntime.jsxs)("div", {
            className: "grid grid-cols-2 gap-4 text-sm",
            children: [(0, _jsxRuntime.jsxs)("div", {
              children: [(0, _jsxRuntime.jsx)("span", {
                className: "font-medium text-muted-foreground",
                children: "Phone:"
              }), (0, _jsxRuntime.jsx)("p", {
                className: "mt-1",
                children: farm.phoneNumber
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              children: [(0, _jsxRuntime.jsx)("span", {
                className: "font-medium text-muted-foreground",
                children: "Location:"
              }), (0, _jsxRuntime.jsx)("p", {
                className: "mt-1",
                children: farm.location
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              children: [(0, _jsxRuntime.jsx)("span", {
                className: "font-medium text-muted-foreground",
                children: "Farm Size:"
              }), (0, _jsxRuntime.jsxs)("p", {
                className: "mt-1",
                children: [farm.farmSize, " cages"]
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              children: [(0, _jsxRuntime.jsx)("span", {
                className: "font-medium text-muted-foreground",
                children: "Production:"
              }), (0, _jsxRuntime.jsxs)("p", {
                className: "mt-1",
                children: [farm.totalProduction, " tons"]
              })]
            })]
          }), farm.email && (0, _jsxRuntime.jsxs)("div", {
            className: "text-sm",
            children: [(0, _jsxRuntime.jsx)("span", {
              className: "font-medium text-muted-foreground",
              children: "Email:"
            }), (0, _jsxRuntime.jsx)("p", {
              className: "mt-1 text-primary",
              children: farm.email
            })]
          }), (0, _jsxRuntime.jsxs)("div", {
            className: "text-sm",
            children: [(0, _jsxRuntime.jsx)("span", {
              className: "font-medium text-muted-foreground",
              children: "Species:"
            }), (0, _jsxRuntime.jsx)("div", {
              className: "flex flex-wrap gap-1 mt-1",
              children: farm.species.map(species => (0, _jsxRuntime.jsx)(_badge.Badge, {
                variant: "outline",
                className: "text-xs",
                children: species
              }, species))
            })]
          }), farm.licenseExpiry && (0, _jsxRuntime.jsxs)("div", {
            className: "text-sm",
            children: [(0, _jsxRuntime.jsx)("span", {
              className: "font-medium text-muted-foreground",
              children: "License Expires:"
            }), (0, _jsxRuntime.jsx)("p", {
              className: "mt-1",
              children: new Date(farm.licenseExpiry).toLocaleDateString()
            })]
          })]
        })]
      }, farm.id))
    }), filteredFarms.length === 0 && (0, _jsxRuntime.jsx)(_card.Card, {
      children: (0, _jsxRuntime.jsx)(_card.CardContent, {
        className: "flex items-center justify-center py-12",
        children: (0, _jsxRuntime.jsxs)("div", {
          className: "text-center",
          children: [(0, _jsxRuntime.jsx)(_lucideReact.Fish, {
            className: "w-12 h-12 text-muted-foreground mx-auto mb-4"
          }), (0, _jsxRuntime.jsx)("h3", {
            className: "text-lg font-semibold text-muted-foreground",
            children: "No farms found"
          }), (0, _jsxRuntime.jsx)("p", {
            className: "text-sm text-muted-foreground mt-1",
            children: "Try adjusting your search criteria"
          })]
        })
      })
    })]
  });
}