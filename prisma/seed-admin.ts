import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { loadEnv } from "./env";

loadEnv();

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    console.error(
      "Missing ADMIN_NAME, ADMIN_EMAIL or ADMIN_PASSWORD in the environment (.env)."
    );
    process.exitCode = 1;
    return;
  }
  if (password.length < 10) {
    console.error("ADMIN_PASSWORD must be at least 10 characters long.");
    process.exitCode = 1;
    return;
  }

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin user already exists for ${email} — nothing to do.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.adminUser.create({
    data: { name, email, passwordHash, role: "SUPER_ADMIN" },
  });
  console.log(`Created Super Admin account for ${email}.`);
  console.log("Sign in at /admin/login and change the password from /admin/profile.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
