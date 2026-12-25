
import { vehicles } from "../src/data/vehicles";
import { writeFileSync, mkdirSync } from "node:fs";

mkdirSync("data", { recursive: true });

const catalogue = vehicles.map((vehicle) => ({
  id: vehicle.id,
  manufacturer: vehicle.manufacturer,
  model: vehicle.model,
  generation: vehicle.generation,
  years: vehicle.years,
  bodyType: vehicle.bodyType,
  image: vehicle.image,
}));

writeFileSync(
  "data/vehicle-catalogue.json",
  JSON.stringify(catalogue, null, 2)
);

console.log("==============================");
console.log("VEHICLE CATALOGUE EXPORTED");
console.log("==============================");
console.log(`Total vehicles: ${catalogue.length}`);
console.log("File: data/vehicle-catalogue.json");
