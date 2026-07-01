import React from "react";
import Button from "./button";

const CallToAction = () => {
 
  return (
    <div className="w-full flex flex-col items-center justify-center py-10  mb-15 lg:mb-30  ">
      <h1 className=" w-[80%] lg:w-182.5  text-[3.5vw]  lg:text-[39px] font-bold text-center  py-2 md:py-10 lg:whitespace-nowrap lg:text-[#210f60] lg:font-extrabold ">
        Join Us & Grow Your Business Faster{" "}
      </h1>
       <Button/>
    </div>
  );
};

export default CallToAction;
