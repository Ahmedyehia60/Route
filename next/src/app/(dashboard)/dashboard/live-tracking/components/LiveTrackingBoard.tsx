"use client";

import TrackingTopbar from "./TrackingTopbar";
import TrackingSummary from "./TrackingSummary";
import FleetStream from "./FleetStream";
import FleetMap from "./FleetMap";
import VehicleDetailPanel from "./VehicleDetailPanel";
import styles from "../live-tracking.module.css";

export default function LiveTrackingBoard() {
  return <div className={styles.tracking}>
    <TrackingTopbar />
    <main className={styles.main}>
      <TrackingSummary />
      <section className={styles.trackingStage}>
        <FleetStream />
        <FleetMap />
        <VehicleDetailPanel />
      </section>
    </main>
  </div>;
}
