import React from "react";

const Heading = ({ children, className = "" }) => {
  return (
    <div
      className={`w-full bg-[#FAFAFA] text-[#210F60] text-[7vw] md:text-[4vw] font-bold p-10 md:pt-20 md:pb-0 md:text-center ${className} `}
    >
      <div className="md:w-[85%] md:border-b-2 md:mx-auto leading-[10vw] md:leading-[5vw] md:pb-12">
        {children}
      </div>
    </div>
  );
};

export default Heading;
