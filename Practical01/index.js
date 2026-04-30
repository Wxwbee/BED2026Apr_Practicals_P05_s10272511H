const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Welcome to Homework API");
});


app.get("/intro", (req, res) => {
  res.send("e");
});


app.get("/name", (req, res) => {
  res.send("yap wen xuan");
});

app.get("/hobbies", (req, res) => {
  res.send("67");
});

app.get("/food", (req, res) => {
  res.send("nasi lemak");
});

// Listen on the port after defining routes
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});