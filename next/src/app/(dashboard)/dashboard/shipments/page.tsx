import ShipmentHeader from "./components/ShipmentHeader";
import ShipmentSummary from "./components/ShipmentSummary";
import ShipmentFilters from "./components/ShipmentFilters";
import ShipmentManifest from "./components/ShipmentManifest";
import styles from "./shipments.module.css";

export default function ShipmentsPage() {
  return (
    <div className={styles.page}>
      <ShipmentHeader />
      <ShipmentSummary />
      <ShipmentFilters />
      <ShipmentManifest />
    </div>
  );
}
