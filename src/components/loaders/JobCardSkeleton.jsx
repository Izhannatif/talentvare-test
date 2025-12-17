const JobCardSkeleton = () => {
  return (
    <div className="w-full h-full bg-white p-5 rounded-2xl border-2 border-light-gray/20 animate-pulse">
      <div className="flex flex-col gap-4">
        <div className="flex gap-3 items-center">
          <div className="w-12 h-12 rounded-2xl bg-gray-200" />
          <div className="flex flex-col gap-2 flex-1">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-200 rounded w-1/2" />
          </div>
        </div>

        <div className="h-3 bg-gray-200 rounded w-2/3" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />

        <div className="flex gap-4 mt-2">
          <div className="flex-1 h-9 bg-gray-200 rounded-xl" />
          <div className="h-9 w-9 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
};
export default JobCardSkeleton;