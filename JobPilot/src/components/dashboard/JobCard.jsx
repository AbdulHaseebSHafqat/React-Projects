
import {
  MapPin,
  BriefcaseBusiness,
  Bookmark,
} from "lucide-react";

import { useSavedJobs } from "../../context/SavedJobsContext";

function JobCard({ job }) {
  const { savedJobs, saveJob, removeJob } = useSavedJobs();

  const isSaved = savedJobs.some(
    (savedJob) => savedJob.id === job.id
  );

  function handleSaveJob() {
    if (isSaved) {
      removeJob(job.id);
    } else {
      saveJob(job);
    }
  }

  return (
    <div className="job-card">
      <div className="job-card-top">
        <div className="job-card-icon">
          <BriefcaseBusiness size={22} />
        </div>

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

        <button className="apply-job-btn">
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default JobCard;
