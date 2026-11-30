"use client";

import { useEffect, useState } from "react";
import { authenticatedFetch } from "@/lib/api";
import type { WarehouseLocation } from "@/domain/warehouse";
import WarehouseTopbar from "./WarehouseTopbar";
import WarehouseMap from "./WarehouseMap";
import styles from "../warehouses.module.css";

export default function WarehouseDashboard() {
  const [warehouses, setWarehouses] = useState<WarehouseLocation[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadWarehouses() {
      try {
        const response = await authenticatedFetch("/api/warehouses", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Could not load warehouses");
        }

        const data: { warehouses: WarehouseLocation[] } = await response.json();

        setWarehouses(data.warehouses);
        setSelectedId(data.warehouses[0]?.id ?? null);
      } catch (error) {
        if (controller.signal.aborted) return;

        setError("Couldn't load warehouses. Check your login and API.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadWarehouses();

    return () => controller.abort();
  }, []);

  const selectedWarehouse =
    warehouses.find((warehouse) => warehouse.id === selectedId) ?? null;

  return (
    <div className={styles.page}>
      <WarehouseTopbar />

      <main className={styles.main}>
        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>LOGISTICS NETWORK / GIS</span>
            <h1>Warehouse Network</h1>
            <p>Warehouse locations loaded from the database.</p>
          </div>
          <span className={styles.demoBadge}>DATABASE DATA</span>
        </div>

        {isLoading && <p>Loading warehouses...</p>}
        {error && <p role="alert">{error}</p>}

        {!isLoading && !error && warehouses.length === 0 && (
          <p>No warehouses found.</p>
        )}

        {!isLoading && !error && warehouses.length > 0 && (
          <>
            <section className={styles.networkGrid}>
              <WarehouseMap
                warehouses={warehouses}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />

              {selectedWarehouse && (
                <aside className={styles.detailCard}>
                  <span
                    className={`${styles.statusBadge} ${
                      selectedWarehouse.status === "ACTIVE"
                        ? styles.statusOperational
                        : styles.statusMaintenance
                    }`}
                  >
                    {selectedWarehouse.status}
                  </span>

                  <span className={styles.detailCode}>
                    {selectedWarehouse.code} · FACILITY
                  </span>

                  <h2>{selectedWarehouse.name}</h2>
                  <p className={styles.address}>
                    {selectedWarehouse.address}, {selectedWarehouse.city}
                  </p>

                  <div className={styles.detailStats}>
                    <div>
                      <span>LATITUDE</span>
                      <strong>{selectedWarehouse.latitude}</strong>
                    </div>
                    <div>
                      <span>LONGITUDE</span>
                      <strong>{selectedWarehouse.longitude}</strong>
                    </div>
                  </div>

                  <div className={styles.capabilityHeading}>
                    FACILITY CAPABILITIES
                  </div>
                  <div className={styles.capabilities}>
                    <span>
                      Cold chain:{" "}
                      {selectedWarehouse.supports_cold_chain ? "Yes" : "No"}
                    </span>
                    <span>
                      Hazmat: {selectedWarehouse.supports_hazmat ? "Yes" : "No"}
                    </span>
                  </div>
                </aside>
              )}
            </section>

            <section className={styles.directoryCard}>
              <div className={styles.directoryHeader}>
                <div>
                  <span className={styles.eyebrow}>FACILITY DIRECTORY</span>
                  <h2>All warehouses</h2>
                </div>
              </div>

              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>FACILITY</th>
                      <th>CITY</th>
                      <th>STATUS</th>
                      <th>LATITUDE</th>
                      <th>LONGITUDE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {warehouses.map((warehouse) => (
                      <tr
                        key={warehouse.id}
                        className={
                          warehouse.id === selectedId ? styles.selectedRow : ""
                        }
                        onClick={() => setSelectedId(warehouse.id)}
                      >
                        <td>
                          <strong>{warehouse.name}</strong>
                          <br />
                          {warehouse.code}
                        </td>
                        <td>{warehouse.city}</td>
                        <td>{warehouse.status}</td>
                        <td>{warehouse.latitude}</td>
                        <td>{warehouse.longitude}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
