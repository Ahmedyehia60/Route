"use client";

import { useEffect } from "react";
import {
  CircleMarker,
  MapContainer,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import styles from "./new-shipment.module.css";

export type MapPoint = {
  latitude: number;
  longitude: number;
};

function ClickToPick({
  onChange,
}: {
  onChange: (point: MapPoint) => void;
}) {
  useMapEvents({
    click(event) {
      onChange({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    },
  });

  return null;
}

function RecenterMap({ point }: { point: MapPoint | null }) {
  const map = useMap();

  useEffect(() => {
    if (!point) return;
    map.setView(
      [point.latitude, point.longitude],
      Math.max(map.getZoom(), 15),
    );
  }, [map, point?.latitude, point?.longitude]);

  return null;
}

export default function LocationPicker({
  point,
  onChange,
}: {
  point: MapPoint | null;
  onChange: (point: MapPoint) => void;
}) {
  const center: [number, number] = point
    ? [point.latitude, point.longitude]
    : [30.0444, 31.2357];

  const markerPosition: [number, number] | null = point
    ? [point.latitude, point.longitude]
    : null;

  return (
    <MapContainer
      center={center}
      zoom={point ? 15 : 6}
      scrollWheelZoom
      className={styles.locationPickerMap}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      <ClickToPick onChange={onChange} />
      <RecenterMap point={point} />

      {markerPosition && (
        <CircleMarker
          center={markerPosition}
          radius={9}
          pathOptions={{
            color: "#15332f",
            fillColor: "#c8f36d",
            fillOpacity: 1,
          }}
        />
      )}
    </MapContainer>
  );
}