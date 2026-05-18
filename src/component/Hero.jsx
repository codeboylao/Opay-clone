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
    <div className="flex flex-col mt-25 lg:mt-0  lg:flex-row-reverse gap-0 lg:pl-40 lg:pt-10  lg:bg-[#eff1ee] font-sans">
      <div className="bg-[#e6f7ee] lg:bg-[#eff1ee] overflow-hidden w-full h-auto ">
        {" "}
        <img
          className="pl-12 pt-15 lg:pt-25 lg:pl-0"
          src={banner}
          alt="Banner"
        />
      </div>
      <div className="flex flex-col pl-10 pt-10 lg:pl-0 gap-10 ">
        <h1 className="text-5xl font-bold text-[#210f60] lg:text-7xl ">
          Reliable, Fast & Safe <br className="lg:hidden" /> Payments
        </h1>
        <p className="text-2xl font-semibold text-[#cdc4f0]  lg:text-[#351b94]">
          Get omnichannel payment solutions to grow
          <span className="hidden lg:inline">
            {" "}
            your <br />
          </span>
          <span className="lg:hidden">
            <br /> your
          </span>
          business better!{" "}
        </p>

        <div className="flex flex-col gap-2 whitespace-nowrap lg:hidden">
          <p className="inline-flex items-center gap-1 text-[#000000a6] text-lg">
            Fully Licensed by the CBN{" "}
            <img className="h-7 w-10" src={iconCbn} alt="iconCbn" />
          </p>
          <p className="inline-flex gap-2 items-center text-[#000000a6] text-lg">
            Deposits Insured by{" "}
            <img className="h-7 w-14" src={iconNdic} alt="iconNdic" />
          </p>
        </div>
        <button
          className="bg-[#1DCF9F] w-65 h-17 mb-10 items-center justify-center text-white font-bold
        text-2xl rounded-full cursor-pointer lg:hidden"
        >
          Contact Us{" "}
        </button>

        {/* larger screens only  */}
        <button
          onClick={handleModal}
          className=" hidden lg:block bg-[#1DCF9F] w-65 h-15  items-center justify-center text-white font-bold
         rounded-full cursor-pointer  lg:w-58.5 lg:h-14.5 text-[25.0249px]"
        >
          Contact Us{" "}
        </button>

        <div className="gap-2 whitespace-nowrap hidden lg:flex ">
          <p className="inline-flex items-center gap-1 text-[#210f60] font-bold text-lg">
            <span className="lg:hidden"> Fully </span> Licensed by the CBN{" "}
            <img className="h-7 w-10" src={iconCbn} alt="iconCbn" />
          </p>{" "}
          |
          <p className="inline-flex gap-2 items-center text-[#210f60] font-bold text-lg">
            <span className="lg:hidden"> Deposits </span> Insured by{" "}
            <img className="h-7 w-14" src={iconNdic} alt="iconNdic" />
          </p>
        </div>
      </div>
      {/* Modal */}
      {modalOpen && <Modal handleModal={handleModal} />}
    </div>
  );
};

export default Hero;
