import "dotenv/config";
import prisma from "./db/db.js";

async function testConnection() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully");

    const result = await prisma.$queryRaw`SELECT 1`;
    console.log("✅ Query test result:", result);
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();