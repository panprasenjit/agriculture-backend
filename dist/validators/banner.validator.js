"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BannerSchema = void 0;
const zod_1 = require("zod");
exports.BannerSchema = zod_1.z.object({
    title: zod_1.z.string().min(3),
    subtitle: zod_1.z.string().min(3),
    description: zod_1.z.string().min(10),
    image: zod_1.z.string().url().optional(),
    buttonOneText: zod_1.z.string().min(1),
    buttonOneLink: zod_1.z.string().url(),
    buttonTwoText: zod_1.z.string().min(1),
    buttonTwoLink: zod_1.z.string().url(),
});
//# sourceMappingURL=banner.validator.js.map