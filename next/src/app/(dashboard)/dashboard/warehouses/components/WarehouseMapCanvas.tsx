"use client";

import { useEffect } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import styles from "../warehouses.module.css";
import { WarehouseLocation } from "@/domain/warehouse";

type Props = {
  warehouses: WarehouseLocation[];
  selectedId: number | null;
  onSelect: (id: number) => void;
};

function FitWarehouses({ warehouses }: { warehouses: WarehouseLocation[] }) {
  const map = useMap();

  useEffect(() => {
    if (warehouses.length === 0) return;

    const bounds = warehouses.map(
      (warehouse) =>
        [warehouse.latitude, warehouse.longitude] as [number, number],
    );

    map.fitBounds(bounds, { padding: [35, 35], maxZoom: 12 });
  }, [map, warehouses]);

  return null;
}

export default function WarehouseMapCanvas({
  warehouses,
  selectedId,
  onSelect,
}: Props) {
  return (
    <MapContainer
      center={[30.0444, 31.2357]}
      zoom={7}
      scrollWheelZoom
      className={styles.leafletMap}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <FitWarehouses warehouses={warehouses} />

      {warehouses.map((warehouse) => (
        <CircleMarker
          key={warehouse.id}
          center={[warehouse.latitude, warehouse.longitude]}
          radius={warehouse.id === selectedId ? 10 : 7}
          pathOptions={{
            color: warehouse.status === "ACTIVE" ? "#477d45" : "#d99d3c",
            fillColor: warehouse.status === "ACTIVE" ? "#7bbd3f" : "#d99d3c",
            fillOpacity: 0.9,
          }}
          eventHandlers={{ click: () => onSelect(warehouse.id) }}
        >
          <Popup>
            <strong>{warehouse.name}</strong>
            <br />
            {warehouse.code} · {warehouse.city}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
