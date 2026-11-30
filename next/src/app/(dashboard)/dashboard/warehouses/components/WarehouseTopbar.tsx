"use client";

import { Bell, Plus, Search, SlidersHorizontal } from "lucide-react";
import { Button, Input } from "antd";
import styles from "../warehouses.module.css";

export default function WarehouseTopbar() {
  return <header className={styles.topbar}>
    <Input className={styles.search} prefix={<Search size={14} />} placeholder="Search facility, city or warehouse ID..." aria-label="Search warehouses" />
    <div className={styles.topActions}>
      <Button className={styles.filterButton} icon={<SlidersHorizontal size={13} />}>Filters</Button>
      <Button className={styles.addButton} icon={<Plus size={14} />}>Add Warehouse</Button>
      <button className={styles.bell} aria-label="Notifications"><Bell size={16} /><i /></button>
      <div className={styles.operator}><strong>Marcus Vance</strong><span>Operations Director</span></div>
      <span className={styles.avatar}>MV</span>
    </div>
  </header>;
}
