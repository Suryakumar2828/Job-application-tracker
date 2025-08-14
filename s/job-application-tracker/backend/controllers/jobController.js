const Job = require("../models/Job");

exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      user: req.user.id, // important!
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ msg: "Job creation failed", error: err.message });
  }
};


exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user.id });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ msg: "Fetching jobs failed", error: err.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!job) return res.status(404).json({ msg: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ msg: "Update failed", error: err.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!job) return res.status(404).json({ msg: "Job not found" });
    res.json({ msg: "Job deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Deletion failed", error: err.message });
  }
};

exports.archiveJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user.id });
    if (!job) {
      return res.status(404).json({ msg: "Job not found" });
    }

    job.archived = true;
    await job.save();

    res.status(200).json({ msg: "Job archived successfully" });
  } catch (err) {
    console.error("Archive Error:", err.message);
    res.status(500).json({ msg: "Error archiving job" });
  }
};

exports.getArchivedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user.id, archived: true });
    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch archived jobs" });
  }
};
// Restore archived job
exports.restoreJob = async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { archived: false },
      { new: true }
    );

    if (!job) {
      return res.status(404).json({ msg: 'Job not found or not yours' });
    }

    res.json(job);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
