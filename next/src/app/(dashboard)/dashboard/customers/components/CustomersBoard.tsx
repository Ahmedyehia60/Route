"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Alert,
  Avatar,
  Button,
  Card,
  Col,
  Descriptions,
  Empty,
  Input,
  Row,
  Space,
  Spin,
  Statistic,
  Table,
  Typography,
  type TableColumnsType,
} from "antd";
import { ArrowUpRight, MapPin, Search, UserRound } from "lucide-react";
import type { Customer } from "@/domain/customer";
import { getCustomers } from "@/lib/customer-api";
import styles from "../customers.module.css";

const { Title, Text } = Typography;

export default function CustomersBoard() {
  const [query, setQuery] = useState("");
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignoreResult = false;

    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const result = await getCustomers(query);

        if (ignoreResult) return;

        setCustomers(result);
        setSelectedId((currentId) =>
          result.some((customer) => customer.id === currentId)
            ? currentId
            : (result[0]?.id ?? null),
        );
      } catch {
        if (!ignoreResult) {
          setError(
            "Could not load customers. Check the API connection and try again.",
          );
        }
      } finally {
        if (!ignoreResult) setLoading(false);
      }
    }, 300);

    return () => {
      ignoreResult = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  const selectedCustomer =
    customers.find((customer) => customer.id === selectedId) ?? null;

  const cityCount = useMemo(
    () => new Set(customers.map((customer) => customer.city)).size,
    [customers],
  );

  const columns: TableColumnsType<Customer> = [
    {
      title: "Customer",
      key: "customer",
      render: (_value, customer) => (
        <Space>
          <Avatar>{customer.fullName.slice(0, 1)}</Avatar>
          <Space orientation="vertical" size={0}>
            <Text strong>{customer.fullName}</Text>
            <Text type="secondary">{customer.phone}</Text>
          </Space>
        </Space>
      ),
    },
    {
      title: "Delivery address",
      key: "address",
      render: (_value, customer) => (
        <Space orientation="vertical" size={2}>
          <Text>{customer.city}</Text>
          <Text type="secondary">{customer.addressText}</Text>
        </Space>
      ),
    },
    {
      title: "Map location",
      key: "location",
      render: (_value, customer) => (
        <Text type="secondary">
          {customer.latitude.toFixed(5)}, {customer.longitude.toFixed(5)}
        </Text>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <Space orientation="vertical" size="large" style={{ width: "100%" }}>
        <header className={styles.topbar}>
          <Input.Search
            aria-label="Search customers"
            placeholder="Search by name, phone, or address"
            allowClear
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            prefix={<Search size={15} />}
            style={{ maxWidth: 440 }}
          />
          <Text type="secondary">Customer directory</Text>
        </header>

        <main className={styles.main}>
          <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
            <div>
              <Text type="secondary">
                DELIVERY NETWORK / CUSTOMER DIRECTORY
              </Text>
              <Title level={2}>Customers &amp; Recipients</Title>
              <Text type="secondary">
                Saved recipient contact details, addresses, and map locations.
              </Text>
            </div>

            {error && <Alert type="error" showIcon title={error} />}

            <Row gutter={[12, 12]}>
              <Col xs={24} sm={12} md={8}>
                <Card>
                  <Statistic
                    title="Customers in this result"
                    value={customers.length}
                    prefix={<UserRound size={16} />}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card>
                  <Statistic title="Cities in this result" value={cityCount} />
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card>
                  <Statistic
                    title="Locations with coordinates"
                    value={customers.length}
                    prefix={<MapPin size={16} />}
                  />
                </Card>
              </Col>
            </Row>

            <Row gutter={[16, 16]}>
              <Col xs={24} lg={15}>
                <Card
                  title="Customer directory"
                  extra={<Text type="secondary">{customers.length} shown</Text>}
                >
                  {loading ? (
                    <div style={{ padding: 32, textAlign: "center" }}>
                      <Spin />
                    </div>
                  ) : (
                    <Table<Customer>
                      className={styles.customersTable}
                      rowKey="id"
                      columns={columns}
                      dataSource={customers}
                      pagination={{ pageSize: 8 }}
                      rowClassName={(customer) =>
                        customer.id === selectedId ? styles.selectedRow : ""
                      }
                      onRow={(customer) => ({
                        onClick: () => setSelectedId(customer.id),
                      })}
                      locale={{
                        emptyText: <Empty description="No customers found" />,
                      }}
                    />
                  )}
                </Card>
              </Col>

              <Col xs={24} lg={9}>
                <Card title="Customer details">
                  {!selectedCustomer ? (
                    <Empty description="Select a customer to see their details" />
                  ) : (
                    <Space
                      orientation="vertical"
                      size="middle"
                      style={{ width: "100%" }}
                    >
                      <Space>
                        <Avatar size={44}>
                          {selectedCustomer.fullName.slice(0, 1)}
                        </Avatar>
                        <Space orientation="vertical" size={0}>
                          <Text strong>{selectedCustomer.fullName}</Text>
                          <Text type="secondary">Delivery recipient</Text>
                        </Space>
                      </Space>

                      <Descriptions column={1} size="small" bordered>
                        <Descriptions.Item label="Phone">
                          {selectedCustomer.phone}
                        </Descriptions.Item>
                        <Descriptions.Item label="Email">
                          {selectedCustomer.email || "Not provided"}
                        </Descriptions.Item>
                        <Descriptions.Item label="City">
                          {selectedCustomer.city}
                        </Descriptions.Item>
                        <Descriptions.Item label="Address">
                          {selectedCustomer.addressText}
                        </Descriptions.Item>
                        <Descriptions.Item label="Coordinates">
                          {selectedCustomer.latitude.toFixed(5)},{" "}
                          {selectedCustomer.longitude.toFixed(5)}
                        </Descriptions.Item>
                      </Descriptions>

                      <Alert
                        type="info"
                        showIcon
                        title="Shipment history will appear here after shipments are connected to this customer."
                      />
                    </Space>
                  )}
                </Card>
              </Col>
            </Row>

            <Space>
              <Button type="link" icon={<ArrowUpRight size={14} />}>
                <Link href="/dashboard/shipments">Go to shipments</Link>
              </Button>
            </Space>
          </Space>
        </main>
      </Space>
    </div>
  );
}
