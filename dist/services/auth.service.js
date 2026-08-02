"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = login;
const prisma_1 = __importDefault(require("../config/prisma"));
const password_1 = require("../utils/password");
const jwt_1 = require("../utils/jwt");
async function login(username, password) {
    console.log("Login attempt:", username);
    const admin = await prisma_1.default.admin.findUnique({
        where: { username },
    });
    if (!admin) {
        throw new Error("Invalid username or password");
    }
    const valid = await (0, password_1.comparePassword)(password, admin.password);
    if (!valid) {
        throw new Error("Invalid username or password");
    }
    const token = (0, jwt_1.generateToken)({
        id: admin.id,
        username: admin.username,
    });
    return {
        token,
        admin: {
            id: admin.id,
            username: admin.username,
        },
    };
}
//# sourceMappingURL=auth.service.js.map