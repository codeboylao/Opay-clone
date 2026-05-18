import { useState } from "react";
import React from "react";
import telphone from "../assets/telphone.png";
import Modal from "./Modal";
const CallToAction = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleModal = () => {
    setModalOpen(!modalOpen);
  };
  return (
    <div className="w-full flex flex-col items-center justify-center mb-15 lg:mb-30  ">
      <h1 className=" w-140 lg:w-182.5 h-50 text-[21px]  lg:text-[39px] font-bold text-center pt-11.75  lg:whitespace-nowrap lg:text-[#210f60] lg:font-extrabold ">
        Join Us & Grow Your Business Faster{" "}
      </h1>

      <button
        onClick={handleModal}
        className="w-115 lg:w-151.5 h-16 lg:h-22 bg-[#1DCF9F] hover:bg-[#1AA885] cursor-pointer text-white font-bold flex items-center justify-center rounded-full text-3xl lg:text-[32px] "
      >
        {" "}
        <img
          className="w-11 h-11 mr-1 lg:w-18.75 lg:h-18.75"
          src={telphone}
          alt="telphone"
        />{" "}
        Contact OPay
      </button>
      {modalOpen && <Modal handleModal={handleModal} />}
    </div>
  );
};

export default CallToAction;
