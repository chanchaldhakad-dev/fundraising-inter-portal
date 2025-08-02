const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());

app.get("/api/intern", (req, res) => {
  res.json({
    name: "Chanchal Dhakad",
    referralCode: "chanchal2025",
    donationsRaised: 12000
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
