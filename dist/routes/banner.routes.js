"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const banner_controller_1 = require("../controllers/banner.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const upload_middleware_1 = require("../middleware/upload.middleware");
const router = (0, express_1.Router)();
router.get("/", banner_controller_1.getBanner);
router.put("/", auth_middleware_1.verifyToken, upload_middleware_1.upload.single("image"), banner_controller_1.updateBanner);
exports.default = router;
//# sourceMappingURL=banner.routes.js.map