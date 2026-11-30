"use client";

import { AlertTriangle, Settings2 } from "lucide-react";
import styles from "../live-tracking.module.css";

export default function TrackingSummary() {
  return <section className={styles.commandHeader}>
    <div className={styles.commandTitle}><span><i /> TACTICAL AIR &amp; SURFACE COMMAND</span><button aria-label="Tracking settings"><Settings2 size={15} /></button></div>
    <div className={styles.overview}>
      <span>ACTIVE FLEET <strong>84</strong></span><i />
      <span>PACKAGES IN TRANSIT <strong>1,428</strong></span><i />
      <span>ROUTE ADHERENCE <strong className={styles.adherence}>98.2%</strong></span>
      <div className={styles.weather}><AlertTriangle size={13} /><b>2 Weather Warnings<br /><small>(East Sector)</small></b></div>
    </div>
  </section>;
}
