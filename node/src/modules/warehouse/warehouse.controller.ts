import { Response } from "express";
import pool from "../../../connect/database";
import { AuthenticatedRequest } from "../../../middlewares/auth.middleware";

export const listWarehouses = async (
  _req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        code,
        name,
        address,
        city,
        status,
        ST_Y(location::geometry) AS latitude,
        ST_X(location::geometry) AS longitude,
        supports_cold_chain,
        supports_hazmat
      FROM warehouses
      ORDER BY name ASC
    `);

    return res.status(200).json({ warehouses: result.rows });
  } catch (error) {
    console.error("Failed to list warehouses:", error);
    return res.status(500).json({ message: "Failed to load warehouses" });
  }
};
