export type StockLine = { name: string; quantity: string; fill: number; tone: "green" | "blue" | "amber" };

export type Warehouse = {
  id: string;
  code: string;
  name: string;
  address: string;
  city: string;
  longitude: number;
  latitude: number;
  status: "Operational" | "Maintenance";
  occupancy: number;
  capacity: string;
  orders: number;
  lastSync: string;
  capabilities: string[];
  stock: StockLine[];
};

export const warehouses: Warehouse[] = [
  { id: "wh-04", code: "HUB-04", name: "Metropolitan Hub East", address: "14 Harbor Point Blvd", city: "Boston, MA", longitude: -71.0557, latitude: 42.3554, status: "Operational", occupancy: 82, capacity: "8,240 / 10,000 pallets", orders: 128, lastSync: "12 sec ago", capabilities: ["Cross-dock", "EV charging", "Cold chain"], stock: [{ name: "General parcels", quantity: "2,480 units", fill: 78, tone: "green" }, { name: "Cold-chain crates", quantity: "184 totes", fill: 56, tone: "blue" }, { name: "High-value cargo", quantity: "42 sealed", fill: 31, tone: "amber" }] },
  { id: "wh-cam", code: "HUB-02", name: "Cambridge BioLab Depot", address: "742 Biotech Way", city: "Cambridge, MA", longitude: -71.1097, latitude: 42.3736, status: "Operational", occupancy: 64, capacity: "3,840 / 6,000 pallets", orders: 76, lastSync: "18 sec ago", capabilities: ["Cold chain", "Secure storage"], stock: [{ name: "General parcels", quantity: "820 units", fill: 44, tone: "green" }, { name: "Cold-chain crates", quantity: "320 totes", fill: 88, tone: "blue" }, { name: "High-value cargo", quantity: "28 sealed", fill: 24, tone: "amber" }] },
  { id: "wh-chelsea", code: "HUB-07", name: "Chelsea Port Logistics", address: "5 Terminal Street", city: "Chelsea, MA", longitude: -71.0328, latitude: 42.3918, status: "Operational", occupancy: 91, capacity: "9,100 / 10,000 pallets", orders: 204, lastSync: "9 sec ago", capabilities: ["Intermodal", "Hazmat certified"], stock: [{ name: "General parcels", quantity: "3,180 units", fill: 94, tone: "green" }, { name: "Cold-chain crates", quantity: "92 totes", fill: 36, tone: "blue" }, { name: "Industrial cargo", quantity: "118 pallets", fill: 72, tone: "amber" }] },
  { id: "wh-brookline", code: "HUB-11", name: "Brookline Micro-Fulfillment", address: "220 Beacon Street", city: "Brookline, MA", longitude: -71.1212, latitude: 42.3318, status: "Operational", occupancy: 48, capacity: "960 / 2,000 pallets", orders: 52, lastSync: "26 sec ago", capabilities: ["Last-mile", "EV charging"], stock: [{ name: "General parcels", quantity: "1,120 units", fill: 52, tone: "green" }, { name: "Cold-chain crates", quantity: "48 totes", fill: 18, tone: "blue" }, { name: "High-value cargo", quantity: "16 sealed", fill: 14, tone: "amber" }] },
  { id: "wh-west", code: "HUB-15", name: "Waltham West Distribution", address: "90 Commerce Park", city: "Waltham, MA", longitude: -71.2356, latitude: 42.3765, status: "Maintenance", occupancy: 22, capacity: "1,100 / 5,000 pallets", orders: 18, lastSync: "4 min ago", capabilities: ["Bulk storage", "Loading bays"], stock: [{ name: "General parcels", quantity: "620 units", fill: 22, tone: "green" }, { name: "Cold-chain crates", quantity: "0 totes", fill: 0, tone: "blue" }, { name: "Industrial cargo", quantity: "84 pallets", fill: 43, tone: "amber" }] },
];

