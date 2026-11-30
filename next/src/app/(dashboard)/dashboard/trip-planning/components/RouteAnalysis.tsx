"use client";

import { Activity, ArrowLeft, ArrowRight, ExternalLink, Flag, Gauge, Minus, Plus } from "lucide-react";
import { Button } from "antd";
import { mapPoints } from "./trip-data";
import styles from "../trip-planning.module.css";

export default function RouteAnalysis() {
  return <section className={styles.routeColumn}>
    <RouteMap />
    <section className={styles.elevationCard}>
      <div className={styles.panelHeading}><h2><Activity size={14} /> Route Elevation &amp;<br />Congestion Index</h2><div><span><i /> Optimal Flow (&gt;45 km/h)</span><span><i /> Congested Sector<br />(OmniCorp Access)</span></div></div>
      <div className={styles.chart}><svg viewBox="0 0 620 100" preserveAspectRatio="none" aria-label="Route elevation and congestion line"><path className={styles.chartFill} d="M0 75 Q60 58 120 72 T240 50 T340 31 T450 44 T540 38 T620 68 L620 100 L0 100Z" /><path className={styles.chartLine} d="M0 75 Q60 58 120 72 T240 50 T340 31 T450 44 T540 38 T620 68" /><path className={styles.chartAlert} d="M340 20 L340 90" /></svg><span className={styles.slowdown}>Summit / Tunnel Slowdown</span><small>Depot (18m elev.)</small><small>Loop Finish (18m elev.)</small></div>
    </section>
    <section className={styles.turnCard}><div className={styles.turnHeading}><h2><Flag size={13} /> Turn-by-Turn Segment Preview</h2><span>Total 26 Maneuvers</span></div><div className={styles.turns}><div><ArrowRight size={13} /><span><b>Route 93 North Entry</b><small>In 4.2 km - Keep right</small></span></div><div><ArrowLeft size={13} /><span><b>Biotech Expressway</b><small>Stay left for 6.8 km</small></span></div><div><ArrowRight size={13} /><span><b>Terminal Ramp B</b><small>Ramp entrance shortly</small></span></div></div></section>
    <section className={styles.optimization}><div className={styles.optimIcon}><Activity size={22} /></div><div className={styles.optimCopy}><div className={styles.optimLabels}><b>OPTIMIZATION GAIN</b><span>High Confidence<br /><strong>99.2%</strong></span></div><h2>Optimized vs Baseline: -14.2 km saved</h2><p>Reduces battery draw by ~23% (approx. 18 kWh) and saves 38 operational minutes over standard sequential ordering.</p></div><div className={styles.optimActions}><Button size="small">Audit Variations</Button><Button size="small" className={styles.lockButton}>Lock Sequence</Button></div></section>
  </section>;
}

function RouteMap() {
  return <div className={styles.mapPanel}>
    <div className={styles.mapTools}><div><i /> LIVE VECTOR TELEMETRY</div><span>Simulated Engine: High Congestion Avoidance</span><button aria-label="Zoom in"><Plus size={13} /></button><button aria-label="Zoom out"><Minus size={13} /></button><button aria-label="Map settings"><Gauge size={13} /></button></div>
    <div className={styles.mapCanvas}>
      <div className={styles.mapLabels}><span>Arlington</span><span>Medford</span><span>Everett</span><span>Cambridge</span><span>Somerville</span><span>Boston</span><span>Brookline</span><span>Winthrop</span></div>
      <svg className={styles.routeSvg} viewBox="0 0 500 430" role="img" aria-label="Static route map with eight stops">
        <path className={styles.road} d="M20 90 L470 110 M0 155 L480 175 M15 225 L490 215 M0 300 L475 285 M45 365 L440 345 M85 25 L110 400 M180 0 L195 430 M280 10 L270 415 M375 0 L350 430 M450 30 L405 390" />
        <path className={styles.minorRoad} d="M0 125 L500 325 M20 350 L470 80 M70 15 L430 400 M10 260 L480 130 M130 0 L370 430 M0 195 L490 245" />
        <path className={styles.geofence} d="M82 286 Q100 175 202 170 Q318 178 414 318 Q359 390 245 375 Q135 371 82 286Z" />
        <path className={styles.routeGlow} d="M116 279 Q147 236 192 204 Q229 191 265 217 Q303 228 337 254 Q378 279 405 321 Q366 342 329 365 Q269 384 224 355 Q158 335 116 279Z" />
        <path className={styles.routeLine} d="M116 279 Q147 236 192 204 Q229 191 265 217 Q303 228 337 254 Q378 279 405 321 Q366 342 329 365 Q269 384 224 355 Q158 335 116 279Z" />
        {mapPoints.map(([x, y], index) => <g key={index}><circle cx={x} cy={y} r="9" className={index === 1 ? styles.activePoint : styles.routePoint} /><text x={x} y={y + 3} textAnchor="middle">{index + 1}</text></g>)}
        <circle cx="116" cy="279" r="5" className={styles.depotPoint} />
      </svg>
      <div className={styles.focusCard}><span>SELECTED NODE #1 FOCUS <b>Bio-Security High</b></span><strong>Apex BioLabs Clinical Hub</strong><div><small>EST. ARRIVAL</small><small>GEOFENCE RADIUS</small></div><p><b>09:15 AM (On Schedule)</b><b>250 meters (Auto-Dock)</b></p><footer>Next leg to OmniCorp: 4.8 km (14 min) <button>Edit Hub Settings <ExternalLink size={10} /></button></footer></div>
    </div>
  </div>;
}
