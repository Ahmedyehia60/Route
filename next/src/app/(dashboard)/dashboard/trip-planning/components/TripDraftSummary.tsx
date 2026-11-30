"use client";

import type { ReactNode } from "react";
import {
  ArrowDownUp,
  Clock3,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { Button, Progress } from "antd";
import styles from "../trip-planning.module.css";

export default function TripDraftSummary() {
  return (
    <section className={styles.draftCard}>
      <div className={styles.draftTop}>
        <div>
          <div className={styles.draftLabels}>
            <span>DRAFT MODE</span>
            <b>MULTI-DROP LOOP</b>
            <small>REV #3.4</small>
          </div>
          <h1>
            Trip Draft #TP-9041{" "}
            <small>
              North Metro
              <br />
              Consolidated Loop
            </small>
          </h1>
        </div>
        <div className={styles.routeActions}>
          <Button className={styles.aiButton} icon={<Sparkles size={13} />}>
            Auto-Sequence (AI Optimized)
          </Button>
          <Button icon={<ArrowDownUp size={13} />}>Reverse</Button>
          <Button icon={<ShieldCheck size={13} />}>Avoid Tolls/Bridges</Button>
          <Button
            className={styles.commitButton}
            icon={<Navigation size={13} />}
          >
            Commit &amp; Dispatch
          </Button>
        </div>
      </div>
      <div className={styles.statsRow}>
        <Stat
          icon={<Truck size={14} />}
          label="ASSIGNED UNIT"
          value="Ford E-Transit - VAN-204"
          note="Marcus Vance (Tier 1)"
        />
        <Stat
          icon={<MapPin size={14} />}
          label="WAYPOINTS"
          value="8 Stops"
          note="100% Geofenced"
        />
        <Stat
          icon={<ArrowDownUp size={14} />}
          label="EST. ROUTE DISTANCE"
          value="46.2 km"
          note="Target speed: 38 km/h"
        />
        <Stat
          icon={<Clock3 size={14} />}
          label="EST. SHIFT WINDOW"
          value="3h 45m"
          note="Depart 08:30 - Return 12:15"
        />
        <div className={styles.payloadStat}>
          <span>
            PAYLOAD CAPACITY <b>70%</b>
          </span>
          <strong>840 kg</strong>
          <Progress
            percent={70}
            showInfo={false}
            strokeColor="#a8dc4b"
            railColor="#e6ede7"
            size="small"
          />
        </div>
      </div>
    </section>
  );
}

function Stat({
  icon,
  label,
  value,
  note,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className={styles.stat}>
      <span>{icon}</span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
        <em>{note}</em>
      </div>
    </div>
  );
}
