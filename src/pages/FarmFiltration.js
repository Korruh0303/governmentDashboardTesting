import { useState, useMemo } from "react";
import { Filter, MapPin, Award, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/ui/metric-card";
import { mockFarms, locations } from "@/data/mockData";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function FarmFiltration() {
  var [selectedLocation, setSelectedLocation] = useState("all");
  var [selectedCompliance, setSelectedCompliance] = useState("all");
  var [selectedProductionType, setSelectedProductionType] = useState("all");
  var filteredFarms = useMemo(() => {
    return mockFarms.filter(farm => {
      var locationMatch = selectedLocation === "all" || farm.location === selectedLocation;
      var complianceMatch = selectedCompliance === "all" || farm.licenseStatus === selectedCompliance;
      var productionMatch = selectedProductionType === "all" || farm.species.some(species => species.toLowerCase().includes(selectedProductionType.toLowerCase()));
      return locationMatch && complianceMatch && productionMatch;
    });
  }, [selectedLocation, selectedCompliance, selectedProductionType]);
  var filteredMetrics = useMemo(() => {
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
  return _jsxs("div", {
    className: "p-6 space-y-6",
    children: [_jsx("div", {
      className: "flex items-center justify-between",
      children: _jsxs("div", {
        children: [_jsx("h1", {
          className: "text-3xl font-bold text-foreground",
          children: "Farm Filtration"
        }), _jsx("p", {
          className: "text-muted-foreground mt-1",
          children: "Filter farms by location, production type, and compliance status"
        })]
      })
    }), _jsxs(Card, {
      children: [_jsx(CardHeader, {
        children: _jsxs(CardTitle, {
          className: "flex items-center gap-2",
          children: [_jsx(Filter, {
            className: "w-5 h-5"
          }), "Filter Options"]
        })
      }), _jsx(CardContent, {
        children: _jsxs("div", {
          className: "grid grid-cols-1 md:grid-cols-3 gap-4",
          children: [_jsxs("div", {
            children: [_jsx("label", {
              className: "text-sm font-medium text-foreground mb-2 block",
              children: "Location"
            }), _jsxs(Select, {
              value: selectedLocation,
              onValueChange: setSelectedLocation,
              children: [_jsx(SelectTrigger, {
                children: _jsx(SelectValue, {
                  placeholder: "Select location"
                })
              }), _jsxs(SelectContent, {
                children: [_jsx(SelectItem, {
                  value: "all",
                  children: "All Locations"
                }), locations.map(location => _jsx(SelectItem, {
                  value: location,
                  children: location
                }, location))]
              })]
            })]
          }), _jsxs("div", {
            children: [_jsx("label", {
              className: "text-sm font-medium text-foreground mb-2 block",
              children: "License Compliance"
            }), _jsxs(Select, {
              value: selectedCompliance,
              onValueChange: setSelectedCompliance,
              children: [_jsx(SelectTrigger, {
                children: _jsx(SelectValue, {
                  placeholder: "Select compliance status"
                })
              }), _jsxs(SelectContent, {
                children: [_jsx(SelectItem, {
                  value: "all",
                  children: "All Status"
                }), _jsx(SelectItem, {
                  value: "active",
                  children: "Active License"
                }), _jsx(SelectItem, {
                  value: "expired",
                  children: "Expired License"
                }), _jsx(SelectItem, {
                  value: "pending",
                  children: "Pending Review"
                })]
              })]
            })]
          }), _jsxs("div", {
            children: [_jsx("label", {
              className: "text-sm font-medium text-foreground mb-2 block",
              children: "Production Type"
            }), _jsxs(Select, {
              value: selectedProductionType,
              onValueChange: setSelectedProductionType,
              children: [_jsx(SelectTrigger, {
                children: _jsx(SelectValue, {
                  placeholder: "Select production type"
                })
              }), _jsxs(SelectContent, {
                children: [_jsx(SelectItem, {
                  value: "all",
                  children: "All Types"
                }), productionTypes.map(type => _jsx(SelectItem, {
                  value: type,
                  children: type
                }, type))]
              })]
            })]
          })]
        })
      })]
    }), _jsxs("div", {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
      children: [_jsx(MetricCard, {
        title: "Active Licenses",
        value: filteredMetrics.active,
        icon: _jsx(Award, {
          className: "w-6 h-6 text-success"
        }),
        variant: "secondary"
      }), _jsx(MetricCard, {
        title: "Expired Licenses",
        value: filteredMetrics.expired,
        icon: _jsx(AlertTriangle, {
          className: "w-6 h-6 text-destructive"
        })
      }), _jsx(MetricCard, {
        title: "Pending Review",
        value: filteredMetrics.pending,
        icon: _jsx(Filter, {
          className: "w-6 h-6 text-warning"
        })
      }), _jsx(MetricCard, {
        title: "Total Production",
        value: "".concat(filteredMetrics.totalProduction.toFixed(1), "t"),
        icon: _jsx(MapPin, {
          className: "w-6 h-6 text-primary"
        }),
        variant: "primary"
      })]
    }), _jsxs(Card, {
      children: [_jsx(CardHeader, {
        children: _jsxs(CardTitle, {
          children: ["Filtered Results (", filteredFarms.length, " farms)"]
        })
      }), _jsxs(CardContent, {
        children: [_jsx("div", {
          className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
          children: filteredFarms.map(farm => _jsxs(Card, {
            className: "hover:shadow-lg transition-shadow duration-300",
            children: [_jsx(CardHeader, {
              className: "pb-3",
              children: _jsxs("div", {
                className: "flex items-start justify-between",
                children: [_jsxs("div", {
                  children: [_jsx(CardTitle, {
                    className: "text-lg",
                    children: farm.farmName
                  }), _jsx("p", {
                    className: "text-sm text-muted-foreground mt-1",
                    children: farm.farmerName
                  })]
                }), _jsxs("div", {
                  className: "flex flex-col gap-1",
                  children: [_jsx(Badge, {
                    className: getStatusBadge(farm.licenseStatus),
                    children: farm.licenseStatus
                  }), _jsx(Badge, {
                    variant: "outline",
                    className: "text-xs",
                    children: farm.location
                  })]
                })]
              })
            }), _jsxs(CardContent, {
              className: "space-y-3",
              children: [_jsxs("div", {
                className: "grid grid-cols-2 gap-4 text-sm",
                children: [_jsxs("div", {
                  children: [_jsx("span", {
                    className: "font-medium text-muted-foreground",
                    children: "Production:"
                  }), _jsxs("p", {
                    className: "mt-1",
                    children: [farm.totalProduction, " tons"]
                  })]
                }), _jsxs("div", {
                  children: [_jsx("span", {
                    className: "font-medium text-muted-foreground",
                    children: "Farm Size:"
                  }), _jsxs("p", {
                    className: "mt-1",
                    children: [farm.farmSize, " cages"]
                  })]
                })]
              }), _jsxs("div", {
                className: "text-sm",
                children: [_jsx("span", {
                  className: "font-medium text-muted-foreground",
                  children: "Species:"
                }), _jsx("div", {
                  className: "flex flex-wrap gap-1 mt-1",
                  children: farm.species.map(species => _jsx(Badge, {
                    variant: "outline",
                    className: "text-xs",
                    children: species
                  }, species))
                })]
              }), farm.licenseExpiry && _jsxs("div", {
                className: "text-sm",
                children: [_jsx("span", {
                  className: "font-medium text-muted-foreground",
                  children: farm.licenseStatus === 'expired' ? 'License Expired:' : 'License Expires:'
                }), _jsx("p", {
                  className: "mt-1 ".concat(farm.licenseStatus === 'expired' ? 'text-destructive' : ''),
                  children: new Date(farm.licenseExpiry).toLocaleDateString()
                })]
              }), farm.lastInspection && _jsxs("div", {
                className: "text-sm",
                children: [_jsx("span", {
                  className: "font-medium text-muted-foreground",
                  children: "Last Inspection:"
                }), _jsx("p", {
                  className: "mt-1",
                  children: new Date(farm.lastInspection).toLocaleDateString()
                })]
              })]
            })]
          }, farm.id))
        }), filteredFarms.length === 0 && _jsxs("div", {
          className: "text-center py-12",
          children: [_jsx(Filter, {
            className: "w-12 h-12 text-muted-foreground mx-auto mb-4"
          }), _jsx("h3", {
            className: "text-lg font-semibold text-muted-foreground",
            children: "No farms match your filters"
          }), _jsx("p", {
            className: "text-sm text-muted-foreground mt-1",
            children: "Try adjusting your filter criteria to see more results"
          })]
        })]
      })]
    })]
  });
}