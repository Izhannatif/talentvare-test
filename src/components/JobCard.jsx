import React from "react";

const JobCard = ({ job }) => {
  return (
    <div className="w-full h-full bg-white p-5 rounded-2xl border-2 border-light-gray/20">
      <div className="flex flex-col gap-3">
        {job.promoted && <p className="text-xs font-semibold">Promoted</p>}
        <div className="w-full flex justify-start gap-3 items-center">
          <img
            className="w-12 max-h-12 p-2 rounded-2xl bg-soft-white object-contain"
            src={job.logo}
            loading="lazy"
            decoding="async"
            alt={`${job.company} Logo`}
          />
          <div>
            <p className="text-md font-medium mb-0.5">{job.role}</p>
            <p className="text-xs font-medium">{job.company}</p>
          </div>
        </div>
        <div className="flex flex-row gap-2 items-center">
          <img
            loading="lazy"
            decoding="async"
            src="../icons/location-icon.svg"
            alt="Location Pin Icon"
          />
          <span className="text-xs font-medium text-light-gray">
            {job.location}
          </span>
        </div>
        <div className="flex flex-row gap-2 items-center text-light-gray">
          <img
            loading="lazy"
            decoding="async"
            src="../icons/clock-icon.svg"
            alt="Clock Icon"
          />
          <span className="text-xs font-medium text-light-gray">
            {job.postedTime}
          </span>
          |{" "}
          <span className="text-blue font-medium">
            {job.applicants}&nbsp; applicants
          </span>
        </div>
        <div className="flex flex-row gap-5 items-center">
          <a
            href="#"
            className="flex-1 px-4 py-2 bg-blue text-white rounded-xl"
          >
            Apply Now
          </a>
          <img
            loading="lazy"
            decoding="async"
            className="h-5"
            src="../icons/save-icon.svg"
            alt="Save/Bookmark Icon"
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(JobCard);
