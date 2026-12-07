import { Router } from 'express';
import { getJobs, getJobById } from '../database/jobsCache.js';

const router = Router();

// Get All Job Listings from Firebase
router.get('/jobs', async (req, res) => {
  try {
    const jobs = await getJobs();
    if (jobs) {
      res.status(200).json(jobs);
    } else {
      res.status(404).json({ message: "No jobs found." });
    }
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res.status(500).json({ message: "Error retrieving job listings" });
  }
});

// Get Single Job Listing by jobId
router.get('/jobs/:jobId', async (req, res) => {
  const { jobId } = req.params;
  try {
    const job = await getJobById(jobId);
    if (job) {
      res.status(200).json(job);
    } else {
      res.status(404).json({ message: "Job not found." });
    }
  } catch (error) {
    console.error("Error fetching job:", error);
    res.status(500).json({ message: "Error retrieving job." });
  }
});

export default router;
