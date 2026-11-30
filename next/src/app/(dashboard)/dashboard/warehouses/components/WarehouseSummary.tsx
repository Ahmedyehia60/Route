import { Boxes, Building2, MapPinned, PackageCheck } from "lucide-react";
import styles from "../warehouses.module.css";

const summary = [
  { label: "FACILITIES IN NETWORK", value: "05", note: "Across 4 service zones", icon: Building2, tone: "green" },
  { label: "OPERATIONAL", value: "04", note: "1 scheduled for maintenance", icon: PackageCheck, tone: "blue" },
  { label: "NETWORK CAPACITY", value: "70%", note: "23,240 pallet positions occupied", icon: Boxes, tone: "lime" },
  { label: "COVERAGE AREA", value: "1,840 km²", note: "Greater Metro service region", icon: MapPinned, tone: "amber" },
] as const;

export default function WarehouseSummary() {
  return <section className={styles.summaryGrid} aria-label="Warehouse network summary">
    {summary.map(({ label, value, note, icon: Icon, tone }) => <article className={styles.summaryCard} key={label}>
      <div className={`${styles.summaryIcon} ${styles[tone]}`}><Icon size={16} /></div>
      <div className={styles.summaryText}><small>{label}</small><strong>{value}</strong><span>{note}</span></div>
    </article>)}
  </section>;
}
