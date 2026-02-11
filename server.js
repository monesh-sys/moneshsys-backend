const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI);

const Employee = mongoose.model("Employee", {
  empId: String,
  name: String,
  password: String,
  role: String
});

app.get("/", (req, res) => {
  res.send("MoneshSys Backend Running 🚀");
});

app.post("/login", async (req, res) => {
  const { empId, password } = req.body;

  const user = await Employee.findOne({ empId });
  if (!user) return res.json({ success: false });

  const valid = await bcrypt.compare(password, user.password);

  if (valid) {
    res.json({ success: true, name: user.name });
  } else {
    res.json({ success: false });
  }
});

app.post("/add-employee", async (req, res) => {
  const { empId, name, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const newEmp = new Employee({
    empId,
    name,
    password: hashed,
    role: "employee"
  });

  await newEmp.save();
  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running...");
});
