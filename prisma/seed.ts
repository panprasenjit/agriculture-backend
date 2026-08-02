import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const username = "purna";
  const password = "purna@001258";

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.admin.upsert({
    where: {
      username,
    },

    update: {
      password: hashedPassword,
    },

    create: {
      username,
      password: hashedPassword,
    },
  });

  console.log("✅ Admin account created/updated.");
  console.log("Username:", admin.username);
}

main()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });