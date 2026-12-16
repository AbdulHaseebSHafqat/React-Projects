
import { createContext, useContext, useState } from "react";

const ApplicationsContext = createContext();

export function ApplicationsProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    const storedApplications = localStorage.getItem(
      "jobpilot-applications"
    );

    return storedApplications
      ? JSON.parse(storedApplications)
      : [];
  });

  function applyForJob(job) {
    const alreadyApplied = applications.some(
      (application) => application.jobId === job.id
    );

    if (alreadyApplied) {
      return false;
    }

    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      company: job.company,
      position: job.title,
      location: job.location,
      type: job.type,
      salary: job.salary,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: "Applied",
    };

    const updatedApplications = [
      ...applications,
      newApplication,
    ];

    setApplications(updatedApplications);

    localStorage.setItem(
      "jobpilot-applications",
      JSON.stringify(updatedApplications)
    );

    return true;
  }

  return (
    <ApplicationsContext.Provider
      value={{ applications, applyForJob }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  return useContext(ApplicationsContext);
}
