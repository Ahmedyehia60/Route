import { Activity, AlertTriangle, CheckCircle2, ShieldAlert, Snowflake } from "lucide-react";
import styles from "../exceptions.module.css";

const cards = [
  { label: "TOTAL ACTIVE", value: "08", note: "Corridor East & Metro", icon: Activity, tone: "neutral" },
  { label: "CRITICAL BLOCKERS", value: "02", note: "Immediate Action", icon: ShieldAlert, tone: "red" },
  { label: "HIGH PRIORITY SLA", value: "03", note: ">30m Delay Risk", icon: AlertTriangle, tone: "orange" },
  { label: "MEDIUM / VERIFICATION", value: "03", note: "Recipient Away", icon: Snowflake, tone: "blue" },
  { label: "RESOLVED TODAY", value: "19", note: "Ø14.2 min MTTR", icon: CheckCircle2, tone: "lime" },
] as const;

export default function ExceptionSummary() {
  return <section className={styles.summaryGrid} aria-label="Exception summary">
    {cards.map(({ label, value, note, icon: Icon, tone }) => <article className={`${styles.summaryCard} ${styles[tone]}`} key={label}>
      <div><small>{label}</small><i><Icon size={13} /></i></div>
      <strong>{value}</strong><span>{note}</span><div className={styles.summaryTrack}><i /></div>
    </article>)}
  </section>;
}
