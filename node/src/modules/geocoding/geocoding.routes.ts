import { Router } from "express";
import { verifyAccessToken } from "../../../middlewares/auth.middleware";
import { searchAddresses } from "./geocoding.controller";

const router = Router();

router.get("/search", verifyAccessToken, searchAddresses);

export default router;
