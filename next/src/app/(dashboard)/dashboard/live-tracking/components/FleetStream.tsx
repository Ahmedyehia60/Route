"use client";

import { Activity, AlertTriangle, MapPin, Search, Snowflake, Truck } from "lucide-react";
import { Input } from "antd";
import { vehicles } from "./fleet-data";
import styles from "../live-tracking.module.css";

export default function FleetStream() {
  return <aside className={styles.fleetPanel}>
    <div className={styles.fleetHeading}><div><h1>Live<br />Fleet Stream</h1><span><Activity size={13} /> 3 ACTIVE</span></div><Truck size={17} /></div>
    <Input className={styles.fleetSearch} prefix={<Search size={12} />} placeholder="Driver, vehicle or tag" aria-label="Filter vehicles" />
    <div className={styles.fleetFilters}><b>All (84)</b><span>Optimal (81)</span><em>Alerts (3)</em></div>
    <div className={styles.vehicleList}>{vehicles.map((vehicle) => <article key={vehicle.id} className={`${styles.vehicle} ${vehicle.state === "live" ? styles.vehicleActive : ""} ${vehicle.state === "incident" ? styles.vehicleIncident : ""}`}>
      <div className={styles.vehicleTop}><div><strong>{vehicle.id}</strong><small>{vehicle.name}</small></div><span className={vehicle.state === "incident" ? styles.incidentTag : vehicle.state === "live" ? styles.liveTag : styles.modeTag}>{vehicle.mode}</span><b className={vehicle.state === "incident" ? styles.speedAlert : ""}>{vehicle.speed}<small> km/h</small></b></div>
      <div className={styles.vehicleMeta}><span>{vehicle.extra}</span><span>{vehicle.zone}</span></div>
      {vehicle.state === "incident" ? <p className={styles.incidentNote}><AlertTriangle size={11} /> {vehicle.extra}</p> : <div className={styles.vehicleFoot}><span>{vehicle.state === "live" ? <><MapPin size={10} /> Stop 4 / 8</> : vehicle.state === "normal" ? "Next hub arrival" : "Streaming 10Hz MQTT"}</span><b>{vehicle.state === "live" ? <><Snowflake size={10} /> 3.8C OK</> : vehicle.state === "normal" ? "in 12m" : ""}</b></div>}
    </article>)}</div>
    <small className={styles.streamStatus}><i /> STREAMING 10HZ MQTT GEO-TELEMETRY</small>
  </aside>;
}
