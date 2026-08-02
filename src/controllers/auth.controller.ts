import { Request, Response } from "express";
import { login } from "../services/auth.service";
import { z } from "zod";

const LoginSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

export async function loginController(
  req: Request,
  res: Response
) {
  try {
    const data = LoginSchema.parse(req.body);

    const result = await login(
      data.username,
      data.password
    );

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}