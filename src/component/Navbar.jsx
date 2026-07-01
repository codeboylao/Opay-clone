import React, { useState } from "react";
import opayLogo from "../assets/opayLogo.png";
import iconMenu from "../assets/iconMenu.png";
import iconClose from "../assets/iconClose.png";
import iconRightArrow from "../assets/iconRightArrow.png";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const navLinks = [
    { name: "Home", link: "/" },
    { name: "Payments", link: "/payments" },
    { name: "Solutions", link: "/solutions" },
    { name: "About Us", link: "/aboutus" },
  ];
  return (
    <nav className="flex justify-between  items-center md:justify-between right-0 top-0 left-0 fixed py-7 pl-10 lg:pl-0  z-20 bg-white md:py-4  md:static  md:mx-10 lg:mx-30  ">
      <div className="w-[50%] pr-10 md:w-[25%] flex items-center ">
        <img src={opayLogo} alt="logo" />
      </div>
      <ul className="  hidden md:flex md:flex-row  md:gap-10 md:pr-0 whitespace-nowrap mr-20 md:mr-0  lg:gap-10">
        {navLinks.map((navLink, index) => (
          <li
            key={index}
            className={`font-semibold text-[#262626] cursor-pointer hover:text-[#1DCF9F] lg:font-medium `}
          >
            <NavLink
              to={navLink.link}
              className={({ isActive }) =>
                ` text-xs lg:text-lg 
             ${isActive ? "border-b-4 border-[#1DCF9F] text-[#210F60]" : ""} `
              }
            >
              {navLink.name}{" "}
            </NavLink>
          </li>
        ))}
      </ul>
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden w-[10%]"
      >
        <img
          src={isMenuOpen ? iconClose : iconMenu}
          alt="logo"
          className="w-[70%]"
        />
      </button>

      {/* mobile menu */}
      {isMenuOpen && (
        <ul className=" absolute top-20 left-0 w-full bg-[#21c790] flex flex-col md:hidden z-10 ">
          {navLinks.map((navLink, index) => (
            <li
              className="py-5 px-10 text-white text-xl font-semiboldbold flex justify-between items-center border-b border-white/20"
              key={index}
            >
              <a href={navLink.link}>{navLink.name}</a>
              <img
                src={iconRightArrow}
                alt="rightArrow"
                className="w-10 text-white "
              />
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
