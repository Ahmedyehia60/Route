"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Box,
  Check,
  ChevronDown,
  MapPin,
  Plus,
  Snowflake,
  UserRound,
  X,
} from "lucide-react";
import { customers as demoCustomers } from "../../../customers/components/customer-data";
import styles from "./new-shipment.module.css";

type CustomerOption = {
  id: number;
  code: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  defaultDeliveryAddress: string;
};
type ShipmentItem = { id: number; product: string; quantity: string };

const initialCustomers: CustomerOption[] = demoCustomers
  .filter((customer) => customer.status === "Active")
  .map((customer) => ({
    id: customer.id,
    code: customer.code,
    fullName: customer.fullName,
    phone: customer.phone,
    email: customer.email,
    city: customer.city,
    defaultDeliveryAddress: customer.defaultDeliveryAddress,
  }));

const products = [
  { sku: "GEN-001", name: "General parcel" },
  { sku: "COLD-001", name: "Cold-chain package" },
  { sku: "FRAG-001", name: "Fragile electronics" },
  { sku: "HAZ-001", name: "Hazmat cargo" },
];

export default function NewShipmentDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [selectedCustomerId, setSelectedCustomerId] = useState(
    initialCustomers[0].id,
  );
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCustomerPhone, setNewCustomerPhone] = useState("");
  const [newCustomerEmail, setNewCustomerEmail] = useState("");
  const [newCustomerCity, setNewCustomerCity] = useState("");
  const [newCustomerAddress, setNewCustomerAddress] = useState("");
  const [shipperName, setShipperName] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [recipientName, setRecipientName] = useState(
    initialCustomers[0].fullName,
  );
  const [recipientPhone, setRecipientPhone] = useState(
    initialCustomers[0].phone,
  );
  const [destinationCity, setDestinationCity] = useState(
    initialCustomers[0].city,
  );
  const [destinationAddress, setDestinationAddress] = useState(
    initialCustomers[0].defaultDeliveryAddress,
  );
  const [shipmentItems, setShipmentItems] = useState<ShipmentItem[]>([
    { id: 1, product: "", quantity: "1" },
  ]);
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  const selectedCustomer =
    customers.find((customer) => customer.id === selectedCustomerId) ??
    customers[0];
  const selectedProductNames = useMemo(
    () =>
      shipmentItems
        .map(
          (item) =>
            products.find((product) => product.sku === item.product)?.name,
        )
        .filter(Boolean),
    [shipmentItems],
  );

  if (!open) return null;

  function chooseCustomer(id: number) {
    const customer = customers.find((item) => item.id === id);
    if (!customer) return;
    setSelectedCustomerId(id);
    setRecipientName(customer.fullName);
    setRecipientPhone(customer.phone);
    setDestinationCity(customer.city);
    setDestinationAddress(customer.defaultDeliveryAddress);
    setPreviewSubmitted(false);
  }

  function addCustomer() {
    if (!newCustomerName.trim() || !newCustomerPhone.trim()) return;
    const id = Math.max(0, ...customers.map((customer) => customer.id)) + 1;
    const customer: CustomerOption = {
      id,
      code: `CUS-${String(id).padStart(3, "0")}`,
      fullName: newCustomerName.trim(),
      phone: newCustomerPhone.trim(),
      email: newCustomerEmail.trim(),
      city: newCustomerCity.trim(),
      defaultDeliveryAddress: newCustomerAddress.trim(),
    };
    setCustomers((current) => [...current, customer]);
    setSelectedCustomerId(id);
    setRecipientName(customer.fullName);
    setRecipientPhone(customer.phone);
    setDestinationCity(customer.city);
    setDestinationAddress(customer.defaultDeliveryAddress);
    setShowAddCustomer(false);
    setNewCustomerName("");
    setNewCustomerPhone("");
    setNewCustomerEmail("");
    setNewCustomerCity("");
    setNewCustomerAddress("");
  }

  function updateItem(id: number, key: "product" | "quantity", value: string) {
    setShipmentItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [key]: value } : item,
      ),
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewSubmitted(true);
  }

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-shipment-title"
      >
        <header className={styles.modalHeader}>
          <div className={styles.modalTitleIcon}>
            <Box size={19} />
          </div>
          <div className={styles.modalTitleText}>
            <span>SHIPMENT INTAKE / NEW RECORD</span>
            <h2 id="new-shipment-title">Create a shipment</h2>
            <p>Enter the recipient, pickup, destination, and cargo details.</p>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close new shipment dialog"
          >
            <X size={19} />
          </button>
        </header>

        <form className={styles.modalForm} onSubmit={handleSubmit}>
          <div className={styles.formColumns}>
            <div className={styles.formMain}>
              <section className={styles.formSection}>
                <div className={styles.sectionHeading}>
                  <span>01</span>
                  <div>
                    <h3>Customer / recipient</h3>
                    <p>
                      Select the person receiving the order, or add a new
                      recipient to this preview.
                    </p>
                  </div>
                </div>
                <div className={styles.fieldGrid}>
                  <label className={`${styles.field} ${styles.fieldWide}`}>
                    <span>
                      Customer <b>*</b>
                    </span>
                    <div className={styles.selectWrap}>
                      <select
                        required
                        value={selectedCustomerId}
                        onChange={(event) =>
                          chooseCustomer(Number(event.target.value))
                        }
                      >
                        {customers.map((customer) => (
                          <option key={customer.id} value={customer.id}>
                            {customer.fullName} · {customer.phone}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={15} />
                    </div>
                  </label>
                  <div
                    className={`${styles.selectedCustomer} ${styles.fieldWide}`}
                  >
                    <UserRound size={15} />
                    <span>
                      <strong>{selectedCustomer.fullName}</strong>
                      <small>
                        {selectedCustomer.phone}
                        {selectedCustomer.email
                          ? ` · ${selectedCustomer.email}`
                          : ""}
                      </small>
                    </span>
                    <Check size={15} />
                  </div>
                  {!showAddCustomer ? (
                    <button
                      type="button"
                      className={`${styles.addCustomerButton} ${styles.fieldWide}`}
                      onClick={() => setShowAddCustomer(true)}
                    >
                      <Plus size={14} /> Add a new customer
                    </button>
                  ) : (
                    <div
                      className={`${styles.newCustomerPanel} ${styles.fieldWide}`}
                    >
                      <div className={styles.inlinePanelHeading}>
                        <strong>New recipient · preview only</strong>
                        <button
                          type="button"
                          onClick={() => setShowAddCustomer(false)}
                          aria-label="Cancel adding customer"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <div className={styles.fieldGrid}>
                        <label className={styles.field}>
                          <span>
                            Full name <b>*</b>
                          </span>
                          <input
                            required
                            value={newCustomerName}
                            onChange={(event) =>
                              setNewCustomerName(event.target.value)
                            }
                            placeholder="Customer name"
                          />
                        </label>
                        <label className={styles.field}>
                          <span>
                            Phone number <b>*</b>
                          </span>
                          <input
                            required
                            value={newCustomerPhone}
                            onChange={(event) =>
                              setNewCustomerPhone(event.target.value)
                            }
                            placeholder="+20 ..."
                          />
                        </label>
                        <label className={styles.field}>
                          <span>Email</span>
                          <input
                            type="email"
                            value={newCustomerEmail}
                            onChange={(event) =>
                              setNewCustomerEmail(event.target.value)
                            }
                            placeholder="Optional"
                          />
                        </label>
                        <label className={styles.field}>
                          <span>City</span>
                          <input
                            value={newCustomerCity}
                            onChange={(event) =>
                              setNewCustomerCity(event.target.value)
                            }
                            placeholder="Cairo, Giza..."
                          />
                        </label>
                        <label
                          className={`${styles.field} ${styles.fieldWide}`}
                        >
                          <span>Default delivery address</span>
                          <input
                            value={newCustomerAddress}
                            onChange={(event) =>
                              setNewCustomerAddress(event.target.value)
                            }
                            placeholder="Optional saved address"
                          />
                        </label>
                      </div>
                      <button
                        type="button"
                        className={styles.addCustomerConfirm}
                        onClick={addCustomer}
                      >
                        <Plus size={13} /> Add and select recipient
                      </button>
                    </div>
                  )}
                </div>
              </section>

              <section className={styles.formSection}>
                <div className={styles.sectionHeading}>
                  <span>02</span>
                  <div>
                    <h3>Pickup &amp; delivery</h3>
                    <p>
                      Sender and recipient details are saved with the shipment.
                    </p>
                  </div>
                </div>
                <div className={styles.fieldGrid}>
                  <label className={styles.field}>
                    <span>
                      Store / shipper name <b>*</b>
                    </span>
                    <input
                      required
                      value={shipperName}
                      onChange={(event) => setShipperName(event.target.value)}
                      placeholder="Online store or sender"
                    />
                  </label>
                  <label className={styles.field}>
                    <span>
                      Pickup location <b>*</b>
                    </span>
                    <input
                      required
                      value={pickupLocation}
                      onChange={(event) =>
                        setPickupLocation(event.target.value)
                      }
                      placeholder="Store, warehouse, or pickup address"
                    />
                  </label>
                  <label className={styles.field}>
                    <span>
                      Recipient name <b>*</b>
                    </span>
                    <input
                      required
                      value={recipientName}
                      onChange={(event) => setRecipientName(event.target.value)}
                      placeholder="Person receiving the order"
                    />
                  </label>
                  <label className={styles.field}>
                    <span>
                      Recipient phone <b>*</b>
                    </span>
                    <input
                      required
                      value={recipientPhone}
                      onChange={(event) =>
                        setRecipientPhone(event.target.value)
                      }
                      placeholder="+20 ..."
                    />
                  </label>
                  <label className={styles.field}>
                    <span>
                      Destination city <b>*</b>
                    </span>
                    <input
                      required
                      value={destinationCity}
                      onChange={(event) =>
                        setDestinationCity(event.target.value)
                      }
                      placeholder="Cairo, Giza, Alexandria..."
                    />
                  </label>
                  <label className={styles.field}>
                    <span>
                      Destination address <b>*</b>
                    </span>
                    <input
                      required
                      value={destinationAddress}
                      onChange={(event) =>
                        setDestinationAddress(event.target.value)
                      }
                      placeholder="Street, building, area"
                    />
                  </label>
                  <div className={`${styles.coordinates} ${styles.fieldWide}`}>
                    <div>
                      <MapPin size={14} />
                      <strong>Delivery map point</strong>
                      <small>
                        Needed for warehouse distance and road-route checks
                      </small>
                    </div>
                    <label className={styles.field}>
                      <span>
                        Latitude <b>*</b>
                      </span>
                      <input
                        required
                        type="number"
                        step="any"
                        min="-90"
                        max="90"
                        placeholder="30.0444"
                      />
                    </label>
                    <label className={styles.field}>
                      <span>
                        Longitude <b>*</b>
                      </span>
                      <input
                        required
                        type="number"
                        step="any"
                        min="-180"
                        max="180"
                        placeholder="31.2357"
                      />
                    </label>
                  </div>
                </div>
              </section>

              <section className={styles.formSection}>
                <div className={styles.sectionHeading}>
                  <span>03</span>
                  <div>
                    <h3>Cargo &amp; service</h3>
                    <p>
                      Shipment details align with the current schema and item
                      records.
                    </p>
                  </div>
                </div>
                <div className={styles.fieldGrid}>
                  <label className={styles.field}>
                    <span>
                      Cargo class <b>*</b>
                    </span>
                    <div className={styles.selectWrap}>
                      <select required defaultValue="">
                        <option value="" disabled>
                          Select cargo class
                        </option>
                        <option>General parcel</option>
                        <option>Cold chain</option>
                        <option>Fragile electronics</option>
                        <option>Hazmat</option>
                        <option>Industrial freight</option>
                      </select>
                      <ChevronDown size={15} />
                    </div>
                  </label>
                  <label className={styles.field}>
                    <span>
                      Total weight (kg) <b>*</b>
                    </span>
                    <input
                      required
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="e.g. 2.5"
                    />
                  </label>
                  <label className={`${styles.field} ${styles.fieldWide}`}>
                    <span>Cargo description</span>
                    <textarea
                      rows={2}
                      placeholder="Describe the items and handling notes"
                    />
                  </label>
                  <div className={`${styles.field} ${styles.fieldWide}`}>
                    <span>Shipment items</span>
                    <div className={styles.itemList}>
                      {shipmentItems.map((item, index) => (
                        <div className={styles.itemRow} key={item.id}>
                          <label className={styles.itemProduct}>
                            <span>Product {index + 1}</span>
                            <div className={styles.selectWrap}>
                              <select
                                required
                                value={item.product}
                                onChange={(event) =>
                                  updateItem(
                                    item.id,
                                    "product",
                                    event.target.value,
                                  )
                                }
                              >
                                <option value="">Choose product / SKU</option>
                                {products.map((product) => (
                                  <option key={product.sku} value={product.sku}>
                                    {product.sku} · {product.name}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown size={15} />
                            </div>
                          </label>
                          <label className={styles.itemQuantity}>
                            <span>Quantity</span>
                            <input
                              required
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(event) =>
                                updateItem(
                                  item.id,
                                  "quantity",
                                  event.target.value,
                                )
                              }
                            />
                          </label>
                          {shipmentItems.length > 1 && (
                            <button
                              type="button"
                              className={styles.removeItem}
                              onClick={() =>
                                setShipmentItems((current) =>
                                  current.filter((line) => line.id !== item.id),
                                )
                              }
                              aria-label={`Remove item ${index + 1}`}
                            >
                              <X size={14} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className={styles.addItemButton}
                      onClick={() =>
                        setShipmentItems((current) => [
                          ...current,
                          { id: Date.now(), product: "", quantity: "1" },
                        ])
                      }
                    >
                      <Plus size={13} /> Add item
                    </button>
                  </div>
                  <div
                    className={`${styles.handlingOptions} ${styles.fieldWide}`}
                  >
                    <label>
                      <input type="checkbox" />
                      <span>
                        <Snowflake size={14} /> Cold-chain handling
                      </span>
                    </label>
                    <label>
                      <input type="checkbox" />
                      <span>
                        <AlertCircle size={14} /> Hazmat handling
                      </span>
                    </label>
                  </div>
                  <label className={`${styles.field} ${styles.fieldWide}`}>
                    <span>
                      SLA due date <small>Optional</small>
                    </span>
                    <input type="datetime-local" />
                  </label>
                </div>
              </section>
            </div>

            <aside className={styles.summaryPanel}>
              <span className={styles.summaryEyebrow}>SHIPMENT SUMMARY</span>
              <h3>Review before creating</h3>
              <div className={styles.summaryLine}>
                <span>Customer / recipient</span>
                <strong>{selectedCustomer.fullName}</strong>
              </div>
              <div className={styles.summaryLine}>
                <span>Store / shipper</span>
                <strong>{shipperName || "Not entered"}</strong>
              </div>
              <div className={styles.summaryLine}>
                <span>Pickup</span>
                <strong>{pickupLocation || "Not entered"}</strong>
              </div>
              <div className={styles.summaryLine}>
                <span>Delivery</span>
                <strong>
                  {destinationAddress || "Not entered"}, {destinationCity}
                </strong>
              </div>
              <div className={styles.summaryLine}>
                <span>Cargo items</span>
                <strong>
                  {shipmentItems.length} line
                  {shipmentItems.length === 1 ? "" : "s"}
                </strong>
              </div>
              {selectedProductNames.length > 0 && (
                <div className={styles.productTags}>
                  {selectedProductNames.map((name, index) => (
                    <span key={`${name}-${index}`}>{name}</span>
                  ))}
                </div>
              )}
              <div className={styles.assignmentNote}>
                <MapPin size={16} />
                <div>
                  <strong>Warehouse assignment</strong>
                  <p>
                    Eligible warehouse selection can use inventory, destination,
                    and road-route data once connected.
                  </p>
                  <span>Not active in this static preview</span>
                </div>
              </div>
              <div className={styles.systemFields}>
                <div>
                  <span>Tracking number</span>
                  <strong>Generated on creation</strong>
                </div>
                <div>
                  <span>Initial status</span>
                  <strong>PENDING_INTAKE</strong>
                </div>
              </div>
              {previewSubmitted && (
                <p className={styles.previewMessage} role="status">
                  <AlertCircle size={14} /> Preview only: this shipment was not
                  saved.
                </p>
              )}
            </aside>
          </div>

          <footer className={styles.modalFooter}>
            <p>
              Static design preview. Customer and shipment data are not saved.
            </p>
            <div>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className={styles.submitButton}>
                <Plus size={15} /> Create shipment
              </button>
            </div>
          </footer>
        </form>
      </section>
    </div>
  );
}
