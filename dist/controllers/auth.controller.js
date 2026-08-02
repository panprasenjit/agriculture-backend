"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginController = loginController;
const auth_service_1 = require("../services/auth.service");
const zod_1 = require("zod");
const LoginSchema = zod_1.z.object({
    username: zod_1.z.string().min(3),
    password: zod_1.z.string().min(6),
});
async function loginController(req, res) {
    try {
        const data = LoginSchema.parse(req.body);
        const result = await (0, auth_service_1.login)(data.username, data.password);
        res.status(200).json({
            success: true,
            ...result,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
}
//# sourceMappingURL=auth.controller.js.map