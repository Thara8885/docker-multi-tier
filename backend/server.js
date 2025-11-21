const express = require("express");
const mysql = require("mysql2");

const app = express();

app.get("/", (req, res) => {
  res.send("App running in Docker!");
});

app.listen(8000, () => console.log("Server running on port 8000"));
