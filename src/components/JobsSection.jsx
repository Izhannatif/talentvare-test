import JobCard  from "./JobCard";

const JobSection = ({ title, jobs, linkText }) => {
  if (!jobs.length) return null;

  return (
    <div>
      <div className="flex gap-2 items-center mb-3">
        <p className="text-lg font-medium text-dark-gray px-1">{title}</p>
        <a href="#" className="text-sm text-blue underline font-medium">
          {linkText}
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-5">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};
export default JobSection;
