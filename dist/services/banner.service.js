"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBanner = updateBanner;
exports.getBanner = getBanner;
const prisma_1 = __importDefault(require("../config/prisma"));
async function updateBanner(data) {
    const existingBanner = await prisma_1.default.heroBanner.findFirst();
    if (!existingBanner) {
        return prisma_1.default.heroBanner.create({
            data: {
                title: data.title,
                subtitle: data.subtitle,
                description: data.description,
                image: data.image ?? null,
                buttonOneText: data.buttonOneText,
                buttonOneLink: data.buttonOneLink,
                buttonTwoText: data.buttonTwoText,
                buttonTwoLink: data.buttonTwoLink,
            },
        });
    }
    return prisma_1.default.heroBanner.update({
        where: {
            id: existingBanner.id,
        },
        data: {
            title: data.title,
            subtitle: data.subtitle,
            description: data.description,
            image: data.image ?? existingBanner.image,
            buttonOneText: data.buttonOneText,
            buttonOneLink: data.buttonOneLink,
            buttonTwoText: data.buttonTwoText,
            buttonTwoLink: data.buttonTwoLink,
        },
    });
}
async function getBanner() {
    return prisma_1.default.heroBanner.findFirst();
}
//# sourceMappingURL=banner.service.js.map