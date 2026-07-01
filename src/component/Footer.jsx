import React from "react";
import logowhite from "../assets/logowhite.png";
import iconLocation from "../assets/iconLocation.png";
import iconFacebook from "../assets/iconFacebook.png";
import iconTwitter from "../assets/iconTwitter.png";
import iconInsta from "../assets/iconInsta.png";
import opay from "../assets/opay.png";
const Footer = () => {
  return (
    <>
      <div className="w-full  bg-[#210f60] pt-6 px-[35.4667px] pb-[73.8889px] flex flex-col text-white md:hidden ">
        <img
          src={logowhite}
          alt="OPay Logo"
          className="w-[221.64px] h-[44.33px] mb-[29.5556px] items-center"
        />
        <div className="flex flex-col border-b-[0.5px] border-[#ffffff20] ">
          <div className="flex flex-row gap-2 pb-9 ">
            <img src={iconLocation} alt="Location Icon" />
            <p className=" text-[17.33px] underline ">Lagos</p>
          </div>
          <h1 className="text-[18px]  mb-3  text-white">
            {" "}
            Plot 9, Dr. Nurudeen Olowopopo Avenue, Central <br /> Business
            District, Alausa 100212, Ikeja, Lagos, Nigeria
          </h1>
          <h1 className="text-[18px]  mb-7  text-white">
            Over 24 physical branches across the nation.
          </h1>
        </div>

        <div className="flex flex-col gap-2 pt-9 ">
          <h1 className="text-[18px] font-semibold mb-3">Contact with us</h1>
          <h1 className="text-[20.3px]  mb-7 text-white">
            EMAIL: pos-service@opay-inc.com
          </h1>
          <div className="flex flex-row ml-0">
            <a
              href="https://www.instagram.com/opay/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="w-10.5 h-10.5  cursor-pointer"
                src={iconInsta}
                alt="Instagram Icon"
              />
            </a>
            <a
              href="https://www.facebook.com/opay/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="w-10.5 h-10.5 ml-5 cursor-pointer"
                src={iconFacebook}
                alt="Facebook Icon"
              />
            </a>
            <a
              href="https://twitter.com/opay/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="w-10.5 h-10.5 ml-5 cursor-pointer"
                src={iconTwitter}
                alt="Twitter Icon"
              />
            </a>
          </div>
        </div>
      </div>

      {/* for md and larger sreen */}
      <div className=" hidden w-full  bg-[#210f60]  flex-row text-white  md:flex md:px-25.75 pt-10">
        <div className="w-[25%] flex items-center justify-center">
          <img
            src={opay}
            alt="OPay Logo"
            className="w-31 h-21.25 mb-[29.5556px] items-center mr-25.75"
          />
        </div>

        <div className="flex flex-col w-[75%] border-b-[0.5px] border-[#ffffff80] ">
          <div className="grid grid-cols-3 gap-5 border-b-2 border-[#ffffff80] pb-4">
            <span className="text-[2vw] text-start font-bold cursor-pointer hover:text-[#1dcf9f]">
              Payment
            </span>
            <span className="text-[2vw]  text-center font-bold cursor-pointer hover:text-[#1dcf9f]">
              Solutions
            </span>
            <span className="text-[2vw] text-end font-bold cursor-pointer hover:text-[#1dcf9f]">
              About OPay
            </span>
          </div>
          <div>
            <div className="flex flex-row pt-7.75 pb-4 justify-between">
              <div className="flex flex-col gap-2 pb-9 ">
                <div className="flex flex-row  ">
                  <img
                    src={iconLocation}
                    alt="Location Icon"
                    className="w-5 h-5  mr-3 cursor-pointer"
                  />
                  <p className=" md:text-[1.5vw] lg:text-[1vw] font-bold underline ">
                    Lagos
                  </p>
                </div>
                <h1 className="md:text-[1.5vw] lg:text-[1vw]  mb-2  text-white">
                  {" "}
                  Plot 9, Dr. Nurudeen Olowopopo Avenue, Central Business
                  District, Alausa 100212, <br /> Ikeja, Lagos, Nigeria
                </h1>
                <h1 className="md:text-[1.5vw] lg:text-[1vw]   text-white">
                  Over 24 physical branches across the nation.
                </h1>
              </div>

              <div className="flex flex-col ">
                <h1 className="md:text-[1.5vw] lg:text-[1vw]   ">
                  Contact with us
                </h1>
                <h1 className="md:text-[1.5vw] lg:text-[1vw]   mb-4 text-white">
                  pos-service@opay-inc.com
                </h1>
                <div className="flex flex-row ">
                  <a
                    href="https://www.instagram.com/opay/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      className="w-5.5 h-5.5 ml-3 cursor-pointer"
                      src={iconInsta}
                      alt="Instagram Icon"
                    />
                  </a>
                  <a
                    href="https://www.facebook.com/opay/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      className="w-5.5 h-5.5 ml-3 cursor-pointer"
                      src={iconFacebook}
                      alt="Facebook Icon"
                    />
                  </a>
                  <a
                    href="https://twitter.com/opay/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      className="w-5.5 h-5.5 ml-3 cursor-pointer"
                      src={iconTwitter}
                      alt="Twitter Icon"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
