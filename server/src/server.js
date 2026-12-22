const Finding = require("./models/Finding");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const findings = require("./data/findings");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/audits/jamb/findings", async (req, res) => {
  try {
    const findings = await Finding.find();

    res.json({
      website: "JAMB",
      totalFindings: findings.length,
      findings
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve audit findings"
    });
  }
});

app.get("/api/audits/jamb/findings", (req, res) => {
  res.json({
    website: "JAMB",
    totalFindings: findings.length,
    findings
  });
});

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();