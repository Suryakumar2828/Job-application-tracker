const express = require("express");
const router = express.Router();
const {
  createJob,
  getJobs,
  updateJob,
  deleteJob,
  archiveJob,
  getArchivedJobs,
  restoreJob, // add this if you need archive page
} = require("../controllers/jobController");

const authMiddleware = require("../middleware/authMiddleware");

// All routes below require authentication
router.use(authMiddleware);

// Job CRUD routes
router.post("/", createJob);
router.get("/", getJobs);
router.get("/archived", getArchivedJobs); // route for archived jobs page
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);
router.patch("/:id/archive", archiveJob); // ✅ archive route
router.patch('/:id/restore', restoreJob);
module.exports = router;
