// prisma/seed.js
import { PrismaClient } from "../src/generated/prisma";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Hash passwords
  const adminPassword = await bcrypt.hash("admin123", 10);
  const employeePassword = await bcrypt.hash("emp123", 10);

  // Create Admin user
  await prisma.user.upsert({
    where: { email: "admin@mail.com" },
    update: {},
    create: {
      name: "Super Admin",
      email: "admin@mail.com",
      password: adminPassword,
      role: "admin",
    },
  });

  // Create Employee user
  await prisma.user.upsert({
    where: { email: "employee@mail.com" },
    update: {},
    create: {
      name: "Employee One",
      email: "employee@mail.com",
      password: employeePassword,
      role: "employee",
    },
  });

  console.log("Users seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
