import { randomUUID } from "node:crypto";
import type { Response } from "express";
import pool from "../../../connect/database";
import type { AuthenticatedRequest } from "../../../middlewares/auth.middleware";

type ShipmentItemInput = {
  sku?: unknown;
  quantity?: unknown;
};

export async function createShipment(req: AuthenticatedRequest, res: Response) {
  const body = req.body ?? {};
  const customerId = Number(body.customerId);
  const cargoClass =
    typeof body.cargoClass === "string" ? body.cargoClass.trim() : "";
  const cargoDescription =
    typeof body.cargoDescription === "string"
      ? body.cargoDescription.trim() || null
      : null;
  const weightKg = Number(body.weightKg);

  if (
    !Number.isInteger(customerId) ||
    customerId <= 0 ||
    !cargoClass ||
    cargoClass.length > 100 ||
    !Number.isFinite(weightKg) ||
    weightKg <= 0 ||
    !Array.isArray(body.items) ||
    body.items.length === 0 ||
    body.items.length > 100
  ) {
    return res.status(400).json({ message: "Invalid shipment details." });
  }
  const quantitiesBySku = new Map<string, number>();

  for (const rawItem of body.items as ShipmentItemInput[]) {
    const sku = typeof rawItem?.sku === "string" ? rawItem.sku.trim() : "";
    const quantity = Number(rawItem?.quantity);

    if (
      !sku ||
      sku.length > 60 ||
      !Number.isFinite(quantity) ||
      quantity <= 0
    ) {
      return res.status(400).json({ message: "Invalid shipment item." });
    }

    quantitiesBySku.set(sku, (quantitiesBySku.get(sku) ?? 0) + quantity);
  }

  const items = [...quantitiesBySku.entries()].map(([sku, quantity]) => ({
    sku,
    quantity,
  }));

  const client = await pool.connect();
  let transactionOpen = false;

  try {
    await client.query("BEGIN");
    transactionOpen = true;

    const customerResult = await client.query(
      `
        SELECT id, full_name, phone, address_text, city
        FROM customers
        WHERE id = $1
        FOR SHARE
      `,
      [customerId],
    );

    const customer = customerResult.rows[0];

    if (!customer) {
      await client.query("ROLLBACK");
      transactionOpen = false;
      return res.status(404).json({ message: "Customer not found." });
    }

    const skus = items.map((item) => item.sku);

    const productsResult = await client.query(
      `
        SELECT id, sku, name
        FROM products
        WHERE sku = ANY($1::text[])
          AND is_active = TRUE
      `,
      [skus],
    );

    const productsBySku = new Map(
      productsResult.rows.map((product) => [product.sku, product]),
    );

    if (productsBySku.size !== items.length) {
      await client.query("ROLLBACK");
      transactionOpen = false;
      return res.status(400).json({
        message: "One or more products do not exist or are inactive.",
      });
    }

    const trackingNumber = `RF-${randomUUID().slice(0, 8).toUpperCase()}`;

    const shipmentResult = await client.query(
      `
        INSERT INTO shipments (
          tracking_number,
          shipper_name,
          shipper_origin,
          consignee_name,
          consignee_destination,
          cargo_class,
          cargo_description,
          weight_kg,
          customer_id,
          consignee_phone,
          consignee_city,
          destination_location,
          warehouse_id
        )
        SELECT
          $1,
          NULL,
          NULL,
          c.full_name,
          c.address_text,
          $2,
          $3,
          $4,
          c.id,
          c.phone,
          c.city,
          c.location,
          NULL
        FROM customers c
        WHERE c.id = $5
        RETURNING
          id,
          tracking_number AS "trackingNumber",
          status,
          created_at AS "createdAt"
      `,
      [trackingNumber, cargoClass, cargoDescription, weightKg, customerId],
    );

    const shipment = shipmentResult.rows[0];

    for (const item of items) {
      const product = productsBySku.get(item.sku);

      await client.query(
        `
          INSERT INTO shipment_items (shipment_id, product_id, quantity)
          VALUES ($1, $2, $3)
        `,
        [shipment.id, product.id, item.quantity],
      );
    }

    await client.query("COMMIT");
    transactionOpen = false;

    return res.status(201).json({
      shipment: {
        ...shipment,
        warehouseId: null,
      },
      customer: {
        id: customer.id,
        fullName: customer.full_name,
        phone: customer.phone,
        address: customer.address_text,
        city: customer.city,
      },
      items: items.map((item) => {
        const product = productsBySku.get(item.sku);

        return {
          sku: product.sku,
          name: product.name,
          quantity: item.quantity,
        };
      }),
    });
  } catch (error) {
    if (transactionOpen) {
      await client.query("ROLLBACK").catch(() => {});
    }

    console.error("Failed to create shipment:", error);
    return res.status(500).json({ message: "Failed to create shipment." });
  } finally {
    client.release();
  }
}
