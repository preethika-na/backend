const express = require('express');
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// Sample data (store inventory)
var dresses = [
  { id: 1, name: "Red Silk Gown", qty: 5 },
];

// Home route
app.get("/", (req, res) => {
  res.send("👗 Welcome to Dress Shop Management API 👗");
});

// Get all dresses
app.get("/dresses", (req, res) => {
  res.json(dresses);
});

// Get a specific dress by ID
app.get("/dresses/:did", (req, res) => {
  const id = parseInt(req.params.did);
  const dress = dresses.find((d) => d.id === id);

  if (dress) {
    res.json(dress);
  } else {
    res.status(404).json({ msg: "Dress not found" });
  }
});

// Add a new dress
app.post("/dresses", (req, res) => {
  const { id, name, qty } = req.body;
  const newDress = { id, name, qty };

  dresses.push(newDress);
  res.json({ dress: newDress, msg: "Dress added successfully!" });
});

// Update a dress
app.put("/dresses/:did", (req, res) => {
  const id = parseInt(req.params.did);
  const { name } = req.body;

  const dressIndex = dresses.findIndex((d) => d.id === id);

  if (dressIndex !== -1) {
    dresses[dressIndex] = { ...dresses[dressIndex], name };
    res.json({ updatedDress: dresses[dressIndex], msg: "Dress updated successfully!" });
  } else {
    res.status(404).json({ msg: "Dress not found" });
  }
});

// Delete a dress
app.delete("/dresses/:did", (req, res) => {
  const id = parseInt(req.params.did);
  const dressIndex = dresses.findIndex((d) => d.id === id);

  if (dressIndex !== -1) {
    dresses.splice(dressIndex, 1);
    res.json({ msg: "Dress deleted successfully!" });
  } else {
    res.status(404).json({ msg: "Dress not found" });
  }
});

// Start the server
app.listen(3000, () => {
  console.log("🩰 Dress Shop Server started at http://localhost:3000");
});
