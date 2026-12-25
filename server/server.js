require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const issueRoutes = require("./routes/issueRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json());

// Serves the built React app, including index.html at "/"
app.use(express.static(path.join(__dirname, "../client/dist")));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    project: "KumbhSarthi",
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
    console.log(`KumbhSarthi API running on port ${PORT}`);
  });
};

startServer();