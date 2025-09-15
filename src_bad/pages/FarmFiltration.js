"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = FarmFiltration;
var _react = require("react");
var _lucideReact = require("lucide-react");
var _card = require("@/components/ui/card");
var _select = require("@/components/ui/select");
var _badge = require("@/components/ui/badge");
var _metricCard = require("@/components/ui/metric-card");
var _mockData = require("@/data/mockData");
var _jsxRuntime = require("react/jsx-runtime");
function FarmFiltration() {
  var [selectedLocation, setSelectedLocation] = (0, _react.useState)("all");
  var [selectedCompliance, setSelectedCompliance] = (0, _react.useState)("all");
  var [selectedProductionType, setSelectedProductionType] = (0, _react.useState)("all");
  var filteredFarms = (0, _react.useMemo)(() => {
    return _mockData.mockFarms.filter(farm => {
      var locationMatch = selectedLocation === "all" || farm.location === selectedLocation;
      var complianceMatch = selectedCompliance === "all" || farm.licenseStatus === selectedCompliance;
      var productionMatch = selectedProductionType === "all" || farm.species.some(species => species.toLowerCase().includes(selectedProductionType.toLowerCase()));
      return locationMatch && complianceMatch && productionMatch;
    });
  }, [selectedLocation, selectedCompliance, selectedProductionType]);
  var filteredMetrics = (0, _react.useMemo)(() => {
    var active = filteredFarms.filter(f => f.licenseStatus === 'active').length;
    var expired = filteredFarms.filter(f => f.licenseStatus === 'expired').length;
    var pending = filteredFarms.filter(f => f.licenseStatus === 'pending').length;
    var totalProduction = filteredFarms.reduce((sum, f) => sum + f.totalProduction, 0);
    return {
      active,
      expired,
      pending,
      totalProduction
    };
  }, [filteredFarms]);
  var getStatusBadge = status => {
    var variants = {
      active: "bg-success text-success-foreground",
      inactive: "bg-muted text-muted-foreground",
      expired: "bg-destructive text-destructive-foreground",
      pending: "bg-warning text-warning-foreground"
    };
    return variants[status] || "bg-muted";
  };
  var productionTypes = ["Tilapia", "Catfish", "Nile Perch", "Sardine"];
  return (0, _jsxRuntime.jsxs)("div", {
    className: "p-6 space-y-6",
    children: [(0, _jsxRuntime.jsx)("div", {
      className: "flex items-center justify-between",
      children: (0, _jsxRuntime.jsxs)("div", {
        children: [(0, _jsxRuntime.jsx)("h1", {
          className: "text-3xl font-bold text-foreground",
          children: "Farm Filtration"
        }), (0, _jsxRuntime.jsx)("p", {
          className: "text-muted-foreground mt-1",
          children: "Filter farms by location, production type, and compliance status"
        })]
      })
    }), (0, _jsxRuntime.jsxs)(_card.Card, {
      children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
        children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
          className: "flex items-center gap-2",
          children: [(0, _jsxRuntime.jsx)(_lucideReact.Filter, {
            className: "w-5 h-5"
          }), "Filter Options"]
        })
      }), (0, _jsxRuntime.jsx)(_card.CardContent, {
        children: (0, _jsxRuntime.jsxs)("div", {
          className: "grid grid-cols-1 md:grid-cols-3 gap-4",
          children: [(0, _jsxRuntime.jsxs)("div", {
            children: [(0, _jsxRuntime.jsx)("label", {
              className: "text-sm font-medium text-foreground mb-2 block",
              children: "Location"
            }), (0, _jsxRuntime.jsxs)(_select.Select, {
              value: selectedLocation,
              onValueChange: setSelectedLocation,
              children: [(0, _jsxRuntime.jsx)(_select.SelectTrigger, {
                children: (0, _jsxRuntime.jsx)(_select.SelectValue, {
                  placeholder: "Select location"
                })
              }), (0, _jsxRuntime.jsxs)(_select.SelectContent, {
                children: [(0, _jsxRuntime.jsx)(_select.SelectItem, {
                  value: "all",
                  children: "All Locations"
                }), _mockData.locations.map(location => (0, _jsxRuntime.jsx)(_select.SelectItem, {
                  value: location,
                  children: location
                }, location))]
              })]
            })]
          }), (0, _jsxRuntime.jsxs)("div", {
            children: [(0, _jsxRuntime.jsx)("label", {
              className: "text-sm font-medium text-foreground mb-2 block",
              children: "License Compliance"
            }), (0, _jsxRuntime.jsxs)(_select.Select, {
              value: selectedCompliance,
              onValueChange: setSelectedCompliance,
              children: [(0, _jsxRuntime.jsx)(_select.SelectTrigger, {
                children: (0, _jsxRuntime.jsx)(_select.SelectValue, {
                  placeholder: "Select compliance status"
                })
              }), (0, _jsxRuntime.jsxs)(_select.SelectContent, {
                children: [(0, _jsxRuntime.jsx)(_select.SelectItem, {
                  value: "all",
                  children: "All Status"
                }), (0, _jsxRuntime.jsx)(_select.SelectItem, {
                  value: "active",
                  children: "Active License"
                }), (0, _jsxRuntime.jsx)(_select.SelectItem, {
                  value: "expired",
                  children: "Expired License"
                }), (0, _jsxRuntime.jsx)(_select.SelectItem, {
                  value: "pending",
                  children: "Pending Review"
                })]
              })]
            })]
          }), (0, _jsxRuntime.jsxs)("div", {
            children: [(0, _jsxRuntime.jsx)("label", {
              className: "text-sm font-medium text-foreground mb-2 block",
              children: "Production Type"
            }), (0, _jsxRuntime.jsxs)(_select.Select, {
              value: selectedProductionType,
              onValueChange: setSelectedProductionType,
              children: [(0, _jsxRuntime.jsx)(_select.SelectTrigger, {
                children: (0, _jsxRuntime.jsx)(_select.SelectValue, {
                  placeholder: "Select production type"
                })
              }), (0, _jsxRuntime.jsxs)(_select.SelectContent, {
                children: [(0, _jsxRuntime.jsx)(_select.SelectItem, {
                  value: "all",
                  children: "All Types"
                }), productionTypes.map(type => (0, _jsxRuntime.jsx)(_select.SelectItem, {
                  value: type,
                  children: type
                }, type))]
              })]
            })]
          })]
        })
      })]
    }), (0, _jsxRuntime.jsxs)("div", {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
      children: [(0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Active Licenses",
        value: filteredMetrics.active,
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Award, {
          className: "w-6 h-6 text-success"
        }),
        variant: "secondary"
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Expired Licenses",
        value: filteredMetrics.expired,
        icon: (0, _jsxRuntime.jsx)(_lucideReact.AlertTriangle, {
          className: "w-6 h-6 text-destructive"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Pending Review",
        value: filteredMetrics.pending,
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Filter, {
          className: "w-6 h-6 text-warning"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Total Production",
        value: "".concat(filteredMetrics.totalProduction.toFixed(1), "t"),
        icon: (0, _jsxRuntime.jsx)(_lucideReact.MapPin, {
          className: "w-6 h-6 text-primary"
        }),
        variant: "primary"
      })]
    }), (0, _jsxRuntime.jsxs)(_card.Card, {
      children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
        children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
          children: ["Filtered Results (", filteredFarms.length, " farms)"]
        })
      }), (0, _jsxRuntime.jsxs)(_card.CardContent, {
        children: [(0, _jsxRuntime.jsx)("div", {
          className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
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
                  className: "flex flex-col gap-1",
                  children: [(0, _jsxRuntime.jsx)(_badge.Badge, {
                    className: getStatusBadge(farm.licenseStatus),
                    children: farm.licenseStatus
                  }), (0, _jsxRuntime.jsx)(_badge.Badge, {
                    variant: "outline",
                    className: "text-xs",
                    children: farm.location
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
                    children: "Production:"
                  }), (0, _jsxRuntime.jsxs)("p", {
                    className: "mt-1",
                    children: [farm.totalProduction, " tons"]
                  })]
                }), (0, _jsxRuntime.jsxs)("div", {
                  children: [(0, _jsxRuntime.jsx)("span", {
                    className: "font-medium text-muted-foreground",
                    children: "Farm Size:"
                  }), (0, _jsxRuntime.jsxs)("p", {
                    className: "mt-1",
                    children: [farm.farmSize, " cages"]
                  })]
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
                  children: farm.licenseStatus === 'expired' ? 'License Expired:' : 'License Expires:'
                }), (0, _jsxRuntime.jsx)("p", {
                  className: "mt-1 ".concat(farm.licenseStatus === 'expired' ? 'text-destructive' : ''),
                  children: new Date(farm.licenseExpiry).toLocaleDateString()
                })]
              }), farm.lastInspection && (0, _jsxRuntime.jsxs)("div", {
                className: "text-sm",
                children: [(0, _jsxRuntime.jsx)("span", {
                  className: "font-medium text-muted-foreground",
                  children: "Last Inspection:"
                }), (0, _jsxRuntime.jsx)("p", {
                  className: "mt-1",
                  children: new Date(farm.lastInspection).toLocaleDateString()
                })]
              })]
            })]
          }, farm.id))
        }), filteredFarms.length === 0 && (0, _jsxRuntime.jsxs)("div", {
          className: "text-center py-12",
          children: [(0, _jsxRuntime.jsx)(_lucideReact.Filter, {
            className: "w-12 h-12 text-muted-foreground mx-auto mb-4"
          }), (0, _jsxRuntime.jsx)("h3", {
            className: "text-lg font-semibold text-muted-foreground",
            children: "No farms match your filters"
          }), (0, _jsxRuntime.jsx)("p", {
            className: "text-sm text-muted-foreground mt-1",
            children: "Try adjusting your filter criteria to see more results"
          })]
        })]
      })]
    })]
  });
}