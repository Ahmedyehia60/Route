"use client";

import { Clock3, SlidersHorizontal } from "lucide-react";
import { Button } from "antd";
import styles from "../dispatch.module.css";

export default function DispatchStageInfo() {
  return <>
    <div className={styles.stageRow}>
      <span className={styles.stage}><span className={styles.stageMark}>DISPATCH</span> Metro Hub 04 Dispatch Stage</span>
      <span className={styles.engine}><i /> Auto-Clustering Engine: Armed (Greedy TSP v2.4)</span>
    </div>
    <div className={styles.controlRow}>
      <span>ACTIVE CONGESTION INDEX: <strong>1.14 (NOMINAL)</strong></span>
      <Button size="small" icon={<SlidersHorizontal size={13} />}>Load Constraints</Button>
      <Button size="small" icon={<Clock3 size={13} />}>Sync Pool</Button>
    </div>
  </>;
}
