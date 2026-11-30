import { Router } from "express";
import { verifyAccessToken } from "../../../middlewares/auth.middleware";
import { listWarehouses } from "./warehouse.controller";

const router = Router();

router.get("/", verifyAccessToken, listWarehouses);

export default router;
