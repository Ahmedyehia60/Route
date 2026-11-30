"use client";

import { Check, CircleHelp, Truck, Zap } from "lucide-react";
import { Button } from "antd";
import styles from "../dispatch.module.css";

export default function DispatchDeploymentBar() {
  return <footer className={styles.deployBar}>
    <span className={styles.deployIcon}><Check size={16} /></span>
    <div><strong>Staged Batch: 4 Shipments <b>-&gt;</b> Assign to Marcus Vance (VAN-204)</strong><small>Payload Addition: 830 kg - Est. Run Time: 2h 45m - <em>Zero Route Conflicts</em></small></div>
    <Button className={styles.previewButton} icon={<Truck size={14} />}>Preview Trajectory</Button>
    <Button className={styles.deployButton} icon={<Zap size={14} />}>Deploy Trip - Manifest #409</Button>
    <CircleHelp className={styles.helpIcon} size={16} />
  </footer>;
}
