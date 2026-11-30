import { BellRing, RefreshCw, ShieldCheck } from "lucide-react";
import { Button } from "antd";
import ExceptionsTopbar from "./ExceptionsTopbar";
import ExceptionSummary from "./ExceptionSummary";
import IncidentQueue from "./IncidentQueue";
import IncidentFlowChart from "./IncidentFlowChart";
import RecoveryPanel from "./RecoveryPanel";
import styles from "../exceptions.module.css";

export default function ExceptionsCenter() {
  return <div className={styles.page}>
    <ExceptionsTopbar />
    <main className={styles.main}>
      <div className={styles.headingRow}>
        <div><small className={styles.eyebrow}>LIVE INCIDENT TELEMETRY</small><h1>Exceptions Center &amp; Fleet Recovery</h1></div>
        <span className={styles.refresh}><RefreshCw size={11} /> Auto-Refresh: 10s</span>
      </div>
      <div className={styles.commandActions}><span><ShieldCheck size={12} /> Auto-Reroute AI: Active <i /></span><Button className={styles.broadcast} icon={<BellRing size={12} />}>Broadcast Operations Alert</Button></div>
      <ExceptionSummary />
      <div className={styles.contentGrid}>
        <div className={styles.leftColumn}><IncidentQueue /><IncidentFlowChart /></div>
        <RecoveryPanel />
      </div>
    </main>
  </div>;
}
