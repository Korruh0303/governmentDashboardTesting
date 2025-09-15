"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = FarmOnboarding;
var _react = require("react");
var _lucideReact = require("lucide-react");
var _card = require("@/components/ui/card");
var _input = require("@/components/ui/input");
var _label = require("@/components/ui/label");
var _button = require("@/components/ui/button");
var _select = require("@/components/ui/select");
var _checkbox = require("@/components/ui/checkbox");
var _textarea = require("@/components/ui/textarea");
var _badge = require("@/components/ui/badge");
var _useToast = require("@/hooks/use-toast");
var _mockData = require("@/data/mockData");
var _jsxRuntime = require("react/jsx-runtime");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function FarmOnboarding() {
  var {
    toast
  } = (0, _useToast.useToast)();
  var [formData, setFormData] = (0, _react.useState)({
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
  var [isSubmitting, setIsSubmitting] = (0, _react.useState)(false);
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
  return (0, _jsxRuntime.jsxs)("div", {
    className: "p-6 space-y-6",
    children: [(0, _jsxRuntime.jsx)("div", {
      className: "flex items-center justify-between",
      children: (0, _jsxRuntime.jsxs)("div", {
        children: [(0, _jsxRuntime.jsx)("h1", {
          className: "text-3xl font-bold text-foreground",
          children: "Farm Onboarding"
        }), (0, _jsxRuntime.jsx)("p", {
          className: "text-muted-foreground mt-1",
          children: "Register new aquaculture farms in the Kigoma Region system"
        })]
      })
    }), (0, _jsxRuntime.jsxs)("form", {
      onSubmit: handleSubmit,
      className: "max-w-4xl mx-auto space-y-6",
      children: [(0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.UserPlus, {
              className: "w-5 h-5"
            }), "Farmer Information"]
          })
        }), (0, _jsxRuntime.jsxs)(_card.CardContent, {
          className: "space-y-4",
          children: [(0, _jsxRuntime.jsxs)("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
            children: [(0, _jsxRuntime.jsxs)("div", {
              className: "space-y-2",
              children: [(0, _jsxRuntime.jsx)(_label.Label, {
                htmlFor: "farmerName",
                children: "Farmer Name *"
              }), (0, _jsxRuntime.jsx)(_input.Input, {
                id: "farmerName",
                placeholder: "Enter farmer's full name",
                value: formData.farmerName,
                onChange: e => handleInputChange("farmerName", e.target.value),
                required: true
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              className: "space-y-2",
              children: [(0, _jsxRuntime.jsx)(_label.Label, {
                htmlFor: "phoneNumber",
                children: "Phone Number *"
              }), (0, _jsxRuntime.jsx)(_input.Input, {
                id: "phoneNumber",
                placeholder: "+255 xxx xxx xxx",
                value: formData.phoneNumber,
                onChange: e => handleInputChange("phoneNumber", e.target.value),
                required: true
              })]
            })]
          }), (0, _jsxRuntime.jsxs)("div", {
            className: "space-y-2",
            children: [(0, _jsxRuntime.jsx)(_label.Label, {
              htmlFor: "email",
              children: "Email Address (Optional)"
            }), (0, _jsxRuntime.jsx)(_input.Input, {
              id: "email",
              type: "email",
              placeholder: "farmer@example.com",
              value: formData.email,
              onChange: e => handleInputChange("email", e.target.value)
            })]
          })]
        })]
      }), (0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Building2, {
              className: "w-5 h-5"
            }), "Farm Information"]
          })
        }), (0, _jsxRuntime.jsxs)(_card.CardContent, {
          className: "space-y-4",
          children: [(0, _jsxRuntime.jsxs)("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
            children: [(0, _jsxRuntime.jsxs)("div", {
              className: "space-y-2",
              children: [(0, _jsxRuntime.jsx)(_label.Label, {
                htmlFor: "farmName",
                children: "Farm Name *"
              }), (0, _jsxRuntime.jsx)(_input.Input, {
                id: "farmName",
                placeholder: "Enter farm name",
                value: formData.farmName,
                onChange: e => handleInputChange("farmName", e.target.value),
                required: true
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              className: "space-y-2",
              children: [(0, _jsxRuntime.jsx)(_label.Label, {
                htmlFor: "location",
                children: "Location *"
              }), (0, _jsxRuntime.jsxs)(_select.Select, {
                value: formData.location,
                onValueChange: value => handleInputChange("location", value),
                children: [(0, _jsxRuntime.jsx)(_select.SelectTrigger, {
                  children: (0, _jsxRuntime.jsx)(_select.SelectValue, {
                    placeholder: "Select location"
                  })
                }), (0, _jsxRuntime.jsx)(_select.SelectContent, {
                  children: _mockData.locations.map(location => (0, _jsxRuntime.jsx)(_select.SelectItem, {
                    value: location,
                    children: location
                  }, location))
                })]
              })]
            })]
          }), (0, _jsxRuntime.jsxs)("div", {
            className: "space-y-2",
            children: [(0, _jsxRuntime.jsx)(_label.Label, {
              htmlFor: "farmSize",
              children: "Farm Size (Number of Cages) *"
            }), (0, _jsxRuntime.jsx)(_input.Input, {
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
      }), (0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Fish, {
              className: "w-5 h-5"
            }), "Species Information"]
          })
        }), (0, _jsxRuntime.jsx)(_card.CardContent, {
          className: "space-y-4",
          children: (0, _jsxRuntime.jsxs)("div", {
            children: [(0, _jsxRuntime.jsx)(_label.Label, {
              className: "text-base font-medium mb-3 block",
              children: "Select Species to be Farmed *"
            }), (0, _jsxRuntime.jsx)("div", {
              className: "grid grid-cols-2 md:grid-cols-3 gap-3",
              children: _mockData.species.map(speciesName => (0, _jsxRuntime.jsxs)("div", {
                className: "flex items-center space-x-2",
                children: [(0, _jsxRuntime.jsx)(_checkbox.Checkbox, {
                  id: speciesName,
                  checked: formData.selectedSpecies.includes(speciesName),
                  onCheckedChange: checked => handleSpeciesChange(speciesName, checked)
                }), (0, _jsxRuntime.jsx)(_label.Label, {
                  htmlFor: speciesName,
                  className: "text-sm font-normal cursor-pointer",
                  children: speciesName
                })]
              }, speciesName))
            }), formData.selectedSpecies.length > 0 && (0, _jsxRuntime.jsx)("div", {
              className: "mt-3 flex flex-wrap gap-2",
              children: formData.selectedSpecies.map(selectedSpecies => (0, _jsxRuntime.jsx)(_badge.Badge, {
                variant: "secondary",
                children: selectedSpecies
              }, selectedSpecies))
            })]
          })
        })]
      }), (0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsxs)(_card.CardTitle, {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.MapPin, {
              className: "w-5 h-5"
            }), "License Information"]
          })
        }), (0, _jsxRuntime.jsxs)(_card.CardContent, {
          className: "space-y-4",
          children: [(0, _jsxRuntime.jsxs)("div", {
            className: "flex items-center space-x-2",
            children: [(0, _jsxRuntime.jsx)(_checkbox.Checkbox, {
              id: "hasLicense",
              checked: formData.hasLicense,
              onCheckedChange: checked => handleInputChange("hasLicense", checked)
            }), (0, _jsxRuntime.jsx)(_label.Label, {
              htmlFor: "hasLicense",
              children: "Farmer already has aquaculture license"
            })]
          }), formData.hasLicense && (0, _jsxRuntime.jsxs)("div", {
            className: "space-y-2",
            children: [(0, _jsxRuntime.jsx)(_label.Label, {
              htmlFor: "licenseNumber",
              children: "License Number"
            }), (0, _jsxRuntime.jsx)(_input.Input, {
              id: "licenseNumber",
              placeholder: "Enter license number",
              value: formData.licenseNumber,
              onChange: e => handleInputChange("licenseNumber", e.target.value)
            })]
          })]
        })]
      }), (0, _jsxRuntime.jsxs)(_card.Card, {
        children: [(0, _jsxRuntime.jsx)(_card.CardHeader, {
          children: (0, _jsxRuntime.jsx)(_card.CardTitle, {
            children: "Additional Information"
          })
        }), (0, _jsxRuntime.jsx)(_card.CardContent, {
          children: (0, _jsxRuntime.jsxs)("div", {
            className: "space-y-2",
            children: [(0, _jsxRuntime.jsx)(_label.Label, {
              htmlFor: "notes",
              children: "Notes (Optional)"
            }), (0, _jsxRuntime.jsx)(_textarea.Textarea, {
              id: "notes",
              placeholder: "Any additional information about the farm or farmer...",
              value: formData.notes,
              onChange: e => handleInputChange("notes", e.target.value),
              rows: 4
            })]
          })
        })]
      }), (0, _jsxRuntime.jsxs)("div", {
        className: "flex justify-end gap-4",
        children: [(0, _jsxRuntime.jsx)(_button.Button, {
          type: "button",
          variant: "outline",
          onClick: () => window.history.back(),
          children: "Cancel"
        }), (0, _jsxRuntime.jsx)(_button.Button, {
          type: "submit",
          disabled: !isFormValid || isSubmitting,
          className: "min-w-32",
          children: isSubmitting ? (0, _jsxRuntime.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)("div", {
              className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
            }), "Registering..."]
          }) : (0, _jsxRuntime.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Save, {
              className: "w-4 h-4"
            }), "Register Farm"]
          })
        })]
      })]
    })]
  });
}