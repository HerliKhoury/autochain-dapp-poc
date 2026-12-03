import type { Address } from "viem";
import { CONFIGURED_VEHICLE_CONTRACT_ADDRESS } from "@/contracts/vehicleNft";

export type VehicleCategory = "Sports" | "Electric" | "SUV & Truck" | "Grand Tourer";

export interface VehicleSpec {
  label: string;
  value: string;
}

export interface Vehicle {
  id: string;
  vin: string;
  make: string;
  model: string;
  trim: string;
  year: number;
  mileage: number;
  priceEth: string;
  reservationDepositEth: string;
  category: VehicleCategory;
  drivetrain: string;
  horsepower: number;
  rangeOrEconomy: string;
  exteriorColor: string;
  location: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  contractAddress: Address;
  tokenId: number;
  mockOwner: Address;
  mockTokenUri: string;
  specs: VehicleSpec[];
}

export const VEHICLES: readonly Vehicle[] = [
  {
    id: "porsche-911-gt3-2024",
    vin: "WP0AC2A91RS274108",
    make: "Porsche",
    model: "911 GT3",
    trim: "992 Touring Package",
    year: 2024,
    mileage: 1420,
    priceEth: "0.18",
    reservationDepositEth: "0.015",
    category: "Sports",
    drivetrain: "RWD · 6-Speed Manual",
    horsepower: 502,
    rangeOrEconomy: "9,000 RPM Flat-6",
    exteriorColor: "Shark Blue",
    location: "Austin, TX",
    description:
      "Naturally aspirated 4.0L flat-six paired with a 6-speed GT Sport manual transmission, carbon-ceramic brakes, and front-axle lift.",
    highlights: [
      "PCCB Carbon-Ceramic Brakes",
      "Front-Axle Lift System",
      "Full Satin PPF Since Delivery",
    ],
    imageUrl: "/vehicles/porsche-gt3.svg",
    contractAddress: CONFIGURED_VEHICLE_CONTRACT_ADDRESS,
    tokenId: 101,
    mockOwner: "0x742d35cc6634c0532925a3b844bc9e7595f0beb8",
    mockTokenUri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi/101.json",
    specs: [
      { label: "Engine", value: "4.0L Naturally Aspirated Flat-6" },
      { label: "0–60 mph", value: "3.7 s" },
      { label: "Transmission", value: "6-Speed GT Sport Manual" },
      { label: "Title Status", value: "Clean · Tokenized" },
    ],
  },
  {
    id: "lucid-air-sapphire-2025",
    vin: "50EA1GAA9SA001842",
    make: "Lucid",
    model: "Air Sapphire",
    trim: "Tri-Motor AWD",
    year: 2025,
    mileage: 680,
    priceEth: "0.22",
    reservationDepositEth: "0.02",
    category: "Electric",
    drivetrain: "Tri-Motor AWD",
    horsepower: 1234,
    rangeOrEconomy: "427 mi EPA",
    exteriorColor: "Sapphire Blue",
    location: "San Jose, CA",
    description:
      "Tri-motor electric flagship with carbon-ceramic stopping power, active torque vectoring, and full telemetry attestation.",
    highlights: [
      "1,234 HP Tri-Motor Powertrain",
      "Carbon-Ceramic Track Package",
      "900V Ultra-Fast Charging",
    ],
    imageUrl: "/vehicles/lucid-sapphire.svg",
    contractAddress: CONFIGURED_VEHICLE_CONTRACT_ADDRESS,
    tokenId: 102,
    mockOwner: "0x8ba1f109551bd432803012645ac136ddd64dba72",
    mockTokenUri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi/102.json",
    specs: [
      { label: "Powertrain", value: "Tri-Motor All-Wheel Drive" },
      { label: "0–60 mph", value: "1.89 s" },
      { label: "Battery", value: "118 kWh · 900V Architecture" },
      { label: "Title Status", value: "Clean · Tokenized" },
    ],
  },
  {
    id: "rivian-r1t-quad-2024",
    vin: "7FCTGAAA4RN019284",
    make: "Rivian",
    model: "R1T",
    trim: "Quad-Motor Max Pack",
    year: 2024,
    mileage: 4150,
    priceEth: "0.085",
    reservationDepositEth: "0.008",
    category: "SUV & Truck",
    drivetrain: "Quad-Motor AWD",
    horsepower: 835,
    rangeOrEconomy: "352 mi EPA",
    exteriorColor: "Forest Green",
    location: "Denver, CO",
    description:
      "Independent quad-motor torque vectoring adventure truck equipped with reinforced underbody shield and powered tonneau cover.",
    highlights: [
      "Reinforced Underbody Shield",
      "20-inch All-Terrain Forged Wheels",
      "Gear Tunnel Camp Kitchen Prep",
    ],
    imageUrl: "/vehicles/rivian-r1t.svg",
    contractAddress: CONFIGURED_VEHICLE_CONTRACT_ADDRESS,
    tokenId: 103,
    mockOwner: "0x3c44cdddb6a900fa2b585dd299e03d12fa4293bc",
    mockTokenUri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi/103.json",
    specs: [
      { label: "Powertrain", value: "Quad-Motor Independent AWD" },
      { label: "0–60 mph", value: "3.0 s" },
      { label: "Towing", value: "11,000 lbs" },
      { label: "Title Status", value: "Clean · Tokenized" },
    ],
  },
  {
    id: "bmw-m3-comp-2024",
    vin: "WBS43AY07RFM82014",
    make: "BMW",
    model: "M3 Competition",
    trim: "xDrive Carbon Exterior",
    year: 2024,
    mileage: 3290,
    priceEth: "0.095",
    reservationDepositEth: "0.01",
    category: "Sports",
    drivetrain: "M xDrive AWD",
    horsepower: 503,
    rangeOrEconomy: "S58 Twin-Turbo I6",
    exteriorColor: "Frozen Portimao",
    location: "Miami, FL",
    description:
      "Twin-turbo inline-six sedan featuring M Carbon bucket seats, M Drive Professional telemetry, and laser headlights.",
    highlights: [
      "M Carbon Bucket Seats",
      "M Carbon Exterior Package",
      "Executive & Parking Assistance",
    ],
    imageUrl: "/vehicles/bmw-m3.svg",
    contractAddress: CONFIGURED_VEHICLE_CONTRACT_ADDRESS,
    tokenId: 104,
    mockOwner: "0x90f79bf6eb2c4f870365e785982e1f101e93b906",
    mockTokenUri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi/104.json",
    specs: [
      { label: "Engine", value: "3.0L Twin-Turbo Inline-6" },
      { label: "0–60 mph", value: "3.4 s" },
      { label: "Transmission", value: "8-Speed M Steptronic" },
      { label: "Title Status", value: "Clean · Tokenized" },
    ],
  },
  {
    id: "audi-rs-etron-gt-2024",
    vin: "WA1ZZZFW9R7004519",
    make: "Audi",
    model: "RS e-tron GT",
    trim: "Carbon Performance",
    year: 2024,
    mileage: 2110,
    priceEth: "0.12",
    reservationDepositEth: "0.012",
    category: "Electric",
    drivetrain: "Quattro Dual-Motor",
    horsepower: 637,
    rangeOrEconomy: "249 mi EPA",
    exteriorColor: "Daytona Gray",
    location: "Seattle, WA",
    description:
      "800V grand touring EV with all-wheel steering, carbon fiber roof panel, and tungsten-carbide coated brake rotors.",
    highlights: [
      "Carbon Fiber Roof & Mirror Caps",
      "All-Wheel Steering",
      "Bang & Olufsen 3D Audio",
    ],
    imageUrl: "/vehicles/audi-etron-gt.svg",
    contractAddress: CONFIGURED_VEHICLE_CONTRACT_ADDRESS,
    tokenId: 105,
    mockOwner: "0x15d34aaf54267db7d7c367839aaf71a00a2c6a65",
    mockTokenUri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi/105.json",
    specs: [
      { label: "Powertrain", value: "Dual-Motor Quattro AWD" },
      { label: "0–60 mph", value: "3.1 s" },
      { label: "Charging", value: "270 kW Peak DC" },
      { label: "Title Status", value: "Clean · Tokenized" },
    ],
  },
  {
    id: "mercedes-amg-gt63-2024",
    vin: "W1K7X8KB2RA011394",
    make: "Mercedes-AMG",
    model: "GT 63 Coupe",
    trim: "4MATIC+ Handcrafted V8",
    year: 2024,
    mileage: 950,
    priceEth: "0.165",
    reservationDepositEth: "0.015",
    category: "Grand Tourer",
    drivetrain: "4MATIC+ AWD",
    horsepower: 577,
    rangeOrEconomy: "4.0L Biturbo V8",
    exteriorColor: "Obsidian Black",
    location: "Los Angeles, CA",
    description:
      "Hand-built 4.0L biturbo V8 grand tourer with active ride control stabilization, rear-axle steering, and Burmester high-end audio.",
    highlights: [
      "AMG Active Ride Control",
      "Rear-Axle Steering",
      "AMG Aerodynamics Package",
    ],
    imageUrl: "/vehicles/amg-gt63.svg",
    contractAddress: CONFIGURED_VEHICLE_CONTRACT_ADDRESS,
    tokenId: 106,
    mockOwner: "0x9965507d1a55bcc2695c58ba16fb37d819b0a4dc",
    mockTokenUri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi/106.json",
    specs: [
      { label: "Engine", value: "4.0L Handcrafted Biturbo V8" },
      { label: "0–60 mph", value: "3.1 s" },
      { label: "Transmission", value: "9-Speed AMG SPEEDSHIFT" },
      { label: "Title Status", value: "Clean · Tokenized" },
    ],
  },
  {
    id: "ford-bronco-raptor-2023",
    vin: "1FMEE5JR8PLA62701",
    make: "Ford",
    model: "Bronco Raptor",
    trim: "HOSS 4.0 Fox Live Valve",
    year: 2023,
    mileage: 6840,
    priceEth: "0.045",
    reservationDepositEth: "0.005",
    category: "SUV & Truck",
    drivetrain: "4x4 Twin-Turbo V6",
    horsepower: 418,
    rangeOrEconomy: "37-in BFGoodrich KO2",
    exteriorColor: "Code Orange",
    location: "Scottsdale, AZ",
    description:
      "Factory widebody desert runner with FOX 3.1 Live Valve internal bypass dampers and heavy-duty Dana axles.",
    highlights: [
      "FOX 3.1 Internal Bypass Shocks",
      "17-inch Forged Beadlock-Capable Wheels",
      "Carbon Fiber Interior Package",
    ],
    imageUrl: "/vehicles/bronco-raptor.svg",
    contractAddress: CONFIGURED_VEHICLE_CONTRACT_ADDRESS,
    tokenId: 107,
    mockOwner: "0x976ea74026e726554db657fa54763abd0c3a0aa9",
    mockTokenUri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi/107.json",
    specs: [
      { label: "Engine", value: "3.0L EcoBoost Twin-Turbo V6" },
      { label: "Suspension", value: "HOSS 4.0 w/ FOX Live Valve" },
      { label: "Ground Clearance", value: "13.1 in" },
      { label: "Title Status", value: "Clean · Tokenized" },
    ],
  },
  {
    id: "tesla-model-s-plaid-2024",
    vin: "5YJSA1E68RF512904",
    make: "Tesla",
    model: "Model S Plaid",
    trim: "Track Package",
    year: 2024,
    mileage: 2840,
    priceEth: "0.075",
    reservationDepositEth: "0.007",
    category: "Electric",
    drivetrain: "Tri-Motor AWD",
    horsepower: 1020,
    rangeOrEconomy: "359 mi EPA",
    exteriorColor: "Stealth Grey",
    location: "Chicago, IL",
    description:
      "Tri-motor carbon-sleeved rotor flagship fitted with the factory Track Package, ceramic brakes, and forged Zero-G wheels.",
    highlights: [
      "Factory Carbon-Ceramic Track Kit",
      "200 mph Vmax Software Unlock",
      "Arachnid & Zero-G Wheel Sets",
    ],
    imageUrl: "/vehicles/model-s-plaid.svg",
    contractAddress: CONFIGURED_VEHICLE_CONTRACT_ADDRESS,
    tokenId: 108,
    mockOwner: "0x14dc79964da2c08b23698b3d3cc7ca32193d9955",
    mockTokenUri: "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi/108.json",
    specs: [
      { label: "Powertrain", value: "Tri-Motor Carbon-Sleeved AWD" },
      { label: "0–60 mph", value: "1.99 s" },
      { label: "Top Speed", value: "200 mph" },
      { label: "Title Status", value: "Clean · Tokenized" },
    ],
  },
];

