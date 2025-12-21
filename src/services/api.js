// API service for job tracker backend communication

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

/**
 * Extract job details from a job URL
 * @param {string} url - The job posting URL
 * @returns {Promise<Object>} Extracted job details
 */
export const extractJobDetails = async (url) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs/extract`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to extract job details');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

/**
 * Save a job to the database
 * @param {Object} jobData - Job data to save
 * @returns {Promise<Object>} Saved job object
 */
export const saveJob = async (jobData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to save job');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

/**
 * Get all jobs from the database
 * @returns {Promise<Array>} Array of job objects
 */
export const getAllJobs = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch jobs');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

/**
 * Update job application status
 * @param {string} jobId - Job ID
 * @param {string} status - New status
 * @returns {Promise<Object>} Updated job object
 */
export const updateJobStatus = async (jobId, status) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update job status');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a job
 * @param {string} jobId - Job ID
 * @returns {Promise<void>}
 */
export const deleteJob = async (jobId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete job');
    }
  } catch (error) {
    throw error;
  }
};

