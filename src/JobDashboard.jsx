import React, { lazy, Suspense, useEffect, useState } from "react";
import data from "./assets/data.json"; //json based data file created using gpt, should have created one array for job and use categories instead but keeping it simple for now.
const Sidebar = lazy(() => import("./components/Sidebar"));
const JobSection = lazy(() => import("./components/JobsSection"));
import JobFilters from "./components/JobFilters";
import JobSectionSkeleton from "./components/loaders/JobSectionSkeleton";
import { motion, AnimatePresence } from "framer-motion"; // framer motion for transition when searching filtered jobs

export const getJobs = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, 800); // small delay to show skeleton loader since data is local
  });
};

const JobDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    keyword: "",
    location: "",
    role: "",
  });
  useEffect(() => {
    getJobs()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load jobs");
        setLoading(false);
      });
  }, []);

  // filtering jobs based on roles, location and keywords
  const filterJobs = (jobs) => {
    return jobs.filter((job) => {
      const matchesKeyword =
        !filters.keyword ||
        job.role.toLowerCase().includes(filters.keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.keyword.toLowerCase());

      const matchesLocation =
        !filters.location || job.location === filters.location;

      const matchesRole = !filters.role || job.role === filters.role;

      return matchesKeyword && matchesLocation && matchesRole;
    });
  };
  return (
    <div className="flex flex-col lg:flex-row gap-10">
      {/* Profile Sidebar */}
      <Sidebar />

      <div className="flex-1 pt-5">
        {/* Header Section */}
        <div className="mb-8">
          {data && (
            <h1 className="text-2xl font-semibold text-dark-gray flex items-center gap-2">
              Find your Dream Job,
              <span className="text-[#155bcb]">
                {data.user.name.split(" ")[0]}!
              </span>
            </h1>
          )}
          <p className="text-light-gray text-sm mt-1">
            Explore the latest job openings and apply for the best opportunities
            available today!
          </p>
        </div>

        {/* Search Bar / Filters */}
        {data && (
          <JobFilters
            tagData={data.tags}
            jobs={[
              ...data.featuredJobs,
              ...data.recommendedJobs,
              ...data.latestJobs,
            ]}
            filters={filters}
            setFilters={setFilters}
          />
        )}

        <div className="flex flex-col gap-5">
          {/* Featured Jobs */}

          <AnimatePresence>
            {loading ? (
              <JobSectionSkeleton
                key="featured-skeleton"
                title="Featured Jobs"
              />
            ) : filterJobs(data.featuredJobs).length > 0 ? (
              <motion.div
                key="featured"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <JobSection
                  title="Featured Jobs"
                  jobs={filterJobs(data.featuredJobs)}
                  linkText="See Featured Jobs"
                />
              </motion.div>
            ) : (
              <motion.p
                key="no-featured"
                className="text-center text-gray-500 py-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                No jobs found.
              </motion.p>
            )}
          </AnimatePresence>
          <div className="w-full h-px bg-light-gray/30"></div>

          {/* Recommended Jobs */}
          <AnimatePresence>
            {loading ? (
              <JobSectionSkeleton
                key="recommended-skeleton"
                title="Recommended Jobs"
              />
            ) : filterJobs(data.recommendedJobs).length > 0 ? (
              <motion.div
                key="recommended"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <JobSection
                  title="Recommended Jobs"
                  jobs={filterJobs(data.recommendedJobs)}
                  linkText="See Recommended Jobs"
                />
              </motion.div>
            ) : (
              <motion.p
                key="no-recommended"
                className="text-center text-gray-500 py-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                No jobs found.
              </motion.p>
            )}
          </AnimatePresence>
          <div className="w-full h-px bg-light-gray/30"></div>

          {/* Latest Jobs */}
          <AnimatePresence>
            {loading ? (
              <JobSectionSkeleton key="latest-skeleton" title="Latest Jobs" />
            ) : filterJobs(data.latestJobs).length > 0 ? (
              <motion.div
                key="latest"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <JobSection
                  title="Latest Jobs"
                  jobs={filterJobs(data.latestJobs)}
                  linkText="See Latest Jobs"
                />
              </motion.div>
            ) : (
              <motion.p
                key="no-latest"
                className="text-center text-gray-500 py-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                No jobs found.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default JobDashboard;
