export type WarehouseLocation = {
  id: number;
  code: string;
  name: string;
  address: string;
  city: string;
  status: "ACTIVE" | "INACTIVE";
  latitude: number;
  longitude: number;
  supports_cold_chain: boolean;
  supports_hazmat: boolean;
};
