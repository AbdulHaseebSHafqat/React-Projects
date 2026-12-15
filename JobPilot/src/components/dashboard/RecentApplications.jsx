
import { ExternalLink } from "lucide-react";

const applications = [
  {
    id: 1,
    company: "Google",
    position: "Frontend Developer",
    date: "Dec 12, 2026",
    status: "Interview",
  },
  {
    id: 2,
    company: "Microsoft",
    position: "React Developer",
    date: "Dec 10, 2026",
    status: "Applied",
  },
  {
    id: 3,
    company: "Amazon",
    position: "Software Engineer",
    date: "Dec 08, 2026",
    status: "Rejected",
  },
];

function RecentApplications() {
  return (
    <div className="recent-applications">
      <div className="section-header">
        <h3>Recent Applications</h3>
        <button>View All</button>
      </div>

      <div className="applications-list">
        {applications.map((application) => (
          <div className="application-item" key={application.id}>
            <div className="application-info">
              <h4>{application.position}</h4>
              <p>{application.company}</p>
            </div>

            <p className="application-date">
              {application.date}
            </p>

            <span
              className={`application-status ${application.status.toLowerCase()}`}
            >
              {application.status}
            </span>

            <ExternalLink size={18} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentApplications;
