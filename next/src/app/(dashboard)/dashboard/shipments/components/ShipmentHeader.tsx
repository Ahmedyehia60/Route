"use client";

import { useState } from "react";
import { Download, Plus, Truck } from "lucide-react";
import { Button } from "antd";
import NewShipmentDialog from "./New-shipment/NewShipmentDialog";
import styles from "../shipments.module.css";

export default function ShipmentHeader() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>LOGISTICS / SHIPMENTS</p>
          <h1>Shipment operations</h1>
          <p className={styles.subtitle}>
            Manage shipments, track delivery progress, and review exceptions.
          </p>
        </div>

        <div className={styles.headerActions}>
          <Button className={styles.secondaryButton} icon={<Download size={16} />}>
            Export manifest
          </Button>
          <Button className={styles.secondaryButton} icon={<Truck size={16} />}>
            Bulk dispatch
          </Button>
          <Button
            type="primary"
            className={styles.primaryButton}
            icon={<Plus size={16} />}
            onClick={() => setIsModalOpen(true)}
          >
            New shipment
          </Button>
        </div>
      </header>
      <NewShipmentDialog
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
