import { database } from './firebaseConfig.js';

// Jobs change rarely (only via loadJobs.js), so serve from a short-lived
// in-memory cache instead of hitting Firebase on every request. Shared by
// jobsRoutes (listings) and applyRoutes (verifying a submitted jobId).
const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedJobs = null;
let cachedAt = 0;

export async function getJobs() {
  if (cachedJobs && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedJobs;
  }
  const snapshot = await database.ref('jobs').once('value');
  cachedJobs = snapshot.exists() ? snapshot.val() : null;
  cachedAt = Date.now();
  return cachedJobs;
}

/**
 * Look up a single job by id. Uses Object.hasOwn so inherited keys
 * ("__proto__", "constructor", "toString") can't masquerade as listings.
 * Returns null when the id doesn't name a real job.
 */
export async function getJobById(jobId) {
  const jobs = await getJobs();
  if (!jobs || typeof jobId !== 'string' || !Object.hasOwn(jobs, jobId)) {
    return null;
  }
  const job = jobs[jobId];
  return job && typeof job === 'object' ? job : null;
}
