import { Response } from "express";
import pool from "../../../connect/database";
import { AuthenticatedRequest } from "../../../middlewares/auth.middleware";

export const listCustomers = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  const search =
    typeof req.query.search === "string" ? req.query.search.trim() : "";

  try {
    const result = await pool.query(
      `
        SELECT
          id,
          full_name AS "fullName",
          phone,
          email,
          address_text AS "addressText",
          city,
          ST_Y(location::geometry) AS latitude,
          ST_X(location::geometry) AS longitude
        FROM customers
        WHERE
          $1 = ''
          OR full_name ILIKE '%' || $1 || '%'
          OR phone ILIKE '%' || $1 || '%'
          OR address_text ILIKE '%' || $1 || '%'
        ORDER BY full_name ASC
        LIMIT 100
      `,
      [search],
    );

    return res.status(200).json({ customers: result.rows });
  } catch (error) {
    console.error("Failed to list customers:", error);
    return res.status(500).json({ message: "Failed to load customers" });
  }
};

export const createCustomer = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  const body = req.body ?? {};

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim() || null : null;
  const addressText =
    typeof body.addressText === "string" ? body.addressText.trim() : "";
  const city = typeof body.city === "string" ? body.city.trim() : "";
  const latitude = body.latitude;
  const longitude = body.longitude;

  if (
    !fullName ||
    !phone ||
    !addressText ||
    !city ||
    typeof latitude !== "number" ||
    typeof longitude !== "number" ||
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return res.status(400).json({
      message:
        "Name, phone, address, city, and valid map coordinates are required",
    });
  }

  try {
    const result = await pool.query(
      `
        INSERT INTO customers (
          full_name,
          phone,
          email,
          address_text,
          city,
          location
        )
        VALUES (
          $1,
          $2,
          $3,
          $4,
          $5,
          ST_SetSRID(ST_MakePoint($6, $7), 4326)::geography
        )
        RETURNING
          id,
          full_name AS "fullName",
          phone,
          email,
          address_text AS "addressText",
          city,
          ST_Y(location::geometry) AS latitude,
          ST_X(location::geometry) AS longitude
      `,
      [fullName, phone, email, addressText, city, longitude, latitude],
    );

    return res.status(201).json({ customer: result.rows[0] });
  } catch (error) {
    console.error("Failed to create customer:", error);
    return res.status(500).json({ message: "Failed to create customer" });
  }
};
