"use client";

import { ArrowUpRight, Clock3, MapPin, Package, ShieldCheck, Truck, Warehouse as WarehouseIcon } from "lucide-react";
import { Progress } from "antd";
import type { Warehouse } from "./warehouse-data";
import styles from "../warehouses.module.css";

export default function WarehouseDetailPanel({ warehouse }: { warehouse: Warehouse }) {
  return <aside className={styles.detailCard}>
    <div className={styles.detailTop}><div className={styles.detailIcon}><WarehouseIcon size={19} /></div><span className={`${styles.statusBadge} ${warehouse.status === "Operational" ? styles.statusOperational : styles.statusMaintenance}`}><i />{warehouse.status}</span></div>
    <span className={styles.detailCode}>{warehouse.code} <span>·</span> FACILITY</span>
    <h2>{warehouse.name}</h2>
    <p className={styles.address}><MapPin size={14} />{warehouse.address}, {warehouse.city}</p>
    <div className={styles.detailStats}><div><span>STAGED ORDERS</span><strong>{warehouse.orders}</strong></div><div><span>LAST SYNC</span><strong><Clock3 size={13} /> {warehouse.lastSync}</strong></div></div>
    <div className={styles.capacityHeading}><span>Storage utilization</span><strong>{warehouse.occupancy}%</strong></div>
    <Progress percent={warehouse.occupancy} showInfo={false} strokeColor="#a9e84c" trailColor="#e8efea" size="small" />
    <p className={styles.capacityText}>{warehouse.capacity}</p>
    <div className={styles.stockHeading}><h3>Inventory snapshot</h3><button type="button">View inventory <ArrowUpRight size={12} /></button></div>
    <div className={styles.stockList}>{warehouse.stock.map((item) => <div className={styles.stockItem} key={item.name}><div className={styles.stockLine}><span><i className={styles[item.tone]} />{item.name}</span><strong>{item.quantity}</strong></div><div className={styles.stockTrack}><i className={styles[item.tone]} style={{ width: `${item.fill}%` }} /></div></div>)}</div>
    <div className={styles.capabilityHeading}><ShieldCheck size={14} /><span>FACILITY CAPABILITIES</span></div>
    <div className={styles.capabilities}>{warehouse.capabilities.map((capability) => <span key={capability}>{capability}</span>)}</div>
    <div className={styles.detailActions}><button type="button"><Package size={14} /> Inventory</button><button type="button"><Truck size={14} /> Assign shipment</button></div>
  </aside>;
}
