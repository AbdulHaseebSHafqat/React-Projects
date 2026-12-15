
import { Bookmark, Search } from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import JobCard from "../components/dashboard/JobCard";
import { useSavedJobs } from "../context/SavedJobsContext";

function SavedJobs() {
  const { savedJobs } = useSavedJobs();

  return (
    <DashboardLayout>
      <div className="find-jobs-page">

        {/* Page Header */}
        <div className="find-jobs-header">
          <div>
            <h2>Saved Jobs</h2>
            <p>
              Keep track of jobs you're interested in.
            </p>
          </div>
        </div>

        {/* Saved Jobs Count */}
        <div className="job-listings-header">
          <h3>Bookmarked Jobs</h3>
          <p>{savedJobs.length} jobs saved</p>
        </div>

        {/* Saved Jobs List */}
        <div className="job-listings">
          {savedJobs.length > 0 ? (
            savedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
              />
            ))
          ) : (
            <div className="no-jobs-found">
              <Bookmark size={40} />

              <h3>No Saved Jobs Yet</h3>

              <p>
                You haven't bookmarked any jobs.
                Explore Find Jobs and save opportunities
                you're interested in.
              </p>
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
}

export default SavedJobs;
