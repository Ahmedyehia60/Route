export type VehicleStatus =
  | "On route"
  | "Available"
  | "At hub"
  | "Charging"
  | "Maintenance";

export type FleetVehicle = {
  id: string;
  type: string;
  plate: string;
  driver: string;
  initials: string;
  status: VehicleStatus;
  location: string;
  route: string;
  loadKg: number;
  capacityKg: number;
  lastUpdate: string;
  nextServiceKm: number;
  powertrain: "Diesel" | "Electric" | "Refrigerated";
  batteryPercent?: number;
};

export const fleetVehicles: FleetVehicle[] = [
  {
    id: "VAN-204",
    type: "Electric delivery van",
    plate: "س ي ر 204",
    driver: "Omar Hassan",
    initials: "OH",
    status: "On route",
    location: "Nasr City, Cairo",
    route: "Nasr City → Maadi",
    loadKg: 830,
    capacityKg: 1600,
    lastUpdate: "12 sec ago",
    nextServiceKm: 4800,
    powertrain: "Electric",
    batteryPercent: 74,
  },
  {
    id: "TRK-108",
    type: "Refrigerated box truck",
    plate: "ق م ن 108",
    driver: "Sarah Mostafa",
    initials: "SM",
    status: "At hub",
    location: "Cairo Hub · Nasr City",
    route: "Staged for next dispatch",
    loadKg: 450,
    capacityKg: 4800,
    lastUpdate: "4 min ago",
    nextServiceKm: 8200,
    powertrain: "Refrigerated",
  },
  {
    id: "EV-HEAVY-03",
    type: "Heavy electric truck",
    plate: "ق م ن 303",
    driver: "Carlos Eid",
    initials: "CE",
    status: "Charging",
    location: "6th of October Hub",
    route: "Charging before dispatch",
    loadKg: 0,
    capacityKg: 14000,
    lastUpdate: "2 min ago",
    nextServiceKm: 12000,
    powertrain: "Electric",
    batteryPercent: 48,
  },
  {
    id: "VAN-112",
    type: "High-roof delivery van",
    plate: "ق هـ د 112",
    driver: "Youssef Ali",
    initials: "YA",
    status: "Maintenance",
    location: "Ring Road · Cairo",
    route: "Roadside assistance requested",
    loadKg: 320,
    capacityKg: 1500,
    lastUpdate: "18 min ago",
    nextServiceKm: 0,
    powertrain: "Diesel",
  },
  {
    id: "TRK-552",
    type: "Long-haul refrigerated truck",
    plate: "س ن ر 552",
    driver: "Mariam Adel",
    initials: "MA",
    status: "On route",
    location: "Cairo–Alexandria Road",
    route: "Cairo → Alexandria",
    loadKg: 3250,
    capacityKg: 8200,
    lastUpdate: "35 sec ago",
    nextServiceKm: 2100,
    powertrain: "Refrigerated",
  },
  {
    id: "VAN-310",
    type: "Cargo delivery van",
    plate: "ق ط ع 310",
    driver: "No driver assigned",
    initials: "--",
    status: "Available",
    location: "Cairo Hub · Nasr City",
    route: "Ready for assignment",
    loadKg: 0,
    capacityKg: 1800,
    lastUpdate: "1 min ago",
    nextServiceKm: 6100,
    powertrain: "Diesel",
  },
];
