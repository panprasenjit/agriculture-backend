import { Request, Response } from "express";
import { BannerSchema } from "../validators/banner.validator";
import * as bannerService from "../services/banner.service";

import { uploadFile } from "../storage/storage.service";

export const updateBanner = async (
  req: Request,
  res: Response
) => {
  try {
    let imageUrl: string | undefined;

if (req.file) {
  const image = await uploadFile(
    "banner",
    req.file,
    "hero/"
  );

  imageUrl = image.publicUrl;
}

  
    const data = BannerSchema.parse({
      ...req.body,
      image: imageUrl,
    });

    const banner = await bannerService.updateBanner(data);

    return res.json({
      success: true,
      data: banner,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getBanner = async (
  req: Request,
  res: Response
) => {
  try {
    const banner = await bannerService.getBanner();

    return res.json({
      success: true,
      data: banner,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};