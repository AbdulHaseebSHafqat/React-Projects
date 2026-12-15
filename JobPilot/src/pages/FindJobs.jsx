
import { useState } from "react";
import { Search } from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import JobCard from "../components/dashboard/JobCard";
import jobs from "../data/jobs";

function FindJobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedJobType, setSelectedJobType] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [selectedSalary, setSelectedSalary] = useState("");

  // Filter Jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation =
      selectedLocation === "" ||
      job.location === selectedLocation;

    const matchesJobType =
      selectedJobType === "" ||
      job.type.toLowerCase() === selectedJobType;

    const matchesExperience =
      selectedExperience === "" ||
      job.experience === selectedExperience;

    // Extract minimum and maximum salary from salary string
    const salaryNumbers = job.salary.match(/\d+/g)?.map(Number) || [];
    const minSalary = salaryNumbers[0] * 1000 || 0;
    const maxSalary = salaryNumbers[1] * 1000 || 0;

    let matchesSalary = true;

    if (selectedSalary === "0-30000") {
      matchesSalary = minSalary <= 30000;
    } else if (selectedSalary === "30000-60000") {
      matchesSalary = minSalary <= 60000 && maxSalary >= 30000;
    } else if (selectedSalary === "60000+") {
      matchesSalary = maxSalary >= 60000;
    }

    return (
      matchesSearch &&
      matchesLocation &&
      matchesJobType &&
      matchesExperience &&
      matchesSalary
    );
  });

  return (
    <DashboardLayout>
      <div className="find-jobs-page">

        {/* Page Header */}
        <div className="find-jobs-header">
          <div>
            <h2>Find Jobs</h2>
            <p>Discover opportunities that match your skills.</p>
          </div>
        </div>

        {/* Job Search */}
        <div className="job-search-section">
          <div className="job-search-input">
            <Search size={20} />

            <input
              type="text"
              placeholder="Job title, keywords, or company"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="job-search-btn">
            Search Jobs
          </button>
        </div>

        {/* Job Filters */}
        <div className="job-filters">

          {/* Location */}
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            <option value="Remote">Remote</option>
            <option value="New York">New York</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>

          {/* Job Type */}
          <select
            value={selectedJobType}
            onChange={(e) => setSelectedJobType(e.target.value)}
          >
            <option value="">All Job Types</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>

          {/* Experience Level */}
          <select
            value={selectedExperience}
            onChange={(e) => setSelectedExperience(e.target.value)}
          >
            <option value="">All Experience Levels</option>
            <option value="Entry Level">Entry Level</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Senior Level">Senior Level</option>
          </select>

          {/* Salary Range */}
          <select
            value={selectedSalary}
            onChange={(e) => setSelectedSalary(e.target.value)}
          >
            <option value="">All Salaries</option>
            <option value="0-30000">$0 - $30,000</option>
            <option value="30000-60000">$30,000 - $60,000</option>
            <option value="60000+">$60,000+</option>
          </select>

        </div>

        {/* Job Listings Header */}
        <div className="job-listings-header">
          <h3>Available Jobs</h3>
          <p>{filteredJobs.length} jobs found</p>
        </div>

        {/* Job Listings */}
        <div className="job-listings">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <div className="no-jobs-found">
              <Search size={40} />
              <h3>No Jobs Found</h3>
              <p>
                We couldn't find jobs matching your filters.
                Try changing your search criteria.
              </p>
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
}

export default FindJobs;
