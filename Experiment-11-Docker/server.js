import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/dockerDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Student = mongoose.model("Student", {
  name: String,
  age: Number,
  branch: String
});

app.get("/", (req, res) => {
  res.send("Docker Node.js and MongoDB Application Running");
});

app.get("/students", async (req, res) => {
  res.json(await Student.find());
});

app.post("/students", async (req, res) => {
  res.json(await Student.create(req.body));
});

app.listen(3000, () => console.log("Server running on port 3000"));
