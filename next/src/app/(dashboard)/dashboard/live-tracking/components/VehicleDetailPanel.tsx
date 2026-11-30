"use client";

import { Activity, ExternalLink, Radio, ShieldAlert, Snowflake, Truck, Zap } from "lucide-react";
import { Button, Progress } from "antd";
import styles from "../live-tracking.module.css";

export default function VehicleDetailPanel() {
  return <aside className={styles.vehicleDetail}>
    <div className={styles.detailHead}><div><h2>VAN-204 <i /></h2><span>MERCEDES E-SPRINTER <ExternalLink size={11} /></span><small>CARGO 414E</small></div><Truck size={17} /></div>
    <div className={styles.driverCard}><div className={styles.driverPhoto}>MV</div><div><strong>Marcus Vance</strong><span>ID: DRV-8842 - Shift 2</span><b>Driver Attention: Active</b></div><span className={styles.cam}>CAM<br />LIVE</span></div>
    <div className={styles.telemetry}>
      <div><span>EV TRACTION PACK <Zap size={12} /></span><strong>74%<small> 142 mi</small></strong><Progress percent={74} showInfo={false} strokeColor="#a9df49" trailColor="#dce5de" size="small" /></div>
      <div><span>COLD CHAIN REEFER <Snowflake size={12} /></span><strong>3.8C<small> STABLE</small></strong><div className={styles.tempLine}><i /></div></div>
    </div>
    <section className={styles.progressSection}>
      <h3>STOP PROGRESSION</h3>
      <div className={styles.progressStop}><i /><span><b>BioMed Logistics Depot</b><small>Delivered 12:42 PM - Signed</small></span><em>Done</em></div>
      <div className={styles.progressStopCurrent}><i /><span><b>Packing Center</b><small>440 Summer St., Boston</small></span><em>CURRENT</em><strong>ETA 14:18<br /><small>in 6 min</small></strong></div>
    </section>
    <div className={styles.detailActions}><Button className={styles.radioButton} icon={<Radio size={13} />}>Dispatch Radio</Button><Button icon={<Activity size={13} />}>Ping Sensors</Button></div>
    <Button danger className={styles.emergency} icon={<ShieldAlert size={13} />}>Initiate Emergency<br />Dynamic Reroute</Button>
  </aside>;
}
