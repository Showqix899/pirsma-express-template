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