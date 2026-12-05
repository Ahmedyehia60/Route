import { Router } from "express";
import { verifyAccessToken } from "../../../middlewares/auth.middleware";
import { createShipment } from "./shipment.controller";

const router = Router();

router.post("/", verifyAccessToken, createShipment);

export default router;