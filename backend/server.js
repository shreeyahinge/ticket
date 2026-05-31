const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/ticket_booking_db")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// User model
const User = mongoose.model("User", {
  name: String,
  email: String,
  password: String
});

// Ticket model
const Ticket = mongoose.model("Ticket", {
  movieName: String,
  theatre: String,
  date: String,
  time: String,
  price: Number,
  availableSeats: Number
});

// Booking model
const Booking = mongoose.model("Booking", {
  customerName: String,
  movieName: String,
  seats: Number,
  total: Number,
  date: String
});

// Register
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const oldUser = await User.findOne({ email });
  if (oldUser) {
    return res.json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    name,
    email,
    password: hashedPassword
  });

  await user.save();
  res.json({ message: "Registration successful" });
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.json({ message: "Invalid password" });
  }

  res.json({ message: "Login successful", user });
});

// Add ticket
app.post("/tickets", async (req, res) => {
  const ticket = new Ticket(req.body);
  await ticket.save();
  res.json({ message: "Ticket added successfully" });
});

// View tickets
app.get("/tickets", async (req, res) => {
  const tickets = await Ticket.find();
  res.json(tickets);
});

// Book ticket
app.post("/bookings", async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.json({ message: "Ticket booked successfully" });
});

// View bookings
app.get("/bookings", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

// Delete booking
app.delete("/bookings/:id", async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking deleted successfully" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});