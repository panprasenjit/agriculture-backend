import { Router } from "express";
import {
  getBanner,
  updateBanner,
} from "../controllers/banner.controller";
import { verifyToken } from "../middleware/auth.middleware";
import { upload } from "../middleware/upload.middleware";

const router = Router();

router.get("/", getBanner);

router.put(
  "/",
  verifyToken,
  upload.single("image"),
  updateBanner
);

export default router;