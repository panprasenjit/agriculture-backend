"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./auth.routes"));
const banner_routes_1 = __importDefault(require("./banner.routes"));
const product_routes_1 = __importDefault(require("./product.routes"));
const router = (0, express_1.Router)();
router.use("/auth", auth_routes_1.default);
router.use("/banner", banner_routes_1.default);
router.use("/products", product_routes_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map