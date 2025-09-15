"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.species = exports.productionData = exports.mockFarms = exports.locations = exports.PRICE_PER_TON_TZS = void 0;
var mockFarms = exports.mockFarms = [{
  id: "F001",
  farmerName: "Mwalimu Hassan Mkuu",
  phoneNumber: "+255 784 123 456",
  email: "hassan.mkuu@gmail.com",
  farmName: "Tanganyika Blue Waters",
  farmSize: 25,
  species: ["Tilapia", "Catfish"],
  location: "Ujiji",
  licenseStatus: "active",
  licenseExpiry: "2025-06-15",
  status: "active",
  registrationDate: "2023-01-15",
  totalProduction: 12.5,
  lastInspection: "2024-08-20",
  coordinates: {
    lat: -4.9175,
    lng: 29.6785
  }
}, {
  id: "F002",
  farmerName: "Mama Grace Mwambene",
  phoneNumber: "+255 756 789 012",
  farmName: "Kigoma Fish Paradise",
  farmSize: 18,
  species: ["Tilapia", "Nile Perch"],
  location: "Kigoma Urban",
  licenseStatus: "active",
  licenseExpiry: "2025-03-20",
  status: "active",
  registrationDate: "2023-03-10",
  totalProduction: 8.7,
  lastInspection: "2024-09-05",
  coordinates: {
    lat: -4.8781,
    lng: 29.6265
  }
}, {
  id: "F003",
  farmerName: "Ibrahim Selemani Mwanga",
  phoneNumber: "+255 765 345 678",
  email: "ibrahim.mwanga@yahoo.com",
  farmName: "Lake View Aquaculture",
  farmSize: 30,
  species: ["Catfish", "Tilapia", "Sardine"],
  location: "Kasulu",
  licenseStatus: "expired",
  licenseExpiry: "2024-01-30",
  status: "inactive",
  registrationDate: "2022-05-20",
  totalProduction: 15.2,
  lastInspection: "2024-01-15",
  coordinates: {
    lat: -4.5727,
    lng: 30.1143
  }
}, {
  id: "F004",
  farmerName: "Fatma Ali Mkondo",
  phoneNumber: "+255 787 654 321",
  farmName: "Malagarasi River Fish Farm",
  farmSize: 12,
  species: ["Tilapia"],
  location: "Kaliua",
  licenseStatus: "active",
  licenseExpiry: "2025-11-10",
  status: "active",
  registrationDate: "2023-07-08",
  totalProduction: 6.3,
  lastInspection: "2024-07-25",
  coordinates: {
    lat: -5.0331,
    lng: 31.1833
  }
}, {
  id: "F005",
  farmerName: "John Mwakasege Petro",
  phoneNumber: "+255 712 987 654",
  email: "john.petro@hotmail.com",
  farmName: "Gombe Fish Enterprise",
  farmSize: 22,
  species: ["Nile Perch", "Tilapia"],
  location: "Gombe",
  licenseStatus: "pending",
  status: "active",
  registrationDate: "2024-01-12",
  totalProduction: 4.8,
  coordinates: {
    lat: -4.7273,
    lng: 29.8289
  }
}, {
  id: "F006",
  farmerName: "Amina Rajabu Msangi",
  phoneNumber: "+255 754 321 098",
  farmName: "Tanganyika Golden Fish",
  farmSize: 35,
  species: ["Tilapia", "Catfish", "Silver Cyprinid"],
  location: "Bujumbura",
  licenseStatus: "active",
  licenseExpiry: "2025-09-18",
  status: "active",
  registrationDate: "2022-11-22",
  totalProduction: 18.9,
  lastInspection: "2024-08-30",
  coordinates: {
    lat: -4.8864,
    lng: 29.6436
  }
}, {
  id: "F007",
  farmerName: "Charles Mwandumbya",
  phoneNumber: "+255 768 456 789",
  farmName: "Kigoma Bay Fisheries",
  farmSize: 20,
  species: ["Sardine", "Tilapia"],
  location: "Kigoma Rural",
  licenseStatus: "expired",
  licenseExpiry: "2024-05-12",
  status: "inactive",
  registrationDate: "2023-02-14",
  totalProduction: 9.1,
  lastInspection: "2024-04-20",
  coordinates: {
    lat: -4.9556,
    lng: 29.5678
  }
}, {
  id: "F008",
  farmerName: "Rehema Juma Msemwa",
  phoneNumber: "+255 745 123 890",
  email: "rehema.msemwa@gmail.com",
  farmName: "Ujiji Traditional Fish Farm",
  farmSize: 15,
  species: ["Tilapia", "Catfish"],
  location: "Ujiji",
  licenseStatus: "active",
  licenseExpiry: "2025-12-05",
  status: "active",
  registrationDate: "2023-09-18",
  totalProduction: 7.4,
  lastInspection: "2024-09-10",
  coordinates: {
    lat: -4.9089,
    lng: 29.6734
  }
}];
var productionData = exports.productionData = [{
  month: "Jan",
  production: 45.2,
  farms: 6
}, {
  month: "Feb",
  production: 52.1,
  farms: 6
}, {
  month: "Mar",
  production: 48.8,
  farms: 7
}, {
  month: "Apr",
  production: 61.3,
  farms: 7
}, {
  month: "May",
  production: 58.9,
  farms: 8
}, {
  month: "Jun",
  production: 67.4,
  farms: 8
}, {
  month: "Jul",
  production: 72.8,
  farms: 8
}, {
  month: "Aug",
  production: 69.5,
  farms: 8
}, {
  month: "Sep",
  production: 74.2,
  farms: 8
}];
var PRICE_PER_TON_TZS = exports.PRICE_PER_TON_TZS = 3.5;
var locations = exports.locations = ["Ujiji", "Kigoma Urban", "Kigoma Rural", "Kasulu", "Kaliua", "Gombe", "Bujumbura"];
var species = exports.species = ["Tilapia", "Catfish", "Nile Perch", "Sardine", "Silver Cyprinid"];