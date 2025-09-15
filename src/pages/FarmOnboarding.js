function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
import { useState } from "react";
import { UserPlus, Save, MapPin, Fish, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { locations, species } from "@/data/mockData";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function FarmOnboarding() {
  var {
    toast
  } = useToast();
  var [formData, setFormData] = useState({
    farmerName: "",
    phoneNumber: "",
    email: "",
    farmName: "",
    location: "",
    farmSize: "",
    selectedSpecies: [],
    hasLicense: false,
    licenseNumber: "",
    notes: ""
  });
  var [isSubmitting, setIsSubmitting] = useState(false);
  var handleInputChange = (field, value) => {
    setFormData(prev => _objectSpread(_objectSpread({}, prev), {}, {
      [field]: value
    }));
  };
  var handleSpeciesChange = (speciesName, checked) => {
    setFormData(prev => _objectSpread(_objectSpread({}, prev), {}, {
      selectedSpecies: checked ? [...prev.selectedSpecies, speciesName] : prev.selectedSpecies.filter(s => s !== speciesName)
    }));
  };
  var handleSubmit = function () {
    var _ref = _asyncToGenerator(function* (e) {
      e.preventDefault();
      setIsSubmitting(true);
      yield new Promise(resolve => setTimeout(resolve, 2000));
      toast({
        title: "Farm Registration Successful",
        description: "".concat(formData.farmName, " has been successfully registered in the system.")
      });
      setFormData({
        farmerName: "",
        phoneNumber: "",
        email: "",
        farmName: "",
        location: "",
        farmSize: "",
        selectedSpecies: [],
        hasLicense: false,
        licenseNumber: "",
        notes: ""
      });
      setIsSubmitting(false);
    });
    return function handleSubmit(_x) {
      return _ref.apply(this, arguments);
    };
  }();
  var isFormValid = formData.farmerName && formData.phoneNumber && formData.farmName && formData.location && formData.farmSize && formData.selectedSpecies.length > 0;
  return _jsxs("div", {
    className: "p-6 space-y-6",
    children: [_jsx("div", {
      className: "flex items-center justify-between",
      children: _jsxs("div", {
        children: [_jsx("h1", {
          className: "text-3xl font-bold text-foreground",
          children: "Farm Onboarding"
        }), _jsx("p", {
          className: "text-muted-foreground mt-1",
          children: "Register new aquaculture farms in the Kigoma Region system"
        })]
      })
    }), _jsxs("form", {
      onSubmit: handleSubmit,
      className: "max-w-4xl mx-auto space-y-6",
      children: [_jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(UserPlus, {
              className: "w-5 h-5"
            }), "Farmer Information"]
          })
        }), _jsxs(CardContent, {
          className: "space-y-4",
          children: [_jsxs("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
            children: [_jsxs("div", {
              className: "space-y-2",
              children: [_jsx(Label, {
                htmlFor: "farmerName",
                children: "Farmer Name *"
              }), _jsx(Input, {
                id: "farmerName",
                placeholder: "Enter farmer's full name",
                value: formData.farmerName,
                onChange: e => handleInputChange("farmerName", e.target.value),
                required: true
              })]
            }), _jsxs("div", {
              className: "space-y-2",
              children: [_jsx(Label, {
                htmlFor: "phoneNumber",
                children: "Phone Number *"
              }), _jsx(Input, {
                id: "phoneNumber",
                placeholder: "+255 xxx xxx xxx",
                value: formData.phoneNumber,
                onChange: e => handleInputChange("phoneNumber", e.target.value),
                required: true
              })]
            })]
          }), _jsxs("div", {
            className: "space-y-2",
            children: [_jsx(Label, {
              htmlFor: "email",
              children: "Email Address (Optional)"
            }), _jsx(Input, {
              id: "email",
              type: "email",
              placeholder: "farmer@example.com",
              value: formData.email,
              onChange: e => handleInputChange("email", e.target.value)
            })]
          })]
        })]
      }), _jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(Building2, {
              className: "w-5 h-5"
            }), "Farm Information"]
          })
        }), _jsxs(CardContent, {
          className: "space-y-4",
          children: [_jsxs("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
            children: [_jsxs("div", {
              className: "space-y-2",
              children: [_jsx(Label, {
                htmlFor: "farmName",
                children: "Farm Name *"
              }), _jsx(Input, {
                id: "farmName",
                placeholder: "Enter farm name",
                value: formData.farmName,
                onChange: e => handleInputChange("farmName", e.target.value),
                required: true
              })]
            }), _jsxs("div", {
              className: "space-y-2",
              children: [_jsx(Label, {
                htmlFor: "location",
                children: "Location *"
              }), _jsxs(Select, {
                value: formData.location,
                onValueChange: value => handleInputChange("location", value),
                children: [_jsx(SelectTrigger, {
                  children: _jsx(SelectValue, {
                    placeholder: "Select location"
                  })
                }), _jsx(SelectContent, {
                  children: locations.map(location => _jsx(SelectItem, {
                    value: location,
                    children: location
                  }, location))
                })]
              })]
            })]
          }), _jsxs("div", {
            className: "space-y-2",
            children: [_jsx(Label, {
              htmlFor: "farmSize",
              children: "Farm Size (Number of Cages) *"
            }), _jsx(Input, {
              id: "farmSize",
              type: "number",
              placeholder: "Enter number of cages",
              min: "1",
              value: formData.farmSize,
              onChange: e => handleInputChange("farmSize", e.target.value),
              required: true
            })]
          })]
        })]
      }), _jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(Fish, {
              className: "w-5 h-5"
            }), "Species Information"]
          })
        }), _jsx(CardContent, {
          className: "space-y-4",
          children: _jsxs("div", {
            children: [_jsx(Label, {
              className: "text-base font-medium mb-3 block",
              children: "Select Species to be Farmed *"
            }), _jsx("div", {
              className: "grid grid-cols-2 md:grid-cols-3 gap-3",
              children: species.map(speciesName => _jsxs("div", {
                className: "flex items-center space-x-2",
                children: [_jsx(Checkbox, {
                  id: speciesName,
                  checked: formData.selectedSpecies.includes(speciesName),
                  onCheckedChange: checked => handleSpeciesChange(speciesName, checked)
                }), _jsx(Label, {
                  htmlFor: speciesName,
                  className: "text-sm font-normal cursor-pointer",
                  children: speciesName
                })]
              }, speciesName))
            }), formData.selectedSpecies.length > 0 && _jsx("div", {
              className: "mt-3 flex flex-wrap gap-2",
              children: formData.selectedSpecies.map(selectedSpecies => _jsx(Badge, {
                variant: "secondary",
                children: selectedSpecies
              }, selectedSpecies))
            })]
          })
        })]
      }), _jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsxs(CardTitle, {
            className: "flex items-center gap-2",
            children: [_jsx(MapPin, {
              className: "w-5 h-5"
            }), "License Information"]
          })
        }), _jsxs(CardContent, {
          className: "space-y-4",
          children: [_jsxs("div", {
            className: "flex items-center space-x-2",
            children: [_jsx(Checkbox, {
              id: "hasLicense",
              checked: formData.hasLicense,
              onCheckedChange: checked => handleInputChange("hasLicense", checked)
            }), _jsx(Label, {
              htmlFor: "hasLicense",
              children: "Farmer already has aquaculture license"
            })]
          }), formData.hasLicense && _jsxs("div", {
            className: "space-y-2",
            children: [_jsx(Label, {
              htmlFor: "licenseNumber",
              children: "License Number"
            }), _jsx(Input, {
              id: "licenseNumber",
              placeholder: "Enter license number",
              value: formData.licenseNumber,
              onChange: e => handleInputChange("licenseNumber", e.target.value)
            })]
          })]
        })]
      }), _jsxs(Card, {
        children: [_jsx(CardHeader, {
          children: _jsx(CardTitle, {
            children: "Additional Information"
          })
        }), _jsx(CardContent, {
          children: _jsxs("div", {
            className: "space-y-2",
            children: [_jsx(Label, {
              htmlFor: "notes",
              children: "Notes (Optional)"
            }), _jsx(Textarea, {
              id: "notes",
              placeholder: "Any additional information about the farm or farmer...",
              value: formData.notes,
              onChange: e => handleInputChange("notes", e.target.value),
              rows: 4
            })]
          })
        })]
      }), _jsxs("div", {
        className: "flex justify-end gap-4",
        children: [_jsx(Button, {
          type: "button",
          variant: "outline",
          onClick: () => window.history.back(),
          children: "Cancel"
        }), _jsx(Button, {
          type: "submit",
          disabled: !isFormValid || isSubmitting,
          className: "min-w-32",
          children: isSubmitting ? _jsxs("div", {
            className: "flex items-center gap-2",
            children: [_jsx("div", {
              className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
            }), "Registering..."]
          }) : _jsxs("div", {
            className: "flex items-center gap-2",
            children: [_jsx(Save, {
              className: "w-4 h-4"
            }), "Register Farm"]
          })
        })]
      })]
    })]
  });
}