export const VEHICLE_MAKES = Array.from(
  new Set(VEHICLES.map((vehicle) => vehicle.make))
).sort();

export type PriceRangeKey = "all" | "under-0.08" | "0.08-0.15" | "over-0.15";
export type SortOrderKey = "featured" | "price-asc" | "price-desc" | "year-desc";

export interface VehicleFilterState {
  query: string;
  make: string;
  priceRange: PriceRangeKey;
  sortBy: SortOrderKey;
}

export function filterVehicles(
  vehicles: readonly Vehicle[],
  filters: VehicleFilterState
): Vehicle[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = vehicles.filter((vehicle) => {
    if (filters.make !== "all" && vehicle.make !== filters.make) {
      return false;
    }

    const price = Number.parseFloat(vehicle.priceEth);
    if (filters.priceRange === "under-0.08" && price >= 0.08) return false;
    if (filters.priceRange === "0.08-0.15" && (price < 0.08 || price > 0.15)) {
      return false;
    }
    if (filters.priceRange === "over-0.15" && price <= 0.15) return false;

    if (!normalizedQuery) return true;

    const searchable = [
      vehicle.make,
      vehicle.model,
      vehicle.trim,
      vehicle.vin,
      vehicle.category,
      vehicle.location,
      String(vehicle.year),
      String(vehicle.tokenId),
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case "price-asc":
        return Number.parseFloat(a.priceEth) - Number.parseFloat(b.priceEth);
      case "price-desc":
        return Number.parseFloat(b.priceEth) - Number.parseFloat(a.priceEth);
      case "year-desc":
        return b.year - a.year || a.mileage - b.mileage;
      case "featured":
      default:
        return a.tokenId - b.tokenId;
    }
  });
}
