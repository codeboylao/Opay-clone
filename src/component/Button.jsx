import React, { useState } from "react";
import telphone from "../assets/telphone.png";
import Modal from "./Modal";

const Button = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleModal = () => {
    setModalOpen(!modalOpen);
  };
  return (
    <div>
      <button
        onClick={handleModal}
        className="w-110 md:w-115 lg:w-150 lg:py-12 h-20 md:h-16 bg-[#1DCF9F] hover:bg-[#1AA885] cursor-pointer text-white font-bold flex items-center justify-center rounded-full text-3xl md:text-[2.5vw] "
      >
        {" "}
        <img
          className="w-11 h-11 mr-1 md:w-12.75 md:h-12.75"
          src={telphone}
          alt="telphone"
        />{" "}
        Contact OPay
      </button>
      {modalOpen && <Modal handleModal={handleModal} />}
    </div>
  );
};

export default Button;
