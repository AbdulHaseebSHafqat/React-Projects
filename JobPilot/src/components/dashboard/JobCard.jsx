
import {
  MapPin,
  BriefcaseBusiness,
  Bookmark,
} from "lucide-react";

import { useSavedJobs } from "../../context/SavedJobsContext";
import { useApplications } from "../../context/ApplicationsContext";

function JobCard({ job }) {
  // Saved Jobs Context
  const { savedJobs, saveJob, removeJob } = useSavedJobs();

  // Applications Context
  const { applications, applyForJob } = useApplications();

  // Check if job is already saved
  const isSaved = savedJobs.some(
    (savedJob) => savedJob.id === job.id
  );

  // Check if job is already applied
  const isApplied = applications.some(
    (application) => application.jobId === job.id
  );

  // Save / Unsave Job
  function handleSaveJob() {
    if (isSaved) {
      removeJob(job.id);
    } else {
      saveJob(job);
    }
  }

  // Apply for Job
  function handleApply() {
    if (isApplied) {
      alert("You have already applied for this job.");
      return;
    }

    applyForJob(job);

    alert("Application submitted successfully!");
  }

  return (
    <div className="job-card">

      <div className="job-card-top">
        <div className="job-card-icon">
          <BriefcaseBusiness size={22} />
        </div>

        {/* Save Job Button */}
        <button
          className={`save-job-btn ${isSaved ? "saved" : ""}`}
          onClick={handleSaveJob}
          title={isSaved ? "Remove saved job" : "Save job"}
        >
          <Bookmark
            size={20}
            fill={isSaved ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="job-card-info">
        <h3>{job.title}</h3>
        <p>{job.company}</p>

        <div className="job-card-details">
          <span>
            <MapPin size={15} />
            {job.location}
          </span>

          <span>{job.type}</span>
          <span>{job.salary}</span>
        </div>

        <p className="job-description">
          {job.description}
        </p>
      </div>

      <div className="job-card-footer">
        <span className="job-match">
          {job.match} Match
        </span>

        {/* Apply Job Button */}
        <button
          className="apply-job-btn"
          onClick={handleApply}
          disabled={isApplied}
        >
          {isApplied ? "Applied" : "Apply Now"}
        </button>
      </div>

    </div>
  );
}

export default JobCard;
