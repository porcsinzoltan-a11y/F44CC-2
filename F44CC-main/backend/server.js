require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// ROUTE
const studentsRouter = require("./routes/students");
app.use("/api/students", studentsRouter);

// GLOBAL ERROR
app.use((err, req, res, next) => {
  console.log("[SZERVER HIBA]", err);
  res.status(500).json({ success: false, error: "Szerver hiba" });
});

// INDÍTÁS
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Backend fut: http://localhost:" + PORT);
  console.log("Végpontok:");
  console.log("GET  http://localhost:" + PORT + "/api/students");
  console.log("GET  http://localhost:" + PORT + "/api/students/1");
  console.log("POST http://localhost:" + PORT + "/api/students");
});