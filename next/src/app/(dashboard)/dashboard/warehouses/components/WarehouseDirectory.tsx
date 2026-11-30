"use client";

import { ArrowUpRight, MapPin, MoreHorizontal } from "lucide-react";
import type { Warehouse } from "./warehouse-data";
import styles from "../warehouses.module.css";

type Props = { warehouses: Warehouse[]; selectedId: string; onSelect: (id: string) => void };

export default function WarehouseDirectory({ warehouses, selectedId, onSelect }: Props) {
  return <section className={styles.directoryCard}>
    <div className={styles.directoryHeader}><div><span className={styles.eyebrow}>FACILITY DIRECTORY</span><h2>All warehouses <span>{warehouses.length}</span></h2></div><button type="button">Open directory <ArrowUpRight size={13} /></button></div>
    <div className={styles.tableWrap}><table className={styles.table}><thead><tr><th>FACILITY</th><th>LOCATION</th><th>STATUS</th><th>CAPACITY</th><th>OPEN ORDERS</th><th /></tr></thead><tbody>{warehouses.map((warehouse) => <tr key={warehouse.id} className={selectedId === warehouse.id ? styles.selectedRow : ""} onClick={() => onSelect(warehouse.id)}><td><span className={styles.facilityName}><i className={styles.facilityGlyph}><MapPin size={14} /></i><span><strong>{warehouse.name}</strong><small>{warehouse.code}</small></span></span></td><td>{warehouse.city}</td><td><span className={`${styles.statusBadge} ${warehouse.status === "Operational" ? styles.statusOperational : styles.statusMaintenance}`}><i />{warehouse.status}</span></td><td><span className={styles.tableCapacity}>{warehouse.occupancy}%</span><div className={styles.tableTrack}><i style={{ width: `${warehouse.occupancy}%` }} /></div></td><td>{warehouse.orders} orders</td><td><button className={styles.rowMore} type="button" aria-label={`More actions for ${warehouse.name}`}><MoreHorizontal size={16} /></button></td></tr>)}</tbody></table></div>
  </section>;
}
