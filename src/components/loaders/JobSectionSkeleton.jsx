import JobCardSkeleton from "./JobCardSkeleton";

const JobSectionSkeleton = ({ title }) => {
  return (
    <div>
      <p className="text-lg font-medium text-dark-gray px-1 mb-3">{title}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <JobCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
};

export default JobSectionSkeleton;
