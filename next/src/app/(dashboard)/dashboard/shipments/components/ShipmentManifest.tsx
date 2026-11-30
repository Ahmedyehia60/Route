"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Button,
  Dropdown,
  Modal,
  Table,
  Tag,
  message,
  type MenuProps,
  type TableColumnsType,
} from "antd";
import {
  AlertTriangle,
  ArrowUpRight,
  Clock3,
  Eye,
  MapPin,
  MoreHorizontal,
  Package,
  Phone,
  Printer,
  Route,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import type { Shipment } from "@/domain/shipment";
import styles from "../shipments.module.css";

const shipments: Shipment[] = [
  {
    tracking: "RF-94201-B",
    bol: "BOL #BL-88401",
    shipper: "Cairo Health Store",
    origin: "Cairo Hub · Nasr City",
    consignee: "Nour Ahmed",
    consigneePhone: "+20 100 000 0101",
    destination: "12 Abbas El Akkad St, Nasr City",
    destinationCity: "Cairo",
    destinationLatitude: 30.0614,
    destinationLongitude: 31.3441,
    cargo: "Cold chain · 2–8°C",
    details: "4 specimen totes · 4.5 kg",
    stage: "In transit",
    location: "Ring Road · Maadi exit",
    carrier: "VAN-204 · Omar Hassan",
    sla: "Today, 18:15 EET",
    status: "On track",
    tone: "transit",
    items: [
      {
        sku: "COLD-001",
        name: "Temperature-controlled package",
        quantity: 4,
        weightKg: 4.5,
      },
    ],
    milestones: [
      {
        title: "Shipment created",
        description: "Order confirmed by customer",
        time: "10:15 EET",
        state: "complete",
      },
      {
        title: "Picked up",
        description: "Collected from Cairo Health Store",
        time: "11:05 EET",
        state: "complete",
      },
      {
        title: "Departed Cairo Hub",
        description: "Shipment scanned and loaded to VAN-204",
        time: "12:30 EET",
        state: "complete",
      },
      {
        title: "Out for delivery",
        description: "Driver is approaching the delivery area",
        time: "14:05 EET",
        state: "current",
      },
      {
        title: "Delivered",
        description: "Recipient confirmation pending",
        time: "—",
        state: "pending",
      },
    ],
  },
  {
    tracking: "RF-93910-E",
    bol: "BOL #BL-88290",
    shipper: "Cairo Electronics Store",
    origin: "Cairo Hub · Nasr City",
    consignee: "Karim Mostafa",
    consigneePhone: "+20 100 000 0102",
    destination: "8 El Tahrir St, Dokki",
    destinationCity: "Giza",
    destinationLatitude: 30.0384,
    destinationLongitude: 31.2118,
    cargo: "Fragile · Electronics",
    details: "2 reinforced crates · 42 kg",
    stage: "Staged",
    location: "Cairo Hub · Awaiting dispatch",
    carrier: "Unassigned",
    sla: "Today, 20:30 EET",
    status: "Ready",
    tone: "staged",
    items: [
      {
        sku: "FRAG-001",
        name: "Fragile electronics",
        quantity: 2,
        weightKg: 42,
      },
    ],
    milestones: [
      {
        title: "Shipment created",
        description: "Order confirmed by customer",
        time: "11:20 EET",
        state: "complete",
      },
      {
        title: "Received at hub",
        description: "Scanned at Cairo Hub · Nasr City",
        time: "13:10 EET",
        state: "complete",
      },
      {
        title: "Ready for dispatch",
        description: "Waiting for a driver assignment",
        time: "Now",
        state: "current",
      },
      {
        title: "Out for delivery",
        description: "Driver pickup and delivery",
        time: "—",
        state: "pending",
      },
      {
        title: "Delivered",
        description: "Recipient confirmation",
        time: "—",
        state: "pending",
      },
    ],
  },
  {
    tracking: "RF-93882-C",
    bol: "BOL #BL-88114",
    shipper: "Delta Pharmacy",
    origin: "Alexandria Distribution Point",
    consignee: "Salma Ibrahim",
    consigneePhone: "+20 100 000 0103",
    destination: "21 Mostafa Kamel St, Smouha",
    destinationCity: "Alexandria",
    destinationLatitude: 31.2156,
    destinationLongitude: 29.9553,
    cargo: "Hazmat · Class 3",
    details: "Industrial cleaning material · 3,450 kg",
    stage: "On hold",
    location: "Manual document review",
    carrier: "Pending assignment",
    sla: "Tomorrow, 09:00 EET",
    status: "Review needed",
    tone: "hold",
    items: [
      {
        sku: "HAZ-001",
        name: "Regulated industrial cargo",
        quantity: 6,
        weightKg: 3450,
      },
    ],
    milestones: [
      {
        title: "Shipment created",
        description: "Order received",
        time: "Yesterday, 16:30 EET",
        state: "complete",
      },
      {
        title: "Documents submitted",
        description: "Compliance documents received",
        time: "Today, 08:40 EET",
        state: "complete",
      },
      {
        title: "Manual review",
        description: "Awaiting operations approval",
        time: "Today, 09:05 EET",
        state: "current",
      },
      {
        title: "Dispatch",
        description: "Vehicle assignment after approval",
        time: "—",
        state: "pending",
      },
      {
        title: "Delivered",
        description: "Recipient confirmation",
        time: "—",
        state: "pending",
      },
    ],
  },
  {
    tracking: "RF-93704-D",
    bol: "BOL #BL-87902",
    shipper: "Cairo Secure Goods",
    origin: "New Cairo Fulfillment Point",
    consignee: "Youssef Ali",
    consigneePhone: "+20 100 000 0104",
    destination: "5 Road 233, Maadi",
    destinationCity: "Cairo",
    destinationLatitude: 29.9602,
    destinationLongitude: 31.2768,
    cargo: "Secure · High value",
    details: "3 sealed parcels · 45 kg",
    stage: "Out for delivery",
    location: "Maadi · Road 9",
    carrier: "TRK-108 · Sarah Mostafa",
    sla: "Today, 16:45 EET",
    status: "On time",
    tone: "transit",
    items: [
      {
        sku: "SEC-001",
        name: "Sealed high-value parcel",
        quantity: 3,
        weightKg: 45,
      },
    ],
    milestones: [
      {
        title: "Shipment created",
        description: "Order confirmed",
        time: "09:05 EET",
        state: "complete",
      },
      {
        title: "Picked up",
        description: "Collected from New Cairo Fulfillment Point",
        time: "10:10 EET",
        state: "complete",
      },
      {
        title: "Departed hub",
        description: "Loaded to TRK-108",
        time: "11:00 EET",
        state: "complete",
      },
      {
        title: "Out for delivery",
        description: "Driver is in the destination area",
        time: "14:15 EET",
        state: "current",
      },
      {
        title: "Delivered",
        description: "Recipient confirmation pending",
        time: "—",
        state: "pending",
      },
    ],
  },
  {
    tracking: "RF-93650-M",
    bol: "BOL #BL-87740",
    shipper: "Fresh Basket Online",
    origin: "6th of October Hub",
    consignee: "Malak Hassan",
    consigneePhone: "+20 100 000 0105",
    destination: "18 North 90 St, New Cairo",
    destinationCity: "Cairo",
    destinationLatitude: 30.0131,
    destinationLongitude: 31.4321,
    cargo: "General parcel",
    details: "2 household items · 8 kg",
    stage: "Delivered",
    location: "Delivered · 11:20 EET",
    carrier: "VAN-310 · Ahmed Samir",
    sla: "Completed",
    status: "On time",
    tone: "delivered",
    items: [
      { sku: "GEN-001", name: "General parcel", quantity: 2, weightKg: 8 },
    ],
    milestones: [
      {
        title: "Shipment created",
        description: "Order confirmed",
        time: "Yesterday, 15:10 EET",
        state: "complete",
      },
      {
        title: "Picked up",
        description: "Collected from 6th of October Hub",
        time: "08:10 EET",
        state: "complete",
      },
      {
        title: "Departed hub",
        description: "Loaded to VAN-310",
        time: "09:00 EET",
        state: "complete",
      },
      {
        title: "Out for delivery",
        description: "Driver reached the customer area",
        time: "10:45 EET",
        state: "complete",
      },
      {
        title: "Delivered",
        description: "Delivery confirmed",
        time: "11:20 EET",
        state: "complete",
      },
    ],
  },
];

function TwoLineCell({
  primary,
  secondary,
}: {
  primary: string;
  secondary: string;
}) {
  return (
    <div className={styles.tableCell}>
      <strong>{primary}</strong>
      <span>{secondary}</span>
    </div>
  );
}

export default function ShipmentManifest() {
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(
    null,
  );
  const router = useRouter();
  const [messageApi, messageContextHolder] = message.useMessage();
  const [modalApi, modalContextHolder] = Modal.useModal();

  function canEdit(shipment: Shipment) {
    return shipment.stage === "Staged" || shipment.stage === "On hold";
  }

  function handleMenuAction(key: string, shipment: Shipment) {
    if (key === "details") setSelectedShipment(shipment);
    if (key === "edit")
      messageApi.info(`Edit ${shipment.tracking} · static preview only`);
    if (key === "dispatch") router.push("/dashboard/dispatch");
    if (key === "print")
      messageApi.info(
        `Print label for ${shipment.tracking} · static preview only`,
      );
    if (key === "track") router.push("/dashboard/live-tracking");
    if (key === "reroute")
      messageApi.info(`Reroute ${shipment.tracking} · static preview only`);
    if (key === "exception")
      messageApi.info(
        `Report an exception for ${shipment.tracking} · static preview only`,
      );
    if (key === "cancel") {
      modalApi.confirm({
        title: `Cancel shipment ${shipment.tracking}?`,
        content:
          "Cancellation is shown as a preview and will not change shipment data.",
        okText: "Preview cancellation",
        cancelText: "Keep shipment",
        onOk: () =>
          messageApi.info("Static preview only · shipment was not cancelled"),
      });
    }
  }

  const columns: TableColumnsType<Shipment> = [
    {
      title: "Tracking ID",
      dataIndex: "tracking",
      width: 145,
      render: (_value, row) => (
        <TwoLineCell primary={row.tracking} secondary={row.bol} />
      ),
    },
    {
      title: "Shipper & origin",
      dataIndex: "shipper",
      width: 185,
      render: (_value, row) => (
        <TwoLineCell primary={row.shipper} secondary={row.origin} />
      ),
    },
    {
      title: "Customer & destination",
      dataIndex: "consignee",
      width: 205,
      render: (_value, row) => (
        <TwoLineCell
          primary={row.consignee}
          secondary={`${row.destination}, ${row.destinationCity}`}
        />
      ),
    },
    {
      title: "Cargo",
      dataIndex: "cargo",
      width: 175,
      render: (_value, row) => (
        <div className={styles.tableCell}>
          <Tag className={styles.cargoTag}>{row.cargo}</Tag>
          <span>{row.details}</span>
        </div>
      ),
    },
    {
      title: "Current stage",
      dataIndex: "stage",
      width: 195,
      render: (_value, row) => (
        <div className={styles.tableCell}>
          <Tag className={`${styles.stageTag} ${styles[row.tone]}`}>
            {row.stage}
          </Tag>
          <span>
            <MapPin size={13} /> {row.location}
          </span>
        </div>
      ),
    },
    { title: "Assigned vehicle", dataIndex: "carrier", width: 175 },
    {
      title: "SLA due",
      dataIndex: "sla",
      width: 135,
      render: (_value, row) => (
        <TwoLineCell primary={row.sla} secondary={row.status} />
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 95,
      render: (_value, row) => {
        const items: MenuProps["items"] = [
          {
            key: "details",
            label: "View shipment details",
            icon: <Eye size={14} />,
          },
          {
            key: "edit",
            label: "Edit shipment",
            icon: <Package size={14} />,
            disabled: !canEdit(row),
          },
          {
            key: "dispatch",
            label: "Assign to dispatch",
            icon: <Truck size={14} />,
            disabled: row.stage !== "Staged",
          },
          {
            key: "track",
            label: "Open live tracking",
            icon: <Route size={14} />,
            disabled: row.tone !== "transit",
          },
          {
            key: "reroute",
            label: "Request reroute",
            icon: <ArrowUpRight size={14} />,
            disabled: row.tone !== "transit",
          },
          {
            key: "print",
            label: "Print shipment documents",
            icon: <Printer size={14} />,
          },
          {
            key: "exception",
            label: "Report an exception",
            icon: <AlertTriangle size={14} />,
            disabled: row.tone === "delivered",
          },
          { type: "divider" },
          {
            key: "cancel",
            label: "Cancel shipment",
            icon: <X size={14} />,
            danger: true,
            disabled: !canEdit(row),
          },
        ];
        return (
          <div className={styles.rowActions}>
            <Button
              type="text"
              aria-label={`View ${row.tracking}`}
              icon={<Eye size={17} />}
              onClick={() => setSelectedShipment(row)}
            />
            <Dropdown
              menu={{ items, onClick: ({ key }) => handleMenuAction(key, row) }}
              trigger={["click"]}
              placement="bottomRight"
            >
              <Button
                type="text"
                aria-label={`More actions for ${row.tracking}`}
                icon={<MoreHorizontal size={17} />}
              />
            </Dropdown>
          </div>
        );
      },
    },
  ];

  return (
    <>
      {messageContextHolder}
      {modalContextHolder}
      <section className={styles.tableCard}>
        <div className={styles.tableHeading}>
          <div>
            <h2>Shipment manifest</h2>
            <p>Showing sample shipment records</p>
          </div>
          <span className={styles.tableHint}>Static preview</span>
        </div>
        <Table<Shipment>
          className={styles.shipmentTable}
          columns={columns}
          dataSource={shipments}
          rowKey="tracking"
          size="middle"
          scroll={{ x: 1255 }}
          pagination={{
            pageSize: 5,
            showSizeChanger: true,
            pageSizeOptions: [5, 10, 20],
            showTotal: (total, range) =>
              `Showing ${range[0]}–${range[1]} of ${total} sample shipments`,
          }}
        />
      </section>

      {selectedShipment && (
        <div
          className={styles.detailOverlay}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedShipment(null);
          }}
        >
          <aside
            className={styles.detailDrawer}
            role="dialog"
            aria-modal="true"
            aria-labelledby="shipment-detail-title"
          >
            <header className={styles.drawerHeader}>
              <div>
                <div className={styles.drawerTitleLine}>
                  <h2 id="shipment-detail-title">
                    Shipment #{selectedShipment.tracking}
                  </h2>
                  <Tag
                    className={`${styles.stageTag} ${styles[selectedShipment.tone]}`}
                  >
                    {selectedShipment.stage.toUpperCase()}
                  </Tag>
                </div>
                <span>
                  {selectedShipment.bol} <i>·</i> Created for{" "}
                  {selectedShipment.consignee}
                </span>
              </div>
              <button
                type="button"
                className={styles.drawerClose}
                onClick={() => setSelectedShipment(null)}
                aria-label="Close shipment details"
              >
                <X size={18} />
              </button>
            </header>

            <div className={styles.drawerBody}>
              <section className={styles.drawerSummary}>
                <div>
                  <span>
                    <Truck size={12} /> ASSIGNED VEHICLE
                  </span>
                  <strong>{selectedShipment.carrier}</strong>
                  <small>{selectedShipment.location}</small>
                </div>
                <div>
                  <span>
                    <Clock3 size={12} /> DELIVERY SLA
                  </span>
                  <strong>{selectedShipment.sla}</strong>
                  <small>{selectedShipment.status}</small>
                </div>
              </section>

              <section
                className={styles.routePreview}
                aria-label="Shipment route preview"
              >
                <div className={styles.routePreviewHeading}>
                  <span>
                    <MapPin size={13} /> ROUTE OVERVIEW
                  </span>
                  <b>{selectedShipment.destinationCity}, Egypt</b>
                </div>
                <svg
                  viewBox="0 0 560 150"
                  role="img"
                  aria-label={`Schematic route from ${selectedShipment.origin} to ${selectedShipment.destination}`}
                >
                  <path
                    className={styles.mapRiver}
                    d="M-10 118 C80 94 98 137 170 109 S285 86 340 112 S454 138 570 86"
                  />
                  <path
                    className={styles.mapRoad}
                    d="M-10 35 C75 66 114 25 194 57 S307 104 378 66 S480 22 570 48 M50 -8 C66 45 100 71 118 160 M300 -8 C275 38 312 79 296 160 M480 -8 C451 38 478 82 456 160"
                  />
                  <path
                    className={styles.mapRoute}
                    d="M95 98 C165 78 196 92 251 68 S354 51 433 42"
                  />
                  <circle className={styles.mapOrigin} cx="95" cy="98" r="8" />
                  <circle
                    className={styles.mapDestination}
                    cx="433"
                    cy="42"
                    r="8"
                  />
                  <text x="70" y="128">
                    PICKUP
                  </text>
                  <text x="405" y="27">
                    DELIVERY
                  </text>
                  <text x="222" y="135">
                    EGYPT ROUTE PREVIEW
                  </text>
                </svg>
                <div className={styles.routePreviewCaption}>
                  <span>{selectedShipment.origin}</span>
                  <b>to</b>
                  <span>{selectedShipment.destinationCity}</span>
                </div>
              </section>

              <section className={styles.timelineCard}>
                <div className={styles.drawerSectionHeading}>
                  <div>
                    <span>SHIPMENT PROGRESS</span>
                    <h3>Delivery timeline</h3>
                  </div>
                  <b>
                    {
                      selectedShipment.milestones.filter(
                        (item) => item.state === "complete",
                      ).length
                    }{" "}
                    / {selectedShipment.milestones.length} steps
                  </b>
                </div>
                <div className={styles.timeline}>
                  {selectedShipment.milestones.map((milestone) => (
                    <div
                      className={`${styles.timelineItem} ${styles[`timeline_${milestone.state}`]}`}
                      key={milestone.title}
                    >
                      <i />
                      <div>
                        <span>
                          <strong>{milestone.title}</strong>
                          <time>{milestone.time}</time>
                        </span>
                        <small>{milestone.description}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className={styles.addressGrid}>
                <article className={styles.addressCard}>
                  <span>
                    <MapPin size={12} /> SHIPPER / PICKUP
                  </span>
                  <strong>{selectedShipment.shipper}</strong>
                  <p>{selectedShipment.origin}</p>
                </article>
                <article className={styles.addressCard}>
                  <span>
                    <UserRound size={12} /> CUSTOMER / DELIVERY
                  </span>
                  <strong>{selectedShipment.consignee}</strong>
                  <p>
                    <Phone size={11} /> {selectedShipment.consigneePhone}
                  </p>
                  <p>
                    {selectedShipment.destination},{" "}
                    {selectedShipment.destinationCity}
                  </p>
                  <small>
                    {selectedShipment.destinationLatitude.toFixed(4)},{" "}
                    {selectedShipment.destinationLongitude.toFixed(4)} ·
                    EPSG:4326
                  </small>
                </article>
              </section>

              <section className={styles.cargoCard}>
                <div className={styles.drawerSectionHeading}>
                  <div>
                    <span>CARGO MANIFEST</span>
                    <h3>{selectedShipment.details}</h3>
                  </div>
                  <Package size={17} />
                </div>
                {selectedShipment.items.map((item) => (
                  <div className={styles.cargoLine} key={item.sku}>
                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.sku}</small>
                    </span>
                    <span>{item.quantity} ×</span>
                    <b>{item.weightKg} kg</b>
                  </div>
                ))}
                <div className={styles.cargoFooter}>
                  <span>{selectedShipment.cargo}</span>
                  <span>
                    Total weight{" "}
                    <b>
                      {selectedShipment.items.reduce(
                        (sum, item) => sum + item.weightKg,
                        0,
                      )}{" "}
                      kg
                    </b>
                  </span>
                </div>
              </section>

              <section className={styles.locationNote}>
                <MapPin size={15} />
                <div>
                  <strong>Destination point</strong>
                  <span>
                    Coordinates are stored with the shipment for spatial search
                    and future route calculation.
                  </span>
                </div>
                <span className={styles.locationCoords}>
                  {selectedShipment.destinationLatitude.toFixed(4)},{" "}
                  {selectedShipment.destinationLongitude.toFixed(4)}
                </span>
              </section>
            </div>

            <footer className={styles.drawerFooter}>
              <button
                type="button"
                onClick={() =>
                  messageApi.info("Exception reporting is a static preview")
                }
              >
                <AlertTriangle size={14} /> Report exception
              </button>
              {selectedShipment.tone === "transit" ? (
                <Link href="/dashboard/live-tracking">
                  <Route size={14} /> Open live tracking{" "}
                  <ArrowUpRight size={13} />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={selectedShipment.stage !== "Staged"}
                  onClick={() => handleMenuAction("dispatch", selectedShipment)}
                >
                  <Truck size={14} /> Assign to dispatch
                </button>
              )}
            </footer>
          </aside>
        </div>
      )}
    </>
  );
}
