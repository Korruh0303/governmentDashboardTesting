import { useMemo } from "react";
import { BarChart3, TrendingUp, Fish, Users, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricCard } from "@/components/ui/metric-card";
import { mockFarms, productionData, PRICE_PER_TON_TZS } from "@/data/mockData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function NationalAnalytics() {
  var analytics = useMemo(() => {
    var totalProduction = mockFarms.reduce((sum, farm) => sum + farm.totalProduction, 0);
    var totalFarms = mockFarms.length;
    var activeFarms = mockFarms.filter(f => f.status === 'active').length;
    var totalCages = mockFarms.reduce((sum, farm) => sum + farm.farmSize, 0);
    var avgProductionPerFarm = totalProduction / totalFarms;
    var avgCagesPerFarm = totalCages / totalFarms;
    var currentMonth = productionData[productionData.length - 1];
    var previousMonth = productionData[productionData.length - 2];
    var monthlyGrowth = (currentMonth.production - previousMonth.production) / previousMonth.production * 100;
    var topProducers = mockFarms.sort((a, b) => b.totalProduction - a.totalProduction).slice(0, 5);
    var locationProduction = mockFarms.reduce((acc, farm) => {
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
    var speciesCount = mockFarms.reduce((acc, farm) => {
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
      estimatedRevenueTZS: totalProduction * PRICE_PER_TON_TZS,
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
  return _jsxs("div", {
    className: "p-6 space-y-6",
    children: [_jsx("div", {
      className: "flex items-center justify-between",
      children: _jsxs("div", {
        children: [_jsx("h1", {
          className: "text-3xl font-bold text-foreground",
          children: "National Analytics"
        }), _jsx("p", {
          className: "text-muted-foreground mt-1",
          children: "Comprehensive production statistics and trends for Kigoma Region"
        })]
      })
    }), _jsxs("div", {
      className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
      children: [_jsx(MetricCard, {
        title: "Total Production",
        value: "".concat(analytics.totalProduction.toFixed(1), " tons"),
        change: "+".concat(analytics.monthlyGrowth.toFixed(1), "% this month"),
        changeType: "positive",
        icon: _jsx(Fish, {
          className: "w-6 h-6 text-primary"
        }),
        variant: "primary"
      }), _jsx(MetricCard, {
        title: "Estimated Revenue",
        value: "TZS ".concat(analytics.estimatedRevenueTZS.toFixed(1), "M"),
        change: "@ ".concat(PRICE_PER_TON_TZS, "M per ton"),
        changeType: "neutral",
        icon: _jsx(TrendingUp, {
          className: "w-6 h-6 text-success"
        }),
        variant: "secondary"
      }), _jsx(MetricCard, {
        title: "Active Farms",
        value: analytics.activeFarms,
        change: "".concat(analytics.totalFarms, " total farms"),
        changeType: "neutral",
        icon: _jsx(Users, {
          className: "w-6 h-6 text-secondary"
        }),
        variant: "secondary"
      }), _jsx(MetricCard, {
        title: "Average Production",
        value: "".concat(analytics.avgProductionPerFarm.toFixed(1), "t"),
        change: "per farm",
        changeType: "neutral",
        icon: _jsx(TrendingUp, {
          className: "w-6 h-6 text-accent"
        })
      }), _jsx(MetricCard, {
        title: "Total Cage Capacity",
        value: analytics.totalCages,
        change: "".concat(analytics.avgCagesPerFarm.toFixed(0), " avg per farm"),
        changeType: "neutral",
        icon: _jsx(BarChart3, {
          className: "w-6 h-6 text-success"
        })
      })]
    }), _jsxs("div", {
      className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
      children: [_jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(TrendingUp, {
              className: "w-5 h-5"
            }), "Monthly Production Trends"]
          })
        }), _jsx(CardContent, {
          children: _jsx("div", {
            className: "h-80",
            children: _jsx(ResponsiveContainer, {
              width: "100%",
              height: "100%",
              children: _jsxs(LineChart, {
                data: productionData,
                children: [_jsx(CartesianGrid, {
                  strokeDasharray: "3 3",
                  className: "opacity-30"
                }), _jsx(XAxis, {
                  dataKey: "month",
                  className: "text-muted-foreground text-xs"
                }), _jsx(YAxis, {
                  className: "text-muted-foreground text-xs",
                  label: {
                    value: 'Tons',
                    angle: -90,
                    position: 'insideLeft'
                  }
                }), _jsx(Tooltip, {
                  contentStyle: {
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }
                }), _jsx(Line, {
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
      }), _jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(BarChart3, {
              className: "w-5 h-5"
            }), "Production by Location"]
          })
        }), _jsx(CardContent, {
          children: _jsx("div", {
            className: "h-80",
            children: _jsx(ResponsiveContainer, {
              width: "100%",
              height: "100%",
              children: _jsxs(BarChart, {
                data: analytics.locationData,
                children: [_jsx(CartesianGrid, {
                  strokeDasharray: "3 3",
                  className: "opacity-30"
                }), _jsx(XAxis, {
                  dataKey: "location",
                  className: "text-muted-foreground text-xs",
                  angle: -45,
                  textAnchor: "end",
                  height: 80
                }), _jsx(YAxis, {
                  className: "text-muted-foreground text-xs",
                  label: {
                    value: 'Tons',
                    angle: -90,
                    position: 'insideLeft'
                  }
                }), _jsx(Tooltip, {
                  contentStyle: {
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }
                }), _jsx(Bar, {
                  dataKey: "production",
                  fill: "hsl(var(--secondary))",
                  radius: [4, 4, 0, 0]
                })]
              })
            })
          })
        })]
      })]
    }), _jsxs("div", {
      className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
      children: [_jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(Fish, {
              className: "w-5 h-5"
            }), "Top Producing Farms"]
          })
        }), _jsx(CardContent, {
          children: _jsx("div", {
            className: "space-y-4",
            children: analytics.topProducers.map((farm, index) => _jsxs("div", {
              className: "flex items-center justify-between p-4 rounded-lg border",
              children: [_jsxs("div", {
                className: "flex items-center gap-3",
                children: [_jsx("div", {
                  className: "w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold",
                  children: index + 1
                }), _jsxs("div", {
                  children: [_jsx("h4", {
                    className: "font-medium",
                    children: farm.farmName
                  }), _jsx("p", {
                    className: "text-sm text-muted-foreground",
                    children: farm.location
                  })]
                })]
              }), _jsxs("div", {
                className: "text-right",
                children: [_jsxs("p", {
                  className: "font-semibold",
                  children: [farm.totalProduction, " tons"]
                }), _jsxs("p", {
                  className: "text-sm text-muted-foreground",
                  children: [farm.farmSize, " cages"]
                })]
              })]
            }, farm.id))
          })
        })]
      }), _jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(Calendar, {
              className: "w-5 h-5"
            }), "Species Distribution"]
          })
        }), _jsx(CardContent, {
          children: _jsx("div", {
            className: "space-y-4",
            children: analytics.speciesData.map(species => _jsxs("div", {
              className: "space-y-2",
              children: [_jsxs("div", {
                className: "flex justify-between text-sm",
                children: [_jsx("span", {
                  className: "font-medium",
                  children: species.species
                }), _jsxs("span", {
                  className: "text-muted-foreground",
                  children: [species.count, " farms"]
                })]
              }), _jsx("div", {
                className: "w-full bg-muted rounded-full h-2",
                children: _jsx("div", {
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