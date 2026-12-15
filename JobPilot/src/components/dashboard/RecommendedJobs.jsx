
import { MapPin, BriefcaseBusiness, ArrowUpRight } from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Remote",
    type: "Full-time",
    match: "95%",
  },
  {
    id: 2,
    title: "React Developer",
    company: "Microsoft",
    location: "New York",
    type: "Full-time",
    match: "90%",
  },
  {
    id: 3,
    title: "Junior Web Developer",
    company: "Amazon",
    location: "Remote",
    type: "Contract",
    match: "85%",
  },
];

function RecommendedJobs() {
  return (
    <section className="recommended-jobs">
      <div className="section-header">
        <h3>Recommended Jobs</h3>
        <button>View All</button>
      </div>

      <div className="recommended-jobs-list">
        {jobs.map((job) => (
          <div className="recommended-job-item" key={job.id}>
            <div className="job-icon">
              <BriefcaseBusiness size={22} />
            </div>

            <div className="job-info">
              <h4>{job.title}</h4>
              <p>{job.company}</p>

              <div className="job-details">
                <span>
                  <MapPin size={14} />
                  {job.location}
                </span>

                <span>{job.type}</span>
              </div>
            </div>

            <div className="job-match">
              <span>{job.match} Match</span>
              <ArrowUpRight size={18} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecommendedJobs;
