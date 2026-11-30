"use client";

import { Check, MoreVertical, Search } from "lucide-react";
import { Input } from "antd";
import { orders } from "./dispatch-data";
import styles from "../dispatch.module.css";

export default function UnassignedOrders() {
  return <section className={styles.leftColumn}>
    <div className={styles.poolCard}>
      <div className={styles.poolHead}>
        <div><span className={styles.live}>LIVE LEDGER <i /> Staging Queue</span><h1>Unassigned Pool</h1></div>
        <div className={styles.summary}><span>Selected / Total<strong>4 <small>/ 42 orders</small></strong></span><span>Aggregated Mass<strong>3,120 kg</strong></span><span>Staged Cube<strong>18.4 m3</strong></span></div>
      </div>
      <div className={styles.filters}>
        <Input prefix={<Search size={13} />} placeholder="Search manifest..." aria-label="Search manifests" />
        <button className={styles.filterActive}>All (42)</button><button>Urgent &lt;2h (8)</button><button>Same-Day (24)</button><button>Scheduled (10)</button>
      </div>
    </div>
    <div className={styles.orderList}>
      {orders.map((order, index) => <article className={`${styles.order} ${index < 4 ? styles.orderSelected : ""}`} key={order.id}>
        <div className={styles.orderTitle}>
          <span className={`${styles.checkbox} ${index < 4 ? styles.checked : ""}`}>{index < 4 && <Check size={13} />}</span>
          <strong>#{order.id}</strong><span className={`${styles.badge} ${order.tone === "lime" ? styles.lime : styles.blue}`}>{order.badge}</span><span className={styles.orderType}>{order.type}</span>
          <button className={styles.more} aria-label={`More options for ${order.id}`}><MoreVertical size={15} /></button>
        </div>
        <p className={styles.client}>{order.client}</p>
        <div className={styles.orderDetails}><span><small>PICKUP HUB</small>{order.hub}</span><span><small>DROP CORRIDOR</small>{order.destination}</span><span><small>WEIGHT &amp; CUBE</small>{order.weight}</span><span><small>UNITS</small>{order.units}</span></div>
      </article>)}
    </div>
  </section>;
}
