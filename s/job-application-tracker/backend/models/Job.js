const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    date: Date,
    type: String,
    interviewer: String,
    meetingLink: String,
  },
  { _id: false }
);

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    applicationDate: { type: Date, required: true },
    link: String,
    status: {
      type: String,
      enum: ["Applied", "Interview Scheduled", "Rejected", "Offer Received", "Archived"],
      default: "Applied",
    },
    notes: String,
    salary: Number,
    interview: interviewSchema,
    archived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
