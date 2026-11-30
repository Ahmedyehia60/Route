import styles from "../exceptions.module.css";

export default function IncidentFlowChart() {
  return <section className={styles.flowCard}>
    <div className={styles.flowTitle}><div><small>NETWORK INTAKE VS. DISPATCH RESOLUTION</small><h2>Hourly Exception Flow</h2></div><div className={styles.legend}><span><i /> Incoming Incidents</span><span><i /> Resolved Recoveries</span></div></div>
    <div className={styles.chart}>
      <svg viewBox="0 0 640 130" preserveAspectRatio="none" role="img" aria-label="Hourly incident and recovery flow chart">
        <path className={styles.chartGrid} d="M0 25H640 M0 65H640 M0 105H640" />
        <path className={styles.incomingLine} d="M0 64 C65 68 75 59 132 66 S220 48 280 55 S370 70 425 64 S520 20 565 39 S610 60 640 55" />
        <path className={styles.resolvedLine} d="M0 105 C50 94 90 84 130 78 S210 70 260 63 S355 50 410 47 S500 40 550 36 S610 31 640 24" />
        <circle cx="640" cy="24" r="4" className={styles.chartDot} />
      </svg>
      <div className={styles.chartTimes}><span>08:00 Shift Start</span><span>10:00</span><span>12:00 Midday Peak</span><span>14:00 (Current)</span></div>
    </div>
  </section>;
}
