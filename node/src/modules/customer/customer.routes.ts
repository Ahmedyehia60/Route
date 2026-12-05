import { Router } from "express";
import { verifyAccessToken } from "../../../middlewares/auth.middleware";
import { createCustomer, listCustomers } from "./customer.controller";

const router = Router();

router.get("/", verifyAccessToken, listCustomers);
router.post("/", verifyAccessToken, createCustomer);

export default router;
