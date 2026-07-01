import React, { useState } from "react";
import iconCbn from "../assets/iconCbn.png";
import iconNdic from "../assets/iconNdic.png";
import banner from "../assets/banner.png";
import fone from "../assets/fone.png";
import iconemail from "../assets/icon-email.png";
import Modal from "./Modal";

const Hero = () => {
  const [modalOpen, setModalOpen] = useState(false);

  function handleModal() {
    setModalOpen(!modalOpen);
  }

  return (
    <div className="flex flex-col mt-25 md:mt-0  md:ml-0 lg:ml-0  md:flex-row-reverse md:pl-0 lg:pl-20 md:pt-0  lg:pt-20  md:bg-[#eff1ee] font-sans relative ">
      <div className="bg-[#e6f7ee] md:bg-[#eff1ee]  w-full  md:w-1/2  ">
        {" "}
        <img
          className=" pl-12 pt-15 md:px-0 md:py-0  md:w-[54%]  lg:w-[53%] z-10 md:absolute  right-0 bottom-0 "
          src={banner}
          alt="Banner"
        />
      </div>

      <div className="flex flex-col pl-10 py-10 md:pl-20 md:py-20  lg:py-0 lg:pl-10 gap-10 md:gap-3 lg:gap-5 md:w-1/2  ">
        <h1 className="text-[7vw] md:text-[4.5vw] lg:text-[4.5vw] font-extrabold text-[#210f60] leading-10  lg:leading-normal">
          Reliable, Fast &  <br className="hidden md:block" />   Safe <br className="md:hidden" /> Payments
        </h1>
        <p className="md:text-[1.3vw]  text-[#210f60] font-medium">
          Get omnichannel payment solutions to grow
          <span className="hidden ">
            {" "} your <br />
          </span>
          <span className="md:inline ">
         {" "}  your <br />  business
          </span>
          {" "}
          better!{" "}
        </p>

        <div className="flex flex-col gap-2 whitespace-nowrap md:hidden">
          <p className="inline-flex items-center gap-1 text-[#000000a6] text-[3vw] font-medium">
            Fully Licensed by the CBN{" "}
            <img className="h-7 w-7" src={iconCbn} alt="iconCbn" />
          </p>
          <p className="inline-flex gap-2 items-center text-[#000000a6] text-[3vw]  font-medium ">
            Deposits Insured by{" "}
            <img className="h-7 w-14" src={iconNdic} alt="iconNdic" />
          </p>
        </div>
        <button
          className="bg-[#1DCF9F] w-65 h-17 mb-10 items-center justify-center text-white font-bold
        text-2xl rounded-full cursor-pointer md:hidden"
        >
          Contact Us{" "}
        </button>

        {/* larger screens only  */}
        <button
          onClick={handleModal}
          className=" hidden md:block bg-[#1DCF9F] w-65 h-15  items-center justify-center text-white font-bold
         rounded-full cursor-pointer  md:w-40 md:h-10 lg:w-64 lg:h-14 text-[2vw] lg:mb-10"
        >
          Contact Us{" "}
        </button>

        <div className="gap-2 whitespace-nowrap hidden md:flex text-[1.5vw] lg:text-[1.2vw] lg:pb-10"> 
          <p className="inline-flex items-center gap-1 text-[#210f60] font-extrabold   ">
            <span className="md:hidden"> Fully </span> Licensed by the CBN{" "}
            <img className=" w-[2.3vw]" src={iconCbn} alt="iconCbn" />
          </p>{" "}
          |
          <p className="inline-flex gap-2 items-center text-[#210f60] font-extrabold ">
            <span className="md:hidden"> Deposits </span> Insured by{" "}
            <img className="w-[3vw]" src={iconNdic} alt="iconNdic" />
          </p>
        </div>
      </div>
      {/* Modal */}
      {modalOpen && <Modal handleModal={handleModal} />}
    </div>
  );
};

export default Hero;
