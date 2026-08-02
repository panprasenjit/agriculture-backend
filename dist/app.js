"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const routes_1 = __importDefault(require("./routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
/* =========================
   CORS
========================= */
const allowedOrigins = [
    "http://localhost:3000",
    process.env.FRONTEND_URL,
].filter(Boolean);
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        // Allow requests without an Origin header
        // e.g. Postman, server-to-server, health checks
        if (!origin) {
            return callback(null, true);
        }
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        console.warn(`Blocked by CORS: ${origin}`);
        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
/* =========================
   Body Parsers
========================= */
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({
    extended: true,
}));
/* =========================
   Static Files
========================= */
app.use("/uploads", express_1.default.static(path_1.default.join(process.cwd(), "uploads")));
/* =========================
   API Routes
========================= */
app.use("/api", routes_1.default);
/* =========================
   Health / Root Route
========================= */
app.get("/", (_req, res) => {
    res.json({
        success: true,
        message: "MUGBASAN Backend API",
    });
});
exports.default = app;
//# sourceMappingURL=app.js.map