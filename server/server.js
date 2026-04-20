const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/feedbackDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});


const feedbackSchema = new mongoose.Schema({
  studentName: String,
  course: String,
  rating: Number,
  comments: String,
});

const Feedback = mongoose.model("Feedback", feedbackSchema);


app.post("/feedback", async (req, res) => {
  try {
    const newFeedback = new Feedback(req.body);
    await newFeedback.save();

    res.json({
      message: "Feedback submitted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving feedback.",
    });
  }
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});