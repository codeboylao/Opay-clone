import React from "react";
import fone from "../assets/fone.png";
import iconemail from "../assets/icon-email.png";

const Modal = ({ handleModal }) => {
  return (
    <div>
      <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-30">
        <div className=" w-full fixed top-1/2 left-0 h-1/2 lg:w-187.5 Lg:h-80 lg:static bg-white lg:px-8 rounded-lg">
          <div className=" h-21.5  lg:w-165 flex lg:flex-row justify-between items-center lg:h-16 border-b border-[#e6e6e6] text-center relative">
            <h1 className="text-[25px] lg:text-[19px]   font-bold inline whitespace-nowrap absolute left-[30%] lg:static lg:left-0">
              Contact Opay
            </h1>
            <button
              onClick={handleModal}
              className=" hidden lg:flex text-[14px] w-11 h-4 font-semibold text-[#1DCF9F] cursor-pointer"
            >
              Cancel
            </button>

            {/* small screen close button */}
            <button
              onClick={handleModal}
              className=" text-[29px] absolute right-10 lg:hidden   font-semibold text-[#bebaba]"
            >
              X
            </button>
          </div>
          <div className="flex flex-col items-center justify-center mt-6 ">
            {" "}
            <div className="w-120.5 h-16 bg-[#f9f8f8] flex justify-between lg:justify-start items-center lg:py-5 lg:pl-3  pt-3 pb-9 mb-2 font-semibold cursor-pointer lg:border-0 border-b border-black/30">
              {" "}
              <img src={fone} alt="Phone Icon" className="w-10 h-6 px-2" /> 0700
              8888329{" "}
              <a
                className="w-22.75 h-12 text-[20px] text-center pt-2 bg-[#1DCF9F] text-white cursor-pointer lg:hidden rounded-full "
                href="tel:+2347008888329"
              >
                {" "}
                Call{" "}
              </a>
            </div>{" "}
            <div className="w-120.5 h-16 bg-[#f9f8f8] flex  items-center lg:py-5 lg:pl-3  pt-3 pb-9 font-bold cursor-pointer lg:border-0 border-b border-black/30">
              {" "}
              <img
                src={iconemail}
                alt="Email Icon"
                className="w-10 h-6 px-2"
              />{" "}
              pos-service@opay-inc.com{" "}
            </div>{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
