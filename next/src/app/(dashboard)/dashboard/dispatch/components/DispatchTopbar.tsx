"use client";

import { ArrowDownUp, Bell, Plus, Search } from "lucide-react";
import { Button, Input } from "antd";
import styles from "../dispatch.module.css";

export default function DispatchTopbar() {
  return <header className={styles.topbar}>
    <Input className={styles.search} prefix={<Search size={15} />} placeholder="Search manifest, trip #, driver or container..." aria-label="Search dispatch board" />
    <div className={styles.topActions}>
      <Button className={styles.newButton} icon={<Plus size={14} />}>New Manifest</Button>
      <Button type="text" className={styles.rerouteButton} icon={<ArrowDownUp size={14} />}>Intermodal Reroute</Button>
      <button className={styles.bell} aria-label="Notifications"><Bell size={17} /><i /></button>
      <div className={styles.operator}><strong>Marcus Vance</strong><span>Operations Director</span></div>
      <span className={styles.operatorAvatar}>MV</span>
    </div>
  </header>;
}
