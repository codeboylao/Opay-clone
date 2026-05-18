import React from "react";
import fuhao from "../assets/fuhao.png";

const Reviews = () => {
  return (
    <div className="w-114.25 lg:w-270.25 h-144.5 m-auto lg:h-50  grid grid-cols-1 gap-4 mt-16.25 lg:mt-52.25 lg:grid-cols-3 lg:gap-10 lg:mb-20">
      <div className="flex flex-col relative  bg-[#F8F8FA]  justify-center pt-5 lg:pt-1 px-5 lg:w-90 ">
        <h1 className="w-114.25 lg:w-79.25  text-[#210F60] pb-[11.1333px] text-[24px] font-bold">
          Joshua{" "}
        </h1>
        <img
          src={fuhao}
          className=" absolute w-[55.66px] lg:w-17.75 h-[55.66px] lg:h-17.75 top-3.75 lg:top-1.25 right-2.5 "
        />
        <p className="w-108.25 lg:w-79.25  h-[78.89px]  lg:h-[53.63px] text-[#000000D9] text-[14.7px]  lg:text-sm font-semibold ">
          Kudos to OPay. I've been using OPay for two years now and I must say
          their transfer services are seamless and swift.
        </p>
      </div>
      <div className="flex flex-col relative  bg-[#F8F8FA]  justify-center rounded-[10px] pt-5 px-5 lg:w-90">
        <h1 className="w-114.25 lg:w-79.25  text-[#210F60] pb-[11.1333px] text-[24px] font-bold">
          Ifeanyi{" "}
        </h1>
        <img
          src={fuhao}
          className=" absolute w-[55.66px] lg:w-17.75 h-[55.66px] lg:h-17.75 top-3.75 right-2.5 "
        />
        <p className="w-108.25 lg:w-79.25  h-[78.89px] lg:h-[53.63px] text-[#000000D9] text-[14.7px]  lg:text-sm font-semibold ">
          I'm giving OPay five stars because of its seamless services! The best
          experience so far.
        </p>
      </div>
      <div className="flex flex-col relative  bg-[#F8F8FA]  justify-center rounded-[10px] pt-5 px-5 lg:w-90">
        <h1 className="w-114.25 lg:w-79.25  text-[#210F60] pb-[11.1333px] text-[24px] font-bold">
          {" "}
          Ibrahim{" "}
        </h1>
        <img
          src={fuhao}
          className=" absolute w-[55.66px] lg:w-17.75 h-[55.66px] lg:h-17.75 top-3.75 right-2.5 "
        />
        <p className="w-108.25 lg:w-79.25 h-[78.89px] lg:h-[53.63px] text-[#000000D9] text-[14.7px]  lg:text-sm font-semibold ">
          OPay helps make my daily business easier with its POS machines. The
          collection is fast and it drops to my account instantly.
        </p>
      </div>
    </div>
  );
};

export default Reviews;
