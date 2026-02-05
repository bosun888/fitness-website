const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ===== MongoDB =====
mongoose.connect(process.env.MONGO_URI);

const Email = mongoose.model("Email", { email: String });
const User = mongoose.model("User", {
  username: String,
  password: String,
});
// ===== AUTH MIDDLEWARE =====
function auth(req, res, next) {
  try {
    jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).send("Unauthorized");
  }
}

// ===== PAYSTACK PAYMENT =====
app.post("/pay", async (req, res) => {
  const { amount } = req.body;

  const response = await axios.post(
    "https://api.paystack.co/transaction/initialize",
    {
      email: "customer@email.com",
      amount: amount * 100,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET}`,
      },
    },
  );

  res.json({ url: response.data.data.authorization_url });
});

// ===== EMAIL SAVE =====
app.post("/subscribe", async (req, res) => {
  await Email.create({ email: req.body.email });
  res.json({ message: "Saved successfully" });
});

// ===== AUTH ROUTES =====
app.post("/register", async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  await User.create({ username: req.body.username, password: hash });
  res.send("Registered");
});

app.post("/login", async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  const ok = await bcrypt.compare(req.body.password, user.password);

  if (!ok) return res.send("Wrong password");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
});

app.get("/emails", auth, async (req, res) => {
  const emails = await Email.find();
  res.json(emails);
});

app.listen(5000, () => console.log("Server running http://localhost:5000"));

const Contact = mongoose.model('Contact', {
name: String,
email: String,
message: String,
date: { type: Date, default: Date.now }
});


app.post('/contact', async (req,res)=>{
try{
await Contact.create({
name: req.body.name,
email: req.body.email,
message: req.body.message
});


res.json({ message: 'Message sent successfully!' });


// Optional: Send email notification using nodemailer
}catch(err){
res.status(500).json({ message: 'Failed to send message.' });
}
});