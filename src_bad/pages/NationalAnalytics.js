"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = NationalAnalytics;
var _react = require("react");
var _lucideReact = require("lucide-react");
var _card = require("@/components/ui/card");
var _metricCard = require("@/components/ui/metric-card");
var _mockData = require("@/data/mockData");
var _recharts = require("recharts");
var _jsxRuntime = require("react/jsx-runtime");
function NationalAnalytics() {
  var analytics = (0, _react.useMemo)(() => {
    var totalProduction = _mockData.mockFarms.reduce((sum, farm) => sum + farm.totalProduction, 0);
    var totalFarms = _mockData.mockFarms.length;
    var activeFarms = _mockData.mockFarms.filter(f => f.status === 'active').length;
    var totalCages = _mockData.mockFarms.reduce((sum, farm) => sum + farm.farmSize, 0);
    var avgProductionPerFarm = totalProduction / totalFarms;
    var avgCagesPerFarm = totalCages / totalFarms;
    var currentMonth = _mockData.productionData[_mockData.productionData.length - 1];
    var previousMonth = _mockData.productionData[_mockData.productionData.length - 2];
    var monthlyGrowth = (currentMonth.production - previousMonth.production) / previousMonth.production * 100;
    var topProducers = _mockData.mockFarms.sort((a, b) => b.totalProduction - a.totalProduction).slice(0, 5);
    var locationProduction = _mockData.mockFarms.reduce((acc, farm) => {
      acc[farm.location] = (acc[farm.location] || 0) + farm.totalProduction;
      return acc;
    }, {});
    var locationData = Object.entries(locationProduction).map(_ref => {
      var [location, production] = _ref;
      return {
        location,
        production: Number(production.toFixed(1))
      };
    });
    var speciesCount = _mockData.mockFarms.reduce((acc, farm) => {
      farm.species.forEach(species => {
        acc[species] = (acc[species] || 0) + 1;
      });
      return acc;
    }, {});
    var speciesData = Object.entries(speciesCount).map(_ref2 => {
      var [species, count] = _ref2;
      return {
        species,
        count
      };
    });
    return {
      totalProduction,
      estimatedRevenueTZS: totalProduction * _mockData.PRICE_PER_TON_TZS,
      totalFarms,
      activeFarms,
      totalCages,
      avgProductionPerFarm,
      avgCagesPerFarm,
      monthlyGrowth,
      topProducers,
      locationData,
      speciesData
    };
  }, []);
  return (0, _jsxRuntime.jsxs)("div", {
    className: "p-6 space-y-6",
    children: [(0, _jsxRuntime.jsx)("div", {
      className: "flex items-center justify-between",
      children: (0, _jsxRuntime.jsxs)("div", {
        children: [(0, _jsxRuntime.jsx)("h1", {
          className: "text-3xl font-bold text-foreground",
          children: "National Analytics"
        }), (0, _jsxRuntime.jsx)("p", {
          className: "text-muted-foreground mt-1",
          children: "Comprehensive production statistics and trends for Kigoma Region"
        })]
      })
    }), (0, _jsxRuntime.jsxs)("div", {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
      children: [(0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Total Production",
        value: "".concat(analytics.totalProduction.toFixed(1), " tons"),
        change: "+".concat(analytics.monthlyGrowth.toFixed(1), "% this month"),
        changeType: "positive",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Fish, {
          className: "w-6 h-6 text-primary"
        }),
        variant: "primary"
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Estimated Revenue",
        value: "TZS ".concat(analytics.estimatedRevenueTZS.toFixed(1), "M"),
        change: "@ ".concat(_mockData.PRICE_PER_TON_TZS, "M per ton"),
        changeType: "neutral",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.TrendingUp, {
          className: "w-6 h-6 text-success"
        }),
        variant: "secondary"
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Active Farms",
        value: analytics.activeFarms,
        change: "".concat(analytics.totalFarms, " total farms"),
        changeType: "neutral",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.Users, {
          className: "w-6 h-6 text-secondary"
        }),
        variant: "secondary"
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Average Production",
        value: "".concat(analytics.avgProductionPerFarm.toFixed(1), "t"),
        change: "per farm",
        changeType: "neutral",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.TrendingUp, {
          className: "w-6 h-6 text-accent"
        })
      }), (0, _jsxRuntime.jsx)(_metricCard.MetricCard, {
        title: "Total Cage Capacity",
        value: analytics.totalCages,
        change: "".concat(analytics.avgCagesPerFarm.toFixed(0), " avg per farm"),
        changeType: "neutral",
        icon: (0, _jsxRuntime.jsx)(_lucideReact.BarChart3, {
          className: "w-6 h-6 text-success"
        })
      })]
    }), (0, _jsxRuntime.jsxs)("div", {
      className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
      children: [(0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.TrendingUp, {
              className: "w-5 h-5"
            }), "Monthly Production Trends"]
          })
        }), (0, _jsxRuntime.jsx)(_card.CardContent, {
          children: (0, _jsxRuntime.jsx)("div", {
            className: "h-80",
            children: (0, _jsxRuntime.jsx)(_recharts.ResponsiveContainer, {
              width: "100%",
              height: "100%",
              children: (0, _jsxRuntime.jsxs)(_recharts.LineChart, {
                data: _mockData.productionData,
                children: [(0, _jsxRuntime.jsx)(_recharts.CartesianGrid, {
                  strokeDasharray: "3 3",
                  className: "opacity-30"
                }), (0, _jsxRuntime.jsx)(_recharts.XAxis, {
                  dataKey: "month",
                  className: "text-muted-foreground text-xs"
                }), (0, _jsxRuntime.jsx)(_recharts.YAxis, {
                  className: "text-muted-foreground text-xs",
                  label: {
                    value: 'Tons',
                    angle: -90,
                    position: 'insideLeft'
                  }
                }), (0, _jsxRuntime.jsx)(_recharts.Tooltip, {
                  contentStyle: {
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }
                }), (0, _jsxRuntime.jsx)(_recharts.Line, {
                  type: "monotone",
                  dataKey: "production",
                  stroke: "hsl(var(--primary))",
                  strokeWidth: 3,
                  dot: {
                    fill: 'hsl(var(--primary))',
                    strokeWidth: 2,
                    r: 4
                  }
                })]
              })
            })
          })
        })]
      }), (0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.BarChart3, {
              className: "w-5 h-5"
            }), "Production by Location"]
          })
        }), (0, _jsxRuntime.jsx)(_card.CardContent, {
          children: (0, _jsxRuntime.jsx)("div", {
            className: "h-80",
            children: (0, _jsxRuntime.jsx)(_recharts.ResponsiveContainer, {
              width: "100%",
              height: "100%",
              children: (0, _jsxRuntime.jsxs)(_recharts.BarChart, {
                data: analytics.locationData,
                children: [(0, _jsxRuntime.jsx)(_recharts.CartesianGrid, {
                  strokeDasharray: "3 3",
                  className: "opacity-30"
                }), (0, _jsxRuntime.jsx)(_recharts.XAxis, {
                  dataKey: "location",
                  className: "text-muted-foreground text-xs",
                  angle: -45,
                  textAnchor: "end",
                  height: 80
                }), (0, _jsxRuntime.jsx)(_recharts.YAxis, {
                  className: "text-muted-foreground text-xs",
                  label: {
                    value: 'Tons',
                    angle: -90,
                    position: 'insideLeft'
                  }
                }), (0, _jsxRuntime.jsx)(_recharts.Tooltip, {
                  contentStyle: {
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }
                }), (0, _jsxRuntime.jsx)(_recharts.Bar, {
                  dataKey: "production",
                  fill: "hsl(var(--secondary))",
                  radius: [4, 4, 0, 0]
                })]
              })
            })
          })
        })]
      })]
    }), (0, _jsxRuntime.jsxs)("div", {
      className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
      children: [(0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Fish, {
              className: "w-5 h-5"
            }), "Top Producing Farms"]
          })
        }), (0, _jsxRuntime.jsx)(_card.CardContent, {
          children: (0, _jsxRuntime.jsx)("div", {
            className: "space-y-4",
            children: analytics.topProducers.map((farm, index) => (0, _jsxRuntime.jsxs)("div", {
              className: "flex items-center justify-between p-4 rounded-lg border",
              children: [(0, _jsxRuntime.jsxs)("div", {
                className: "flex items-center gap-3",
                children: [(0, _jsxRuntime.jsx)("div", {
                  className: "w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold",
                  children: index + 1
                }), (0, _jsxRuntime.jsxs)("div", {
                  children: [(0, _jsxRuntime.jsx)("h4", {
                    className: "font-medium",
                    children: farm.farmName
                  }), (0, _jsxRuntime.jsx)("p", {
                    className: "text-sm text-muted-foreground",
                    children: farm.location
                  })]
                })]
              }), (0, _jsxRuntime.jsxs)("div", {
                className: "text-right",
                children: [(0, _jsxRuntime.jsxs)("p", {
                  className: "font-semibold",
                  children: [farm.totalProduction, " tons"]
                }), (0, _jsxRuntime.jsxs)("p", {
                  className: "text-sm text-muted-foreground",
                  children: [farm.farmSize, " cages"]
                })]
              })]
            }, farm.id))
          })
        })]
      }), (0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Calendar, {
              className: "w-5 h-5"
            }), "Species Distribution"]
          })
        }), (0, _jsxRuntime.jsx)(_card.CardContent, {
          children: (0, _jsxRuntime.jsx)("div", {
            className: "space-y-4",
            children: analytics.speciesData.map(species => (0, _jsxRuntime.jsxs)("div", {
              className: "space-y-2",
              children: [(0, _jsxRuntime.jsxs)("div", {
                className: "flex justify-between text-sm",
                children: [(0, _jsxRuntime.jsx)("span", {
                  className: "font-medium",
                  children: species.species
                }), (0, _jsxRuntime.jsxs)("span", {
                  className: "text-muted-foreground",
                  children: [species.count, " farms"]
                })]
              }), (0, _jsxRuntime.jsx)("div", {
                className: "w-full bg-muted rounded-full h-2",
                children: (0, _jsxRuntime.jsx)("div", {
                  className: "bg-primary h-2 rounded-full transition-all duration-300",
                  style: {
                    width: "".concat(species.count / analytics.totalFarms * 100, "%")
                  }
                })
              })]
            }, species.species))
          })
        })]
      })]
    })]
  });
}