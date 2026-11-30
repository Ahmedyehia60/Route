"use client";

import { AlertTriangle, CircleDot, Crosshair, Layers, MapPin, Minus, Plus, Zap } from "lucide-react";
import styles from "../live-tracking.module.css";

export default function FleetMap() {
  return <section className={styles.map} aria-label="Live fleet map">
    <div className={styles.mapTabs}><button className={styles.tabActive}><Layers size={12} /> Traffic Layer</button><button><AlertTriangle size={12} /> Weather Alerts</button><button><MapPin size={12} /> Geofences</button><button><Zap size={12} /> EV Stations</button><button><CircleDot size={12} /> Active Clusters</button></div>
    <div className={styles.mapGrid}>
      <div className={styles.mapLabels}><span>CAMBRIDGE</span><span>SOMERVILLE</span><span>CHARLESTOWN</span><span>BACK BAY</span><b>BOSTON</b><span>ROXBURY</span><span>BROOKLINE</span><span>SEAPORT</span></div>
      <svg className={styles.mapSvg} viewBox="0 0 820 580" role="img" aria-label="Static map showing fleet locations and routes">
        <path className={styles.arterial} d="M-30 130 Q130 178 255 205 T520 252 T860 210 M-40 370 Q120 320 275 345 T580 385 T850 345 M70 -20 Q120 140 240 250 T330 600 M450 -20 Q420 140 480 280 T500 600 M680 -20 Q620 140 590 300 T720 600" />
        <path className={styles.street} d="M0 70L820 470M10 500L790 80M0 270L820 285M110 0L220 580M330 0L410 580M560 0L650 580M770 0L700 580M50 0L760 580M0 185L800 410M80 580L800 150" />
        <path className={styles.boundary} d="M30 220 Q140 70 310 95 Q460 90 565 170 Q700 205 760 330 Q700 460 545 490 Q390 540 240 465 Q90 400 30 220Z" />
        <path className={styles.routeDim} d="M180 455 Q225 370 275 315 T390 238 T500 260 T640 185" />
        <path className={styles.routeLine} d="M180 455 Q225 370 275 315 T390 238 T500 260 T640 185" />
        <path className={styles.routeLineAlt} d="M275 315 Q312 380 395 410 T570 380" /><path className={styles.alertRoute} d="M-10 180 Q100 210 206 205" />
        <g className={styles.node}><circle cx="275" cy="315" r="13" /><circle cx="275" cy="315" r="5" /></g><g className={styles.node}><circle cx="390" cy="238" r="11" /><circle cx="390" cy="238" r="4" /></g><g className={styles.node}><circle cx="500" cy="260" r="16" /><circle cx="500" cy="260" r="6" /></g>
        <circle className={styles.vehiclePin} cx="180" cy="455" r="7" /><circle className={styles.vehiclePin} cx="640" cy="185" r="6" /><circle className={styles.clusterPin} cx="570" cy="380" r="7" />
        <rect x="187" y="442" width="55" height="16" rx="3" className={styles.mapTag} /><text x="194" y="453">VAN-204</text><rect x="646" y="173" width="54" height="16" rx="3" className={styles.mapTag} /><text x="652" y="184">TRK-104</text>
        <circle className={styles.hub} cx="330" cy="365" r="8" /><circle className={styles.hubHalo} cx="330" cy="365" r="17" />
      </svg>
      <div className={styles.mapTools}><button aria-label="Zoom in"><Plus size={14} /></button><button aria-label="Zoom out"><Minus size={14} /></button><button aria-label="Center map"><Crosshair size={14} /></button><button aria-label="Map layers"><Layers size={14} /></button></div>
      <div className={styles.lockedVehicle}><MapPin size={12} /> LOCKED: VAN-204 (42.3749 N, 71.1094 W) <button><Plus size={13} /></button><button><Minus size={13} /></button><button><Crosshair size={13} /></button></div>
    </div>
  </section>;
}
