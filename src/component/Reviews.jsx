import React from "react";
import fuhao from "../assets/fuhao.png";

const Reviews = () => {
  return (
    <div className=" grid grid-cols-1 mt-16.25 mx-5 lg:mx-20 md:mt-52.25 gap-10  md:grid-cols-3 md:gap-2 md:mb-10 md:mx-10">
      <div className="flex flex-col relative  bg-[#F8F8FA]  justify-center pt-5 md:py-10 px-5">
        <h1 className=" text-[#210F60] pb-[11.1333px] text-[20px] font-bold">
          Joshua{" "}
        </h1>
        <img
          src={fuhao}
          className=" absolute w-[55.66px] md:w-12.75 h-[55.66px] md:h-12.75 top-3.75 md:top-1.25 right-2.5 "
        />
        <p className="  text-[#000000D9] text-[16px]  md:text-[8px] lg:text-[.9vw] font-medium ">
          Kudos to OPay. I've been using OPay for two years{" "}
          <br className="md:hidden" /> now and I must say their transfer
          services are seamless <br className="md:hidden" /> and swift.
        </p>
      </div>
      <div className="flex flex-col relative  bg-[#F8F8FA]  justify-center rounded-[10px] pt-5 md:pt-2 px-5 ">
        <h1 className=" text-[#210F60] pb-[11.1333px] md:-mt-4.5 text-[21px] font-bold ">
          Ifeanyi{" "}
        </h1>
        <img
          src={fuhao}
          className=" absolute w-[55.66px] md:w-12.75 h-[55.66px] md:h-12.75 top-3.75 right-2.5 "
        />
        <p className=" text-[#000000D9] text-[16px]  md:text-[8px] font-medium lg:text-[.9vw] ">
          I'm giving OPay five stars because of its seamless services! The best
          experience so far.
        </p>
      </div>
      <div className="flex flex-col relative  bg-[#F8F8FA]  justify-center rounded-[10px] pt-5 px-5">
        <h1 className="  text-[#210F60] pb-[11.1333px] text-[21px] font-bold ">
          {" "}
          Ibrahim{" "}
        </h1>
        <img
          src={fuhao}
          className=" absolute w-[55.66px] md:w-12.75 h-[55.66px] md:h-12.75 top-3.75 right-2.5 "
        />
        <p className=" text-[#000000D9] text-[16px]  md:text-[8px] font-medium lg:text-[.9vw]">
          OPay helps make my daily business easier with its <br /> POS machines.
          The collection is fast and it drops to my <br /> account instantly.
        </p>
      </div>
    </div>
  );
};

export default Reviews;
