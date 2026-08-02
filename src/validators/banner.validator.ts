import { z } from "zod";

export const BannerSchema = z.object({
  title: z.string().min(3),
  subtitle: z.string().min(3),
  description: z.string().min(10),

  image: z.string().url().optional(),

  buttonOneText: z.string().min(1),
  buttonOneLink: z.string().url(),

  buttonTwoText: z.string().min(1),
  buttonTwoLink: z.string().url(),
});