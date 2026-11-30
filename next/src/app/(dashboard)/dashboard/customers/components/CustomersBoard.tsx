"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Activity, ArrowUpRight, ChevronRight, Clock3, MapPin, Package, Search, Truck, UserRound } from "lucide-react";
import { customers } from "./customer-data";
import styles from "../customers.module.css";

type CustomerFilter = "All customers" | "Active" | "Inactive";
const filters: CustomerFilter[] = ["All customers", "Active", "Inactive"];

export default function CustomersBoard() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<CustomerFilter>("All customers");
  const [selectedId, setSelectedId] = useState(customers[0].id);

  const visibleCustomers = useMemo(() => {
    const search = query.trim().toLowerCase();
    return customers.filter((customer) => {
      const matchesStatus = activeFilter === "All customers" || customer.status === activeFilter;
      const searchable = `${customer.fullName} ${customer.phone} ${customer.email} ${customer.city} ${customer.defaultDeliveryAddress}`.toLowerCase();
      return matchesStatus && searchable.includes(search);
    });
  }, [activeFilter, query]);

  const selected = customers.find((customer) => customer.id === selectedId) ?? customers[0];
  const activeCount = customers.filter((customer) => customer.status === "Active").length;
  const openCount = customers.reduce((sum, customer) => sum + customer.activeShipments, 0);
  const repeatCount = customers.filter((customer) => customer.totalShipments > 1).length;

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <label className={styles.globalSearch}><Search size={15} /><input aria-label="Search customers" placeholder="Search name, phone, or delivery area..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>⌘ K</kbd></label>
        <div className={styles.topActions}><span className={styles.demoTag}><i /> Demo customer data</span><span className={styles.operator}><b>Operations</b><small>Customer directory</small></span><span className={styles.operatorAvatar}>RF</span></div>
      </header>

      <main className={styles.main}>
        <div className={styles.breadcrumb}>Logistics <ChevronRight size={12} /> Customers &amp; recipients</div>
        <section className={styles.pageHeading}>
          <div><span className={styles.eyebrow}>DELIVERY NETWORK / CUSTOMER DIRECTORY</span><h1>Customers &amp; Recipients</h1><p>View the people receiving deliveries, their saved delivery details, and shipment activity.</p></div>
          <span className={styles.demoBadge}>STATIC DESIGN · DEMO DATA</span>
        </section>

        <section className={styles.summaryGrid} aria-label="Customer summary">
          <article className={styles.summaryCard}><span className={styles.summaryIcon}><UserRound size={17} /></span><div><small>CUSTOMERS</small><strong>{customers.length}</strong><span>People in the demo directory</span></div></article>
          <article className={styles.summaryCard}><span className={`${styles.summaryIcon} ${styles.greenIcon}`}><Activity size={17} /></span><div><small>ACTIVE CUSTOMERS</small><strong>{activeCount}</strong><span>Profiles available for selection</span></div></article>
          <article className={styles.summaryCard}><span className={`${styles.summaryIcon} ${styles.blueIcon}`}><Package size={17} /></span><div><small>OPEN SHIPMENTS</small><strong>{openCount}</strong><span>Across the demo directory</span></div></article>
          <article className={styles.summaryCard}><span className={`${styles.summaryIcon} ${styles.amberIcon}`}><Truck size={17} /></span><div><small>REPEAT CUSTOMERS</small><strong>{repeatCount}</strong><span>More than one shipment</span></div></article>
        </section>

        <section className={styles.filterPanel} aria-label="Filter customers">
          <div className={styles.filterHeading}><div><strong>Customer directory</strong><span>{visibleCustomers.length} people shown</span></div><span className={styles.filterHint}><Search size={13} /> Search by name, phone, or address</span></div>
          <div className={styles.filters}>{filters.map((filter) => {
            const count = filter === "All customers" ? customers.length : customers.filter((customer) => customer.status === filter).length;
            return <button key={filter} type="button" className={activeFilter === filter ? styles.filterActive : ""} onClick={() => setActiveFilter(filter)}>{filter}<span>{count}</span></button>;
          })}</div>
        </section>

        <section className={styles.contentGrid}>
          <div className={styles.tableCard}>
            <div className={styles.tableHeading}><div><h2>Customers</h2><span>Fictional profiles for interface preview</span></div><span className={styles.syncLabel}><i /> Recipient directory</span></div>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th>CUSTOMER</th><th>DELIVERY AREA</th><th>SHIPMENTS</th><th>OPEN</th><th>STATUS</th></tr></thead>
                <tbody>
                  {visibleCustomers.map((customer) => <tr key={customer.id} className={selectedId === customer.id ? styles.selectedRow : ""} onClick={() => setSelectedId(customer.id)}>
                    <td><span className={styles.accountName}><i>{customer.fullName.slice(0, 1)}</i><span><strong>{customer.fullName}</strong><small>{customer.phone}</small></span></span></td>
                    <td><strong>{customer.city}</strong><small className={styles.secondaryCell}><MapPin size={11} /> {customer.defaultDeliveryAddress}</small></td>
                    <td><span className={styles.shipmentCount}>{customer.totalShipments}</span></td>
                    <td><span className={styles.shipmentCount}>{customer.activeShipments}</span></td>
                    <td><span className={`${styles.accountStatus} ${customer.status === "Active" ? styles.accountActive : styles.accountInactive}`}><i />{customer.status}</span></td>
                  </tr>)}
                  {visibleCustomers.length === 0 && <tr><td colSpan={5} className={styles.emptyState}>No customers match this search.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          <aside className={styles.detailPanel}>
            <div className={styles.detailTop}><span className={styles.accountAvatar}>{selected.fullName.slice(0, 1)}</span><span className={`${styles.accountStatus} ${selected.status === "Active" ? styles.accountActive : styles.accountInactive}`}><i />{selected.status}</span></div>
            <span className={styles.accountCode}>{selected.code} · CUSTOMER</span>
            <h2>{selected.fullName}</h2>
            <p className={styles.industryLine}>Delivery recipient <span>·</span> {selected.city}</p>

            <div className={styles.contactBlock}><span className={styles.detailLabel}><UserRound size={13} /> CONTACT DETAILS</span><strong>{selected.phone}</strong><a href={`mailto:${selected.email}`}>{selected.email}</a></div>
            <div className={styles.accountMetrics}><div><span>TOTAL SHIPMENTS</span><strong>{selected.totalShipments}</strong></div><div><span>OPEN SHIPMENTS</span><strong>{selected.activeShipments}</strong></div></div>
            <div className={styles.capabilityBlock}><span className={styles.detailLabel}><MapPin size={13} /> DEFAULT DELIVERY ADDRESS</span><p className={styles.defaultAddress}>{selected.defaultDeliveryAddress}, {selected.city}</p></div>

            <div className={styles.recentBlock}>
              <div className={styles.recentHeading}><span>RECENT SHIPMENTS</span><Link href="/dashboard/shipments">View all <ArrowUpRight size={12} /></Link></div>
              {selected.recentShipments.length ? selected.recentShipments.map((shipment) => <div className={styles.shipmentRow} key={shipment.id}><span className={styles.shipmentIcon}><Truck size={13} /></span><span><strong>{shipment.id}</strong><small>Delivery to {selected.city}</small></span><span className={styles.shipmentStatus}><Clock3 size={11} />{shipment.status}</span></div>) : <p className={styles.noShipments}>No open shipments for this customer.</p>}
            </div>
          </aside>
        </section>

        <div className={styles.footerNote}><span>Customer profiles shown are fictional demo data. New recipients are added from the shipment form preview.</span><Link href="/dashboard/shipments">Go to shipments <ArrowUpRight size={12} /></Link></div>
      </main>
    </div>
  );
}
