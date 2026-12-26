const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/quirkykids-logo.png", (req, res) => {
  res.sendFile(path.join(__dirname, "quirkykids - logo.png.png"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`QuirkyKids running on port ${PORT}`);
});
