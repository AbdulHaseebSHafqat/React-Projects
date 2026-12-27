
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Search,
} from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import { useApplications } from "../context/ApplicationsContext";

function MyApplications() {
  const { applications } = useApplications();

  return (
    <DashboardLayout>
      <div className="find-jobs-page">

        {/* Page Header */}
        <div className="find-jobs-header">
          <div>
            <h2>My Applications</h2>
            <p>Track and manage your job applications.</p>
          </div>
        </div>

        {/* Application Count */}
        <div className="job-listings-header">
          <h3>All Applications</h3>
          <p>{applications.length} applications</p>
        </div>

        {/* Applications List */}
        <div className="job-listings">
          {applications.length > 0 ? (
            applications.map((application) => (
              <div
                className="job-card"
                key={application.id}
              >
                <div className="job-card-top">
                  <div className="job-card-icon">
                    <BriefcaseBusiness size={22} />
                  </div>

                  <span
                    className={`application-status ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </div>

                <div className="job-card-info">
                  <h3>{application.position}</h3>
                  <p>{application.company}</p>

                  <div className="job-card-details">
                    <span>
                      <MapPin size={15} />
                      {application.location}
                    </span>

                    <span>{application.type}</span>

                    <span>
                      <CalendarDays size={15} />
                      {application.date}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-jobs-found">
              <Search size={40} />

              <h3>No Applications Yet</h3>

              <p>
                You haven't applied for any jobs yet.
                Explore Find Jobs and apply for opportunities.
              </p>
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
}

export default MyApplications;
