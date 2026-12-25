
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const issueRoutes = require("./routes/issueRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to KumbhSatrhi API",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    project: "KumbhSatrhi",
    message: "Backend running successfully",
  });
});

app.use("/api/issues", issueRoutes);
app.use("/api/hotels", hotelRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

app.use(errorMiddleware);

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`KumbhSatrhi API running on port ${PORT}`);
  });
};

startServer();
