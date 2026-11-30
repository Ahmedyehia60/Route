"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BatteryCharging,
  Box,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock3,
  MapPin,
  Search,
  Truck,
  UserRound,
  Wrench,
  Zap,
} from "lucide-react";
import {
  fleetVehicles,
  type FleetVehicle,
  type VehicleStatus,
} from "./fleet-data";
import styles from "../fleet-drivers.module.css";

const filters: ("All vehicles" | VehicleStatus)[] = [
  "All vehicles",
  "On route",
  "Available",
  "At hub",
  "Charging",
  "Maintenance",
];

function statusClass(status: VehicleStatus) {
  switch (status) {
    case "On route":
      return styles.statusRoute;
    case "Available":
      return styles.statusAvailable;
    case "At hub":
      return styles.statusHub;
    case "Charging":
      return styles.statusCharging;
    case "Maintenance":
      return styles.statusMaintenance;
  }
}

function VehicleCard({
  vehicle,
  selected,
  onSelect,
}: {
  vehicle: FleetVehicle;
  selected: boolean;
  onSelect: () => void;
}) {
  const loadPercent = Math.round((vehicle.loadKg / vehicle.capacityKg) * 100);

  return (
    <button
      type="button"
      className={`${styles.vehicleCard} ${selected ? styles.vehicleSelected : ""}`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <div className={styles.vehicleCardTop}>
        <span className={styles.vehicleIcon}>
          <Truck size={19} />
        </span>
        <div className={styles.vehicleIdentity}>
          <strong>{vehicle.id}</strong>
          <span>{vehicle.type}</span>
        </div>
        <span
          className={`${styles.statusBadge} ${statusClass(vehicle.status)}`}
        >
          <i />
          {vehicle.status}
        </span>
      </div>

      <div className={styles.vehicleRoute}>
        <MapPin size={13} />
        <span>{vehicle.location}</span>
        <b>{vehicle.route}</b>
      </div>

      <div className={styles.vehicleMetrics}>
        <span>
          <UserRound size={13} /> {vehicle.driver}
        </span>
        <span>
          <Box size={13} /> {vehicle.loadKg.toLocaleString()} /{" "}
          {vehicle.capacityKg.toLocaleString()} kg
        </span>
        <span>
          <Clock3 size={13} /> Updated {vehicle.lastUpdate}
        </span>
      </div>

      <div className={styles.loadTrack} aria-label={`Load ${loadPercent}%`}>
        <i style={{ width: `${loadPercent}%` }} />
      </div>
    </button>
  );
}

export default function FleetDriversBoard() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All vehicles");
  const [selectedId, setSelectedId] = useState(fleetVehicles[0].id);

  const visibleVehicles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return fleetVehicles.filter((vehicle) => {
      const matchesFilter =
        activeFilter === "All vehicles" || vehicle.status === activeFilter;
      const searchable =
        `${vehicle.id} ${vehicle.type} ${vehicle.driver} ${vehicle.location} ${vehicle.plate}`.toLowerCase();
      return matchesFilter && searchable.includes(normalizedQuery);
    });
  }, [activeFilter, query]);

  const selectedVehicle =
    fleetVehicles.find((vehicle) => vehicle.id === selectedId) ??
    fleetVehicles[0];
  const activeCount = fleetVehicles.filter(
    (vehicle) =>
      vehicle.status === "On route" ||
      vehicle.status === "At hub" ||
      vehicle.status === "Charging",
  ).length;
  const availableCount = fleetVehicles.filter(
    (vehicle) => vehicle.status === "Available",
  ).length;
  const maintenanceCount = fleetVehicles.filter(
    (vehicle) => vehicle.status === "Maintenance",
  ).length;
  const loadPercent = Math.round(
    (selectedVehicle.loadKg / selectedVehicle.capacityKg) * 100,
  );

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <label className={styles.globalSearch}>
          <Search size={15} />
          <input
            aria-label="Search fleet"
            placeholder="Search vehicle, driver, or location..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </label>
        <div className={styles.topActions}>
          <span className={styles.demoTag}>
            <i /> Demo fleet data
          </span>
          <span className={styles.operator}>
            <b>Operations</b>
            <small>Fleet control</small>
          </span>
          <span className={styles.operatorAvatar}>RF</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.breadcrumb}>
          Fleet &amp; Resources <ChevronRight size={12} /> Equipment &amp;
          Vehicles <ChevronRight size={12} /> <b>Fleet &amp; Drivers</b>
        </div>

        <section className={styles.pageHeading}>
          <div>
            <span className={styles.eyebrow}>
              FLEET OPERATIONS / ASSET DIRECTORY
            </span>
            <h1>Fleet &amp; Drivers</h1>
            <p>
              Review vehicle availability, assignments, capacity, and
              maintenance across your delivery network.
            </p>
          </div>
          <Link className={styles.dispatchLink} href="/dashboard/dispatch">
            <Truck size={15} /> Open dispatch board
          </Link>
        </section>

        <section className={styles.summaryGrid} aria-label="Fleet summary">
          <article className={styles.summaryCard}>
            <span className={styles.summaryIcon}>
              <Truck size={17} />
            </span>
            <div>
              <small>TOTAL VEHICLES</small>
              <strong>{fleetVehicles.length}</strong>
              <span>Across the demo fleet</span>
            </div>
          </article>
          <article className={styles.summaryCard}>
            <span className={`${styles.summaryIcon} ${styles.greenIcon}`}>
              <Activity size={17} />
            </span>
            <div>
              <small>IN OPERATION</small>
              <strong>{activeCount}</strong>
              <span>On route, at hub, or charging</span>
            </div>
          </article>
          <article className={styles.summaryCard}>
            <span className={`${styles.summaryIcon} ${styles.blueIcon}`}>
              <CheckCircle2 size={17} />
            </span>
            <div>
              <small>AVAILABLE</small>
              <strong>{availableCount}</strong>
              <span>Ready for dispatch</span>
            </div>
          </article>
          <article className={styles.summaryCard}>
            <span className={`${styles.summaryIcon} ${styles.amberIcon}`}>
              <CircleAlert size={17} />
            </span>
            <div>
              <small>NEEDS ATTENTION</small>
              <strong>{maintenanceCount}</strong>
              <span>Maintenance or service issue</span>
            </div>
          </article>
        </section>

        <section className={styles.filterPanel} aria-label="Filter fleet">
          <div className={styles.filterHeading}>
            <div>
              <strong>Vehicle directory</strong>
              <span>{visibleVehicles.length} vehicles shown</span>
            </div>
            <span className={styles.filterHint}>
              <Search size={13} /> Search by ID, driver, or location
            </span>
          </div>
          <div className={styles.filters}>
            {filters.map((filter) => {
              const count =
                filter === "All vehicles"
                  ? fleetVehicles.length
                  : fleetVehicles.filter((vehicle) => vehicle.status === filter)
                      .length;
              return (
                <button
                  key={filter}
                  type="button"
                  className={activeFilter === filter ? styles.filterActive : ""}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className={styles.contentGrid}>
          <div className={styles.vehicleList}>
            {visibleVehicles.length ? (
              visibleVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  selected={selectedId === vehicle.id}
                  onSelect={() => setSelectedId(vehicle.id)}
                />
              ))
            ) : (
              <div className={styles.emptyState}>
                No vehicles match this search.
              </div>
            )}
          </div>

          <aside className={styles.detailPanel}>
            <div className={styles.detailHeader}>
              <span className={styles.vehicleIcon}>
                <Truck size={19} />
              </span>
              <div>
                <small>SELECTED VEHICLE</small>
                <h2>{selectedVehicle.id}</h2>
              </div>
              <span
                className={`${styles.statusBadge} ${statusClass(selectedVehicle.status)}`}
              >
                <i />
                {selectedVehicle.status}
              </span>
            </div>

            <p className={styles.vehicleType}>
              {selectedVehicle.type} <span>·</span> {selectedVehicle.plate}
            </p>

            <div className={styles.detailBlock}>
              <span className={styles.detailLabel}>
                <UserRound size={13} /> ASSIGNED DRIVER
              </span>
              <strong>{selectedVehicle.driver}</strong>
            </div>
            <div className={styles.detailBlock}>
              <span className={styles.detailLabel}>
                <MapPin size={13} /> CURRENT LOCATION
              </span>
              <strong>{selectedVehicle.location}</strong>
              <small>{selectedVehicle.route}</small>
            </div>

            <div className={styles.loadHeader}>
              <span>
                <Box size={13} /> Cargo load
              </span>
              <b>{loadPercent}%</b>
            </div>
            <div className={styles.loadTrack}>
              <i style={{ width: `${loadPercent}%` }} />
            </div>
            <p className={styles.loadCaption}>
              {selectedVehicle.loadKg.toLocaleString()} kg of{" "}
              {selectedVehicle.capacityKg.toLocaleString()} kg capacity
            </p>

            {selectedVehicle.batteryPercent !== undefined && (
              <div className={styles.batteryCard}>
                <BatteryCharging size={16} />
                <div>
                  <small>BATTERY CHARGE</small>
                  <strong>{selectedVehicle.batteryPercent}%</strong>
                </div>
                <Zap size={15} />
              </div>
            )}

            <div className={styles.serviceCard}>
              <CalendarClock size={16} />
              <div>
                <small>NEXT SCHEDULED SERVICE</small>
                <strong>
                  {selectedVehicle.nextServiceKm
                    ? `Due in ${selectedVehicle.nextServiceKm.toLocaleString()} km`
                    : "Service required"}
                </strong>
              </div>
              <Wrench size={15} />
            </div>

            <div className={styles.detailFooter}>
              Last update <b>{selectedVehicle.lastUpdate}</b>
            </div>
            <div className={styles.detailActions}>
              <Link href="/dashboard/live-tracking">View live tracking</Link>
              <Link href="/dashboard/dispatch">Assign trip</Link>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
