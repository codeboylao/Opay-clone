import React, { useState } from "react";
import opayLogo from "../assets/opayLogo.png";
import iconMenu from "../assets/iconMenu.png";
import iconClose from "../assets/iconClose.png";
import iconRightArrow from "../assets/iconRightArrow.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { name: "Home", link: "/" },
    { name: "Payment", link: "/payment" },
    { name: "Solutions", link: "/solutions" },
    { name: "About Us", link: "/about" },
  ];
  return (
    <nav className="flex items-center justify-between bg-white py-7 lg:py-4 pl-10 fixed lg:static  lg:ml-30 top-0 left-0  right-0 z-20 ">
      <div className="w-[50%] pr-[10%] lg:w-85  ">
        <img src={opayLogo} alt="logo" />
      </div>
      <ul className="     hidden lg:flex lg:flex-row  lg:gap-20 md:pr-20 whitespace-nowrap mr-20">
        {navLinks.map((navLink, index) => (
          <li
            key={index}
            className=" w-13.75 h-6.5 font-semibold  text-[18px] text-[#262626] cursor-pointer hover:text-[#1DCF9F]"
          >
            <a href={navLink.link}>{navLink.name} </a>
          </li>
        ))}
      </ul>
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="lg:hidden w-[10%]"
      >
        <img
          src={isMenuOpen ? iconClose : iconMenu}
          alt="logo"
          className="w-[70%]"
        />
      </button>
      {isMenuOpen && (
        <ul className=" absolute top-20 left-0 w-full bg-[#21c790] flex flex-col lg:hidden z-10 ">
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
