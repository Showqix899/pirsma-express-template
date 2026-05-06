//prisma + postgres + express js set up 

//installations
npm init -y

npm install express @prisma/client prisma pg @prisma/adapter-pg

npm install -D nodemon

//initialize pirsma 
npx prisma init

//prisma.schema {check it is the same}

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
}

//.env Databse string
DATABASE_URL = "your postgresql database string"

//prisma db connection setup 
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


//prisma migrate
npx prisma migrate dev --name init

//generate
npx prisma generate


//create folder 
mkdir src
touch src/index.js

//index.js

import "dotenv/config";
import express from "express";
import route from "./routes/main.route.js";
import prisma from "./db/db.js"; // Import this to trigger connection

const app = express();

app.use(express.json());



app.use("/api", route);

app.get("/", (req, res) => {
  res.send("Hello World");
});

const PORT = process.env.PORT || 5000;

// Connect Prisma before starting server to catch errors early
async function startServer() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected");
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();


//package.json
//update -
"script":{
    "dev":nodemon src/index.js"
}

//start the server
npm run dev

// you should see in terminal-> Server running on port 3000
