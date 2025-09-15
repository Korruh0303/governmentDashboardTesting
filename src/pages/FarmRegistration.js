import { useState, useMemo } from "react";
import { Search, Fish, Users, Building2, Activity, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/ui/metric-card";
import { mockFarms } from "@/data/mockData";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function FarmRegistration() {
  var [searchTerm, setSearchTerm] = useState("");
  var [selectedFarm, setSelectedFarm] = useState("");
  var metrics = useMemo(() => {
    var totalFarms = mockFarms.length;
    var activeFarms = mockFarms.filter(f => f.status === 'active').length;
    var inactiveFarms = totalFarms - activeFarms;
    var totalCages = mockFarms.reduce((sum, f) => sum + f.farmSize, 0);
    var registeredFarms = mockFarms.filter(f => f.licenseStatus === 'active').length;
    return {
      totalFarms,
      registeredFarms,
      totalCages,
      activeFarms,
      inactiveFarms
    };
  }, []);
  var filteredFarms = useMemo(() => {
    if (!searchTerm) return mockFarms;
    return mockFarms.filter(farm => farm.farmName.toLowerCase().includes(searchTerm.toLowerCase()) || farm.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) || farm.location.toLowerCase().includes(searchTerm.toLowerCase()));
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
  return _jsxs("div", {
    className: "p-6 space-y-6",
    children: [_jsx("div", {
      className: "flex items-center justify-between",
      children: _jsxs("div", {
        children: [_jsx("h1", {
          className: "text-3xl font-bold text-foreground",
          children: "Farm Registration"
        }), _jsx("p", {
          className: "text-muted-foreground mt-1",
          children: "Complete registry of all aquaculture farms in Kigoma Region"
        })]
      })
    }), _jsxs("div", {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6",
      children: [_jsx(MetricCard, {
        title: "Total Farms",
        value: metrics.totalFarms,
        icon: _jsx(Building2, {
          className: "w-6 h-6 text-primary"
        }),
        variant: "primary"
      }), _jsx(MetricCard, {
        title: "Registered Farms",
        value: metrics.registeredFarms,
        change: "+12% this month",
        changeType: "positive",
        icon: _jsx(Fish, {
          className: "w-6 h-6 text-secondary"
        }),
        variant: "secondary"
      }), _jsx(MetricCard, {
        title: "Total Cages",
        value: metrics.totalCages,
        change: "+8 new cages",
        changeType: "positive",
        icon: _jsx(Activity, {
          className: "w-6 h-6 text-accent"
        })
      }), _jsx(MetricCard, {
        title: "Active Farms",
        value: metrics.activeFarms,
        icon: _jsx(Users, {
          className: "w-6 h-6 text-success"
        })
      }), _jsx(MetricCard, {
        title: "Inactive Farms",
        value: metrics.inactiveFarms,
        icon: _jsx(AlertCircle, {
          className: "w-6 h-6 text-warning"
        })
      })]
    }), _jsxs(Card, {
      children: [_jsx(CardHeader, {
        children: _jsxs(CardTitle, {
          className: "flex items-center gap-2",
          children: [_jsx(Search, {
            className: "w-5 h-5"
          }), "Search Farms"]
        })
      }), _jsx(CardContent, {
        children: _jsxs("div", {
          className: "flex gap-4",
          children: [_jsx("div", {
            className: "flex-1",
            children: _jsx(Input, {
              placeholder: "Search by farm name, farmer name, or location...",
              value: searchTerm,
              onChange: e => setSearchTerm(e.target.value),
              className: "w-full"
            })
          }), _jsxs(Select, {
            value: selectedFarm,
            onValueChange: setSelectedFarm,
            children: [_jsx(SelectTrigger, {
              className: "w-64",
              children: _jsx(SelectValue, {
                placeholder: "Select specific farm"
              })
            }), _jsxs(SelectContent, {
              children: [_jsx(SelectItem, {
                value: "all",
                children: "All Farms"
              }), mockFarms.map(farm => _jsx(SelectItem, {
                value: farm.id,
                children: farm.farmName
              }, farm.id))]
            })]
          })]
        })
      })]
    }), _jsx("div", {
      className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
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
              className: "flex gap-2",
              children: [_jsx(Badge, {
                className: getStatusBadge(farm.status),
                children: farm.status
              }), _jsx(Badge, {
                className: getStatusBadge(farm.licenseStatus),
                children: farm.licenseStatus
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
                children: "Phone:"
              }), _jsx("p", {
                className: "mt-1",
                children: farm.phoneNumber
              })]
            }), _jsxs("div", {
              children: [_jsx("span", {
                className: "font-medium text-muted-foreground",
                children: "Location:"
              }), _jsx("p", {
                className: "mt-1",
                children: farm.location
              })]
            }), _jsxs("div", {
              children: [_jsx("span", {
                className: "font-medium text-muted-foreground",
                children: "Farm Size:"
              }), _jsxs("p", {
                className: "mt-1",
                children: [farm.farmSize, " cages"]
              })]
            }), _jsxs("div", {
              children: [_jsx("span", {
                className: "font-medium text-muted-foreground",
                children: "Production:"
              }), _jsxs("p", {
                className: "mt-1",
                children: [farm.totalProduction, " tons"]
              })]
            })]
          }), farm.email && _jsxs("div", {
            className: "text-sm",
            children: [_jsx("span", {
              className: "font-medium text-muted-foreground",
              children: "Email:"
            }), _jsx("p", {
              className: "mt-1 text-primary",
              children: farm.email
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
              children: "License Expires:"
            }), _jsx("p", {
              className: "mt-1",
              children: new Date(farm.licenseExpiry).toLocaleDateString()
            })]
          })]
        })]
      }, farm.id))
    }), filteredFarms.length === 0 && _jsx(Card, {
      children: _jsx(CardContent, {
        className: "flex items-center justify-center py-12",
        children: _jsxs("div", {
          className: "text-center",
          children: [_jsx(Fish, {
            className: "w-12 h-12 text-muted-foreground mx-auto mb-4"
          }), _jsx("h3", {
            className: "text-lg font-semibold text-muted-foreground",
            children: "No farms found"
          }), _jsx("p", {
            className: "text-sm text-muted-foreground mt-1",
            children: "Try adjusting your search criteria"
          })]
        })
      })
    })]
  });
}