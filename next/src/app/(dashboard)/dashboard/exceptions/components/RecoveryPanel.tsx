import { Activity, AlertTriangle, ArrowDownUp, CheckCircle2, Phone, Radio, Zap } from "lucide-react";
import { Button } from "antd";
import styles from "../exceptions.module.css";

export default function RecoveryPanel() {
  return <aside className={styles.detailPanel}>
    <div className={styles.detailScroll}>
      <div className={styles.priorityLine}><span><i /> PRIORITY TRIAGE ACTIVE</span><b>VAN-112 · TR-8849</b></div>
      <h2>Engine Transmission Failure</h2>
      <p className={styles.detailDescription}>Vehicle immobilized on shoulder of I-880 Northbound near exit 23 (Marina Blvd). Cargo secure, hazards active.</p>
      <div className={styles.incidentMap}>
        <div className={styles.mapCoord}><i /> 37.7126° N, 122.1538° W</div>
        <svg viewBox="0 0 400 170" preserveAspectRatio="none" role="img" aria-label="Static incident location map">
          <path d="M-5 130 Q80 20 160 80 T410 30 M-20 50 Q80 145 180 55 T420 125 M50 -10 Q90 55 55 190 M250 -10 Q220 70 300 180" />
          <path className={styles.mapRoad} d="M10 150 Q100 20 210 75 T400 38" />
          <circle cx="215" cy="78" r="8" /><circle className={styles.mapHalo} cx="215" cy="78" r="19" />
        </svg>
        <div className={styles.backupUnit}><i /> Backup VAN-209 en route: 2.4 mi (8 min) <b>Speed: 0 mph</b></div>
      </div>
      <div className={styles.driverContact}><span className={styles.driverAvatar}>MR</span><div><strong>Mateo Rossi</strong><small>Fleet Cell: +1 (510) 555-0192</small></div><Button icon={<Phone size={12} />}>Call Driver</Button></div>
      <section className={styles.protocol}>
        <h3>OPERATIONAL SAFETY &amp; TRANSFER PROTOCOL</h3>
        <ProtocolStep state="done" title="Step 1: Driver Safety Verified" text="Driver off freeway lanes behind guard rail. Flares deployed." />
        <ProtocolStep state="done" title="Step 2: Roadside Tow Service Dispatched" text="Heavy Tow #BayTow-88 assigned. ETA: 24 mins." />
        <ProtocolStep state="active" title="Step 3: Transfer Cargo to Backup Unit" text="Requires supervisor trigger for automated cargo manifest swap." badge="PENDING APPROVAL" />
        <ProtocolStep state="pending" title="Step 4: Automated Customer Re-notification" text="Updates SMS/Webhook ETA for 14 consignees (+15 min delta)." />
      </section>
      <section className={styles.aiSolutions}>
        <div className={styles.aiTitle}><div><small>AI RECOVERY ENGINE</small><h3>Recovery Solutions</h3></div><b>Optimized for SLA<br />Preservation</b></div>
        <article className={styles.recommended}><div><span>OPTION A · RECOMMENDED</span><b>98% Success Prob.</b><i /></div><h4>Dispatch Backup Unit (VAN-209, Alex Wong)</h4><p>Intermodal rendezvous point at Marina Shell Bay (0.3 mi off freeway). Full ramp pallet transfer of 14 shipments.</p><footer><b><CheckCircle2 size={11} /> 13 of 14 Orders Keep SLA</b><b><Activity size={11} /> Total Delay: +15 min</b></footer></article>
        <article className={styles.secondary}><div><span>OPTION B · SECONDARY</span><b>64% SLA Retention</b></div><h4>Split Cargo between Active Trips #TR-8851 &amp; #TR-8842</h4><p>Diverts two passing mid-route vans. Increases cumulative route deviation by 42 total miles across fleet.</p></article>
      </section>
      <section className={styles.diagnostics}>
        <h3><Activity size={12} /> DIAGNOSTICS SNAPSHOT <b>OBD-II Code: P0700-TC</b></h3>
        <div><span>Fuel Level<strong>68%</strong></span><span>Temp<strong className={styles.tempHigh}>242°F (High)</strong></span><span>Cargo Temp<strong>38°F (Nominal)</strong></span></div>
      </section>
    </div>
    <div className={styles.recoveryActions}><Button className={styles.executeButton} icon={<Zap size={13} />}>Execute Automated Recovery Protocol</Button><Button icon={<ArrowDownUp size={12} />}>Manual Override</Button><Button icon={<Radio size={12} />}>Driver Comms Rail</Button></div>
  </aside>;
}

function ProtocolStep({ state, title, text, badge }: { state: "done" | "active" | "pending"; title: string; text: string; badge?: string }) {
  const stepClass = state === "done" ? styles.stepdone : state === "active" ? styles.stepactive : styles.steppending;
  return <div className={`${styles.protocolStep} ${stepClass}`}>
    <span>{state === "done" ? <CheckCircle2 size={13} /> : state === "active" ? <AlertTriangle size={13} /> : <span />}</span>
    <div><strong>{title}</strong>{badge && <b>{badge}</b>}<p>{text}</p></div>
  </div>;
}
