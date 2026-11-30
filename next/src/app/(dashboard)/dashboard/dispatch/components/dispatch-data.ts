export const orders = [
  { id: "ORD-90214", badge: "EXPEDITED SLA 90M", tone: "lime", type: "Cold Chain (2C to 8C)", client: "BioMedics Labs Inc. - St. Jude Central Clinical Depot", hub: "Bay 12, Pier 4", destination: "East Medical Ring 09", weight: "340 kg - 1.8 m3", units: "6 Iso-Crates" },
  { id: "ORD-88192", badge: "STANDARD", tone: "blue", type: "Fragile Electronics", client: "Apex Silicon Logistics - Nexa Robotics Core #3", hub: "Metro West Cargo Bay", destination: "Silicon Quarter 77", weight: "185 kg - 0.9 m3", units: "14 Padded Cartons" },
  { id: "ORD-94420", badge: "EXPEDITED SLA 60M", tone: "lime", type: "High Value Precision", client: "Optics Vanguard - Orbital Avionics Integration Site", hub: "Metro Central Bay 01", destination: "Aero Research Way", weight: "95 kg - 0.4 m3", units: "2 Sealed Safes" },
  { id: "ORD-91185", badge: "STANDARD", tone: "blue", type: "General Parcel", client: "Urban Retail Group - North Point Commercial Strip", hub: "Metro Central Bay 04", destination: "North Point Mall Dock 2", weight: "210 kg - 1.2 m3", units: "28 Packages" },
  { id: "ORD-77402", badge: "STANDARD", tone: "blue", type: "Industrial Components", client: "Tartan Heavy Industries - Port Terminal Gantry 8", hub: "Metro South Railhead", destination: "Deepwater Freight Yard", weight: "580 kg - 2.7 m3", units: "4 Pallets" },
];

export const drivers = [
  { name: "Marcus Vance", initials: "MV", vehicle: "VAN-204", detail: "Sprinter High-Roof EV", availability: "Available at Bay 4", window: "6.5 hrs left", payload: "1,280 / 1,600 kg (80%)", cargo: "4.3 / 11.2 m3 (38% utilized)", extra: "Hazardous & Pharma Certified" },
  { name: "Sarah Jenkins", initials: "SJ", vehicle: "TRK-108", detail: "26ft Box Truck - Hydraulic", availability: "Returning to Hub (5m away)", window: "4.2 hrs left", payload: "450 / 4,800 kg (9%)", cargo: "Active Refrigeration Unit", extra: "Telematics Ping: 12s ago" },
  { name: "Carlos Mendez", initials: "CM", vehicle: "EV-HEAVY-03", detail: "Class 8 Heavy Duty Electric", availability: "Staging Yard C", window: "7.8 hrs left", payload: "0 / 14,000 kg (Empty)", cargo: "94% State of Charge (340 mi)", extra: "Telematics Ping: 15s ago" },
];
