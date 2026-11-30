"use client";

import dynamic from "next/dynamic";
import styles from "../warehouses.module.css";
import { WarehouseLocation } from "@/domain/warehouse";

type Props = {
  warehouses: WarehouseLocation[];
  selectedId: number | null;
  onSelect: (id: number) => void;
};

const WarehouseMapCanvas = dynamic(() => import("./WarehouseMapCanvas"), {
  ssr: false,
  loading: () => <div className={styles.mapLoading}>Loading map...</div>,
});

export default function WarehouseMap({
  warehouses,
  selectedId,
  onSelect,
}: Props) {
  return (
    <section className={styles.mapCard}>
      <div className={styles.mapHeader}>
        <div>
          <h2>Warehouse locations</h2>
          <span>{warehouses.length} facilities · Egypt</span>
        </div>
      </div>

      <div className={styles.mapCanvas}>
        <WarehouseMapCanvas
          warehouses={warehouses}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      </div>

      <div className={styles.mapFooter}>
        <span>Select a marker to inspect a warehouse.</span>
        <span>Map data © OpenStreetMap contributors</span>
      </div>
    </section>
  );
}
