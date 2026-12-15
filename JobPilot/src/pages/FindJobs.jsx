
import { Search } from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import JobCard from "../components/dashboard/JobCard";
import jobs from "../data/jobs";

function FindJobs() {
  return (
    <DashboardLayout>
      <div className="find-jobs-page">

        {/* Page Header */}
        <div className="find-jobs-header">
          <div>
            <h2>Find Jobs</h2>
            <p>
              Discover opportunities that match your skills.
            </p>
          </div>
        </div>

        {/* Job Search */}
        <div className="job-search-section">
          <div className="job-search-input">
            <Search size={20} />

            <input
              type="text"
              placeholder="Job title, keywords, or company"
            />
          </div>

          <button className="job-search-btn">
            Search Jobs
          </button>
        </div>

        {/* Job Filters */}
        <div className="job-filters">
          <select defaultValue="">
            <option value="" disabled>Location</option>
            <option value="remote">Remote</option>
            <option value="onsite">On-site</option>
            <option value="hybrid">Hybrid</option>
          </select>

          <select defaultValue="">
            <option value="" disabled>Job Type</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>

          <select defaultValue="">
            <option value="" disabled>Experience Level</option>
            <option value="entry">Entry Level</option>
            <option value="mid">Mid Level</option>
            <option value="senior">Senior Level</option>
          </select>

          <select defaultValue="">
            <option value="" disabled>Salary Range</option>
            <option value="0-30000">$0 - $30,000</option>
            <option value="30000-60000">$30,000 - $60,000</option>
            <option value="60000+">$60,000+</option>
          </select>
        </div>

        {/* Job Listings */}
        <div className="job-listings-header">
          <h3>Available Jobs</h3>
          <p>{jobs.length} jobs found</p>
        </div>

        <div className="job-listings">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
}

export default FindJobs;
