"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadFile = uploadFile;
const supabase_1 = __importDefault(require("../config/supabase"));
async function uploadFile(bucket, file, folder = "") {
    const extension = file.originalname.split(".").pop();
    const filename = `${folder ? folder + "/" : ""}${Date.now()}-${Math.random()
        .toString(36)
        .substring(2)}.${extension}`;
    const { error } = await supabase_1.default.storage
        .from(bucket)
        .upload(filename, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
    });
    if (error) {
        throw new Error(error.message);
    }
    const { data } = supabase_1.default.storage
        .from(bucket)
        .getPublicUrl(filename);
    return {
        publicUrl: data.publicUrl,
        path: filename,
    };
}
//# sourceMappingURL=storage.service.js.map