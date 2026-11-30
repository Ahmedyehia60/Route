import { AlertTriangle, ArrowDown, ArrowRight, Filter, MapPin, MoreVertical, Siren } from "lucide-react";
import { Button } from "antd";
import { incidentTabs, incidents, type Incident } from "./exceptions-data";
import styles from "../exceptions.module.css";

export default function IncidentQueue() {
  return <section className={styles.queue}>
    <div className={styles.tabs}>{incidentTabs.map((tab, index) => <button className={index === 0 ? styles.tabSelected : ""} key={tab.label}>{tab.label}{tab.count && <small>({tab.count})</small>}</button>)}</div>
    <div className={styles.queueTools}><button aria-label="Export incidents"><ArrowDown size={13} /></button><button aria-label="Filter incidents"><Filter size={13} /></button><span>Sorted by severity and time</span></div>
    <div className={styles.incidentList}>{incidents.map((incident) => <IncidentCard incident={incident} key={incident.id} />)}</div>
    <Button className={styles.loadMore}>View all active incidents <ArrowRight size={13} /></Button>
  </section>;
}

function IncidentCard({ incident }: { incident: Incident }) {
  const isBlocker = incident.severity === "blocker";
  return <article className={styles.incidentCard}>
    <div className={styles.incidentHeading}>
      <span className={`${styles.incidentIcon} ${isBlocker ? styles.iconRed : ""}`}>{isBlocker ? <Siren size={14} /> : <MapPin size={14} />}</span>
      <div><div className={styles.incidentLabels}><b className={styles[incident.severity]}>{incident.label}</b><span>{incident.id}</span><small>Elapsed: {incident.elapsed}</small></div><h3>{incident.title}</h3></div>
      <div className={styles.sla}><small>{isBlocker ? "SLA BREACH IN" : "SLA IMPACT"}</small><strong>{isBlocker ? "22 mins (14:30 PST)" : incident.note}</strong></div>
      <button className={styles.more} aria-label="Incident options"><MoreVertical size={15} /></button>
    </div>
    <div className={styles.incidentFacts}>
      <Fact label="UNIT & DRIVER" value={incident.unit} />
      <Fact label="CORRIDOR / GEO" value={incident.corridor} />
      <Fact label="CARGO AT RISK" value={incident.impact} highlight={isBlocker} />
      <Fact label="TRIP IDENTIFIER" value={incident.trip} />
    </div>
    <div className={styles.incidentFooter}><span>{isBlocker && <AlertTriangle size={12} />}{incident.note}</span>{isBlocker && <Button className={styles.triageButton}>Active in Triage <ArrowRight size={12} /></Button>}</div>
  </article>;
}

function Fact({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return <div><small>{label}</small><span className={highlight ? styles.factHighlight : ""}>{value}</span></div>;
}
