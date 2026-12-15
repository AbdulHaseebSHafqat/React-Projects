
import { createContext, useContext, useState } from "react";

const SavedJobsContext = createContext();

export function SavedJobsProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState(() => {
    const storedJobs = localStorage.getItem("jobpilot-saved-jobs");

    return storedJobs ? JSON.parse(storedJobs) : [];
  });

  function saveJob(job) {
    const alreadySaved = savedJobs.some(
      (savedJob) => savedJob.id === job.id
    );

    if (alreadySaved) return;

    const updatedJobs = [...savedJobs, job];

    setSavedJobs(updatedJobs);

    localStorage.setItem(
      "jobpilot-saved-jobs",
      JSON.stringify(updatedJobs)
    );
  }

  function removeJob(jobId) {
    const updatedJobs = savedJobs.filter(
      (job) => job.id !== jobId
    );

    setSavedJobs(updatedJobs);

    localStorage.setItem(
      "jobpilot-saved-jobs",
      JSON.stringify(updatedJobs)
    );
  }

  return (
    <SavedJobsContext.Provider
      value={{ savedJobs, saveJob, removeJob }}
    >
      {children}
    </SavedJobsContext.Provider>
  );
}

export function useSavedJobs() {
  return useContext(SavedJobsContext);
}
