import React from "react";
import data from "../assets/data.json";
const menuItems = [
  { title: "Find Jobs", link: "#", active: true },
  { title: "Top Companies", link: "#", active: false },
  { title: "Job Tracker", link: "#", active: false },
  { title: "My Calendar", link: "#", active: false },
  { title: "Documents", link: "#", active: false },
  { title: "Messages", link: "#", active: false },
  { title: "Notifications", link: "#", active: false },
];
const Navbar = () => {
  return (
    <div className="w-full px-12 bg-white max-h-20 py-4 ">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div>
            <img src="./logos/talentvare-logo.svg" alt="" />
          </div>
          <div className="hidden md:block">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.link} //should have used react router here but keeping it simple for now
                className={`mx-5 font-medium  hover:text-blue ${
                  item.active ? "text-blue" : "text-gray"
                }`}
              >
                {item.title}
              </a>
            ))}
          </div>
        </div>
        <div className="flex gap-5 items-center">
          <div className="flex gap-3 items-center bg-hard-white px-5 py-3 rounded-xl">
            <img className="" src="./icons/search-icon.svg" alt="" />
            <input
              type="text"
              name="search"
              placeholder="Search"
              className="outline-0 "
            />
          </div>
          <a href="#" className="px-5 py-3 bg-blue text-white rounded-xl hidden md:block">
            Reumse Builder
          </a>

          <div className="h-12 w-12 rounded-full bg-blue">
            <img src={data.user.avatar} alt= {data.user.name} className="w-full h-full object-cover rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
