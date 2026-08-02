"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBanner = exports.updateBanner = void 0;
const banner_validator_1 = require("../validators/banner.validator");
const bannerService = __importStar(require("../services/banner.service"));
const storage_service_1 = require("../storage/storage.service");
const updateBanner = async (req, res) => {
    try {
        let imageUrl;
        if (req.file) {
            const image = await (0, storage_service_1.uploadFile)("banner", req.file, "hero/");
            imageUrl = image.publicUrl;
        }
        const data = banner_validator_1.BannerSchema.parse({
            ...req.body,
            image: imageUrl,
        });
        const banner = await bannerService.updateBanner(data);
        return res.json({
            success: true,
            data: banner,
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.updateBanner = updateBanner;
const getBanner = async (req, res) => {
    try {
        const banner = await bannerService.getBanner();
        return res.json({
            success: true,
            data: banner,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getBanner = getBanner;
//# sourceMappingURL=banner.controller.js.map