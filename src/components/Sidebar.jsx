import React from "react";
import data from "../assets/data.json";
const Sidebar = () => {
  return (
    <div className=" w-full lg:w-1/3  xl:w-1/4 2xl::w-1/5 flex flex-col gap-6">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
        <div className="h-24 bg-gray-200 w-full relative">
          <img
            loading="lazy"
            decoding="async"
            src={data.user.banner}
            alt="Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="px-5 pb-5 text-center relative">
          <div className="w-20 h-20 mx-auto -mt-10 mb-3 rounded-full border-4 border-white overflow-hidden shadow-md">
            <img
              loading="lazy"
              decoding="async"
              src={data.user.avatar}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">
            {data.user.name}
          </h2>
          <p className="text-sm font-medium text-dark-gray mt-1 leading-relaxed w-2/3 mx-auto">
            {data.user.role}
          </p>
          <p className="text-xs font-medium text-light-gray mt-1">
            {data.user.location}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100  overflow-hidden px-5 py-2">
        {data.stats.map((stat, index) => (
          <div
            key={index}
            className={`flex justify-between items-center py-4 ${
              index !== data.stats.length - 1
                ? "border-b border-soft-white"
                : ""
            }`}
          >
            <span className="text-sm font-medium text-gray-600">
              {stat.label}
            </span>
            <span className={`text-blue font-medium`}>{stat.value}</span>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex justify-between items-center cursor-pointer hover:bg-gray-50">
        <div>
          <h3 className="font-semibold text-gray-900 ">My calendar</h3>
          <p className="text-sm text-gray">Upcoming Interviews</p>
        </div>
        <img
          loading="lazy"
          decoding="async"
          src="../icons/chevron-icon.svg"
          alt=""
        />
      </div>
    </div>
  );
};

export default Sidebar;
