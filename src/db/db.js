import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import "dotenv/config";

// Create the connection pool
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

// Pass the pool into the adapter
const adapter = new PrismaPg(pool);

// Pass the adapter into PrismaClient
const prisma = new PrismaClient({ adapter });

export default prisma;