"use client";

import { Check, CheckCircle2, GripVertical, LockKeyhole, ShieldCheck } from "lucide-react";
import { Button } from "antd";
import { stops } from "./trip-data";
import styles from "../trip-planning.module.css";

export default function WaypointItinerary() {
  return <section className={styles.itinerary}>
    <div className={styles.sectionTitle}><h2><span>LIST</span> Waypoint Itinerary <small>8 Nodes</small></h2><div><LockKeyhole size={14} /><ShieldCheck size={14} /></div></div>
    <article className={styles.depotCard}><span className={styles.nodeStart}>0</span><div className={styles.stopContent}><div className={styles.stopTitle}><b>DEPOT DEPARTURE</b><strong>08:30 AM EST</strong></div><h3>Metropolitan Hub East Terminal #04</h3><p>Gate 14B - Manifest Seal: #RF-8820 - Initial pre-trip inspection cleared</p><div className={styles.chips}><span>Departure Stock: 840 kg</span><span>Bay #3</span></div></div><GripVertical className={styles.grip} size={14} /></article>
    {stops.map((stop) => <article className={styles.stopCard} key={stop.number}>
      <span className={styles.node}>{stop.number}</span><div className={styles.stopContent}><div className={styles.stopTitle}><h3>{stop.name} <CheckCircle2 size={12} /></h3><strong>{stop.time}</strong></div><p>{stop.address}</p><div className={styles.chips}><span className={stop.tone === "red" ? styles.alertChip : styles.greenChip}>{stop.tag}</span><span>{stop.detail}</span><span>{stop.extra}</span></div></div><GripVertical className={styles.grip} size={14} />
    </article>)}
    <article className={styles.collapsedStops}><b>4-7</b><div><strong>Suburban Distribution &amp; Medical Drop (4 stops)</strong><span>Solstice Care, Urban Grocers, Metro Labs, West Gate</span></div><button>Expand<br />Sequence</button></article>
    <article className={styles.depotCard}><span className={styles.nodeEnd}>B</span><div className={styles.stopContent}><div className={styles.stopTitle}><b>DEPOT INBOUND / DEBRIEF</b><strong>12:15 PM EST</strong></div><h3>Metropolitan Hub East Terminal #04</h3><p>Return to Recharge Pad EV-02 - Empty Payload: 0 kg - Battery SOC est: 42%</p></div><GripVertical className={styles.grip} size={14} /></article>
    <article className={styles.completeCard}><span><Check size={16} /></span><div><strong>Consolidated Manifest Complete</strong><small>8 drops - 2 Hazmat/Pharma - Zero transshipments</small></div><Button size="small">View Raw Manifest</Button></article>
  </section>;
}
