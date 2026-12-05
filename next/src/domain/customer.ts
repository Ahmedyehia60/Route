export type Customer = {
  id: number;
  fullName: string;
  phone: string;
  email: string | null;
  city: string;
  addressText: string;
  latitude: number;
  longitude: number;
};

export type CustomerShipment = {
  id: number;
  trackingNumber: string;
  status: string;
  createdAt: string;
};
