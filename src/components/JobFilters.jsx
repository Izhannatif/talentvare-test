import React, { useMemo } from "react";

const JobFilters = ({ tagData, jobs, filters, setFilters }) => {
  const locations = useMemo(() => {
    return [...new Set(jobs.map((job) => job.location))];
  }, [jobs]);

  const roles = useMemo(() => {
    return [...new Set(jobs.map((job) => job.role))];
  }, [jobs]);

  return (
    <>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-2 mb-4">
        {/* Keyword */}
        <div className="flex-1 w-full px-4 py-2">
          <input
            type="text"
            placeholder="Job Title, Company, or Keywords"
            value={filters.keyword}
            onChange={(e) =>
              setFilters({ ...filters, keyword: e.target.value })
            }
            className="w-full text-sm outline-none text-gray-700 placeholder-gray-400"
          />
        </div>

        <div className="h-8 w-px bg-gray-200 hidden md:block" />
        {/* Location dropdown */}
        <select
          id="location"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="w-full md:w-max px-4 py-2 text-sm mr-3 text-gray-600 outline-none bg-transparent cursor-pointer"
        >
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <div className="h-8 w-px bg-gray-200 hidden md:block" />

        {/* Job Type Dropdown */}
        <select
          id="role"
          value={filters.role}
          onChange={(e) => setFilters({ ...filters, role: e.target.value })}
          className="w-full md:w-max px-4 py-2 text-sm mr-3 text-gray-600 outline-none bg-transparent cursor-pointer"
        >
          <option value="">All Roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>

        <button
          onClick={() => console.log("Filters:", filters)}
          className="bg-[#155bcb] hover:bg-blue-700 text-white px-10 py-3 rounded-lg text-sm font-medium w-full md:w-auto"
        >
          Search
        </button>
      </div>

      {/* Tags */}
      <div className="flex items-center flex-wrap gap-3 mb-8 text-sm">
        <span className="text-gray-400">Similar:</span>
        {tagData.map((tag) => (
          <span
            key={tag}
            onClick={() => setFilters({ ...filters, keyword: tag })}
            className="border border-gray text-gray px-3 py-1 rounded-md cursor-pointer hover:bg-gray hover:text-white transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );
};

export default JobFilters;
