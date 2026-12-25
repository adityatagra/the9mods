
import type { Vehicle } from "@/types/vehicle";

// Manufacturer and model catalogue

const catalogue: Record<string, string[]> = {

  "Maruti Suzuki": [
    "Alto", "Alto K10", "Swift", "Dzire",
    "Baleno", "Fronx", "Brezza", "Vitara Brezza",
    "Grand Vitara", "Jimny", "Ciaz", "Ertiga",
    "XL6", "Wagon R", "Ignis", "S-Cross",
    "Ritz", "SX4", "Celerio", "S-Presso",
    "Omni", "Eeco", "Zen", "Esteem",
  ],

  "Hyundai": [
    "Santro", "i10", "Grand i10",
    "Grand i10 Nios", "i20", "Elite i20",
    "i20 N Line", "Aura", "Xcent", "Verna",
    "Venue", "Venue N Line", "Creta",
    "Creta N Line", "Alcazar", "Tucson",
    "Elantra", "Exter", "Ioniq 5",
    "Kona Electric", "Accent", "Getz",
  ],

  "Tata": [
    "Tiago", "Tiago EV", "Tigor", "Tigor EV",
    "Altroz", "Punch", "Punch EV",
    "Nexon", "Nexon EV", "Curvv", "Curvv EV",
    "Harrier", "Safari", "Hexa", "Bolt",
    "Zest", "Nano", "Indica", "Indigo",
    "Sumo", "Aria", "Storme",
  ],

  "Mahindra": [
    "Thar", "Thar Roxx", "Scorpio",
    "Scorpio Classic", "Scorpio N",
    "XUV300", "XUV 3XO", "XUV400",
    "XUV500", "XUV700", "Bolero",
    "Bolero Neo", "BE 6", "XEV 9e",
    "Marazzo", "TUV300", "KUV100",
    "Alturas G4", "Xylo",
  ],

  "Honda": [
    "City", "City Hybrid", "Amaze",
    "Civic", "Accord", "Jazz",
    "WR-V", "Elevate", "BR-V",
    "CR-V", "Brio", "Mobilio",
  ],

  "Toyota": [
    "Glanza", "Urban Cruiser", "Hyryder",
    "Fortuner", "Fortuner Legender",
    "Innova", "Innova Crysta", "Innova Hycross",
    "Camry", "Corolla", "Corolla Altis",
    "Yaris", "Etios", "Etios Liva",
    "Hilux", "Land Cruiser", "Prado",
    "Vellfire", "Supra", "GR86",
    "Rumion", "Urban Cruiser Taisor",
  ],

  "Volkswagen": [
    "Polo", "Polo GT", "Vento", "Virtus",
    "Taigun", "Tiguan", "Jetta",
    "Passat", "Beetle", "Golf", "Golf GTI",
    "T-Roc", "Touareg", "Tiguan Allspace",
  ],

  "Skoda": [
    "Slavia", "Rapid", "Octavia",
    "Octavia RS", "Superb", "Kushaq",
    "Kylaq", "Kodiaq", "Laura",
    "Fabia", "Yeti",
  ],

  "Kia": [
    "Seltos", "Sonet", "Carens",
    "Carnival", "Syros", "EV6",
    "EV9", "Stinger",
  ],

  "MG": [
    "Hector", "Hector Plus", "Astor",
    "Gloster", "Comet EV", "Windsor EV",
    "ZS EV", "Cyberster",
  ],

  "Renault": [
    "Kwid", "Kiger", "Triber",
    "Duster", "Captur", "Lodgy",
    "Fluence", "Scala", "Pulse",
  ],

  "Nissan": [
    "Magnite", "Sunny", "Micra",
    "Terrano", "Kicks", "X-Trail",
    "GT-R", "370Z", "Patrol", "Teana",
  ],

  "Ford": [
    "Figo", "Aspire", "EcoSport",
    "Endeavour", "Freestyle", "Fiesta",
    "Mustang", "Focus", "Ranger",
    "Mondeo", "Fusion",
  ],

  "Jeep": [
    "Compass", "Meridian", "Wrangler",
    "Grand Cherokee", "Renegade",
    "Gladiator",
  ],

  "BMW": [
    "1 Series", "2 Series", "3 Series",
    "4 Series", "5 Series", "6 Series",
    "7 Series", "8 Series",
    "M2", "M3", "M4", "M5",
    "M6", "M8",
    "X1", "X2", "X3", "X4",
    "X5", "X6", "X7",
    "X3 M", "X4 M", "X5 M", "X6 M",
    "Z4", "i4", "i5", "i7",
    "iX", "iX1", "XM",
  ],

  "Mercedes-Benz": [
    "A-Class", "B-Class", "C-Class",
    "E-Class", "S-Class", "CLA",
    "CLS", "GLA", "GLB", "GLC",
    "GLE", "GLS", "G-Class",
    "AMG GT", "C63 AMG", "E63 AMG",
    "A45 AMG", "G63 AMG",
    "Maybach S-Class", "Maybach GLS",
    "EQA", "EQB", "EQE", "EQS",
    "SL", "SLK", "SLC",
  ],

  "Audi": [
    "A3", "A4", "A5", "A6", "A7", "A8",
    "Q2", "Q3", "Q5", "Q7", "Q8",
    "S4", "S5", "S6", "RS3", "RS5",
    "RS6", "RS7", "RS Q8",
    "TT", "R8", "e-tron", "e-tron GT",
  ],

  "Porsche": [
    "911", "911 Turbo", "911 GT3",
    "911 GT3 RS", "718 Cayman",
    "718 Boxster", "Cayenne",
    "Macan", "Panamera", "Taycan",
    "Carrera GT", "918 Spyder",
  ],

  "Land Rover": [
    "Defender", "Discovery",
    "Discovery Sport", "Freelander",
    "Range Rover", "Range Rover Sport",
    "Range Rover Velar", "Range Rover Evoque",
  ],

  "Jaguar": [
    "XE", "XF", "XJ", "XK",
    "F-Pace", "E-Pace", "F-Type",
    "I-Pace",
  ],

  "Volvo": [
    "S60", "S80", "S90",
    "XC40", "XC60", "XC90",
    "C40", "V40", "V60", "V90",
    "EX30", "EX90",
  ],

  "Lexus": [
    "ES", "IS", "LS", "GS",
    "NX", "RX", "LX", "UX",
    "LC", "RC", "LFA", "LM",
  ],

  "Ferrari": [
    "Roma", "Portofino", "296 GTB",
    "296 GTS", "F8 Tributo", "488 GTB",
    "458 Italia", "SF90 Stradale",
    "812 Superfast", "Purosangue",
    "California", "LaFerrari",
    "F12 Berlinetta", "12Cilindri",
  ],

  "Lamborghini": [
    "Huracan", "Aventador",
    "Revuelto", "Urus", "Gallardo",
    "Murcielago", "Temerario",
    "Diablo", "Countach",
  ],

  "Bentley": [
    "Continental GT", "Flying Spur",
    "Bentayga", "Mulsanne",
  ],

  "Rolls-Royce": [
    "Ghost", "Phantom", "Cullinan",
    "Wraith", "Dawn", "Spectre",
  ],

  "Aston Martin": [
    "Vantage", "DB9", "DB11",
    "DB12", "DBS", "DBX",
    "Vanquish", "Valkyrie",
  ],

  "McLaren": [
    "540C", "570S", "600LT",
    "650S", "675LT", "720S",
    "765LT", "750S", "Artura",
    "GT", "P1", "Senna",
  ],

  "MINI": [
    "Cooper", "Cooper S",
    "Countryman", "Clubman",
    "Convertible", "John Cooper Works",
  ],

  "Mitsubishi": [
    "Lancer", "Lancer Evolution",
    "Pajero", "Pajero Sport",
    "Outlander", "Montero", "Cedia",
  ],

  "Chevrolet": [
    "Cruze", "Beat", "Spark",
    "Captiva", "Sail", "Tavera",
    "Aveo", "Optra", "Enjoy",
    "Camaro", "Corvette",
  ],

  "Fiat": [
    "Punto", "Grande Punto",
    "Linea", "Avventura",
    "Abarth Punto", "Palio",
    "Uno", "500",
  ],

  "BYD": [
    "Atto 3", "Seal", "Sealion 7",
    "eMax 7", "e6", "Dolphin",
    "Han", "Tang",
  ],

  "Tesla": [
    "Model 3", "Model Y",
    "Model S", "Model X",
    "Cybertruck",
  ],

  "Suzuki": [
    "Swift Sport", "Jimny",
    "Vitara", "S-Cross",
  ],

  "Subaru": [
    "WRX", "WRX STI", "BRZ",
    "Forester", "Outback",
    "Impreza", "Legacy",
  ],

  "Mazda": [
    "Mazda 3", "Mazda 6",
    "MX-5 Miata", "RX-7", "RX-8",
    "CX-3", "CX-5", "CX-9",
  ],

  "Isuzu": [
    "D-Max", "V-Cross", "MU-X",
    "Hi-Lander",
  ],

};

