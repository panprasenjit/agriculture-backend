import prisma from "../config/prisma";
import { comparePassword } from "../utils/password";
import { generateToken } from "../utils/jwt";

export async function login(username: string, password: string) {
  console.log("Login attempt:", username);

  const admin = await prisma.admin.findUnique({
    where: { username },
  });

  
  if (!admin) {
    throw new Error("Invalid username or password");
  }

  const valid = await comparePassword(password, admin.password);



  if (!valid) {
    throw new Error("Invalid username or password");
  }

  const token = generateToken({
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