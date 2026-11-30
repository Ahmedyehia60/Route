"use client";

import { ExternalLink, Map, ShieldCheck, Zap } from "lucide-react";
import { Progress } from "antd";
import { drivers } from "./dispatch-data";
import styles from "../dispatch.module.css";

export default function AvailableDrivers() {
  return <aside className={styles.rightColumn}>
    <section className={styles.readiness}>
      <div><span>FLEET<br />READINESS</span><strong>18<small>Ready</small></strong></div>
      <span className={styles.priority}><Zap size={14} /> EV Green Corridors<br /> Priority</span>
      <h2>Available Drivers</h2>
      <div className={styles.classes}><b>All Classes</b><span>Sprinter Van (8)</span><span>26ft Box Truck (6)</span><span>Heavy Duty EV (4)</span></div>
    </section>
    {drivers.map((driver, index) => <article className={`${styles.driverCard} ${index === 0 ? styles.driverFeatured : ""}`} key={driver.vehicle}>
      <div className={styles.driverHead}>
        <span className={`${styles.driverAvatar} ${index === 1 ? styles.avatar1 : index === 2 ? styles.avatar2 : styles.avatar0}`}>{driver.initials}</span>
        <div className={styles.driverIdentity}><strong>{driver.name} <small>{driver.vehicle}</small></strong><span>{driver.detail}</span><em>{driver.availability}</em></div>
        <div className={styles.shift}>SHIFT<br />WINDOW<strong>{driver.window}</strong></div>
      </div>
      <div className={styles.payload}><span>Payload {index === 0 && "(with staged 830 kg)"}</span><strong>{driver.payload}</strong></div>
      {index !== 1 && <Progress percent={index === 0 ? 80 : 0} showInfo={false} strokeColor="#9fce4e" trailColor="#e9efea" size="small" />}
      <div className={styles.cargo}><span>{index === 0 ? "Cargo Volume Cubed:" : ""}</span><strong>{driver.cargo}</strong></div>
      {index === 0 && <Progress percent={38} showInfo={false} strokeColor="#607e2c" trailColor="#e9efea" size="small" />}
      <div className={styles.telematics}><span>{index === 0 ? <><ShieldCheck size={12} /> {driver.extra}</> : <><Zap size={12} /> {driver.extra}</>}</span><small>Telematics Ping: {index === 0 ? "4s" : "12s"} ago</small></div>
    </article>)}
    <section className={styles.heatmap}><span><Map size={17} /></span><div><strong>Metropolitan Density Heatmap</strong><small>9 active clusters within 12km geofence</small></div><button>Expand<br />Cartography <ExternalLink size={11} /></button></section>
  </aside>;
}
