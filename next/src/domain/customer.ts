export type Customer = {
  id: number;
  code: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  defaultDeliveryAddress: string;
  status: "Active" | "Inactive";
  totalShipments: number;
  activeShipments: number;
  recentShipments: { id: string; status: string }[];
};