// Generate stable vehicle identifiers

const slugify = (value: string): string => {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

// Temporary year selection range.
// These are user-input options, NOT verified
// manufacturing years for individual models.

const currentYear = new Date().getFullYear();

const selectableYears = Array.from(
  { length: currentYear - 1990 + 1 },
  (_, index) => currentYear - index
);

// Vehicles with individually defined information

const vehicleOverrides: Record<
  string,
  Partial<Vehicle>
> = {

  "bmw-m4": {
    id: "bmw-m4-g82",
    generation: "G82",
    years: [2022, 2023, 2024],
    variants: ["Competition"],
    bodyType: "Coupe",
    image: "/assets/vehicles/bmw-m4-g82.webp",
    modelPath: null,
    available: false,
},

  "hyundai-verna": {
    id: "hyundai-verna-2023",
    generation: "2023 Generation",
    years: [2023, 2024, 2025],
    variants: ["EX", "S", "SX", "SX(O)"],
    bodyType: "Sedan",
  },

 "volkswagen-virtus": {
    generation: "First Generation",
    years: [2022, 2023, 2024, 2025],
    variants: [
        "Comfortline",
        "Highline",
        "Topline",
        "GT"
    ],
    bodyType: "Sedan",
    image: "/assets/vehicles/volkswagen-virtus.webp",
    modelPath: "/assets/models/volkswagen-virtus/volkswagen-virtus.glb",
    available: true
},

  "mahindra-thar": {
    generation: "Second Generation",
    years: [2021, 2022, 2023, 2024],
    variants: ["AX", "LX"],
    bodyType: "SUV",
  },

  "maruti-suzuki-swift": {
    id: "maruti-swift-2024",
    generation: "Fourth Generation",
    years: [2024, 2025],
    variants: ["LXi", "VXi", "ZXi", "ZXi+"],
    bodyType: "Hatchback",
  },

};

// Automatically generate vehicle records

export const vehicles: Vehicle[] = Object.entries(
  catalogue
).flatMap(([manufacturer, models]) => {

  return models.map((model): Vehicle => {

    const id = slugify(`${manufacturer}-${model}`);

    const defaultVehicle: Vehicle = {
      id,
      manufacturer,
      model,
      generation: "Not yet verified",
      years: [...selectableYears],
      variants: ["Not specified"],
      bodyType: "Not specified",
      image: null,
      modelPath: null,
      available: false,
    };

    return {
      ...defaultVehicle,
      ...vehicleOverrides[id],
    };

  });

}).sort((a, b) => {

  return (
    a.manufacturer.localeCompare(b.manufacturer) ||
    a.model.localeCompare(b.model)
  );

});

// Catalogue statistics

export const totalManufacturers =
  Object.keys(catalogue).length;

export const totalVehicles = vehicles.length;
