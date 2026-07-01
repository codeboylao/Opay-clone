import React from "react";
import bannerGreen from "../assets/bannerGreen.png";
import opayMirror from "../assets/opayMirror.png";
import community from "../assets/community.png";
import diversity from "../assets/diversity.png";
import enterprenuer from "../assets/enterprenuer.png";
import innovation from "../assets/innovation.png";

const AboutUs = () => {
  const companyValues = [
    {
      title: "Entrepreneurship",
      description:
        "Create opportunities and solve pain points\n with collaboration and passion for the industry",
      image: enterprenuer,
    },
    {
      title: "Diversity",
      description:
        "Embrace people from diversified\n backgrounds and acknowledge the\n interdependence as humans",
      image: diversity,
    },
    {
      title: "Innovation",
      description:
        "Ride on advanced technologies to\n nourish an innovation-driven working\n environment",
      image: innovation,
    },
    {
      title: "Community",
      description:
        "Enhance our synergy by creating a\n vibrant community with great people and\n great cultures",
      image: community,
    },
  ];

  return (
    <div>
      <div className="w-full  bg-[#1dcf9f] md:h-screen bg-[url(/src/assets/bannerGreen.png)] bg-cover bg-center   ">
        <h1 className=" font-bold h-80   md:font-extrabold text-[#210f60] text-[7vw] md:text-[4.5vw] text-center pt-10 md:pt-25">
          {" "}
          About Us
        </h1>
      </div>

      <div className=" w-[90%] mx-auto -mt-50 md:-mt-75 lg:-mt-80 bg-white gap-10 md:gap-5 font-medium   flex flex-col-reverse  md:flex-row md:p-10  ">
        <div className="flex md:pt-20  pt-5 text-[3vw] md:text-[1.5vw] text-[#210F60] font-sans md:font-medium">
          OPay Digital Services Limited is a leading payment and financial
          <br className="hidden md:flex" /> service platform. Our mission is to
          drive financial inclusion by <br className="hidden md:flex" />{" "}
          providing efficient and convenient payment services, as we fully
          <br className="hidden md:flex" /> believe that no one should be denied
          access to participate in the
          <br className="hidden md:flex" /> world economy. As of now, we have
          offered accessible financial solutions to over 30 million consumers
          and 1 million businesses of <br className="hidden md:flex" /> all
          sizes.
          <br /> <br />
          We are a global company with footprints in many emerging markets
          <br className="hidden md:flex" />
          across Asia, Africa and Latin America. Our journey in Nigeria started{" "}
          <br className="hidden md:flex" /> in 2018 and we are strictly licensed
          and regulated by the Central <br className="hidden md:flex" /> Bank of
          Nigeria (CBN) and insured by the Nigeria Deposit Insurance{" "}
          <br className="hidden md:flex" /> Corporation (NDIC). Today in
          Nigeria, OPay Business has built the <br className="hidden md:flex" />{" "}
          largest business network with our merchants covering all 36 states.
        </div>
        <img
          src={opayMirror}
          alt="About Us"
          className=" h-[50vh] md:h-auto lg:h-auto md:rounded-lg shadow-md object-fit"
        />
      </div>

      <div className=" md:mx-5  lg:mx-30 py-10 md:py-20 flex flex-col items-center">
        <h1 className=" hidden md:block py-10  text-[#210f60] font-extrabold text-[4vw] mb-25">
          Company Values
        </h1>

        {companyValues.map((value, index) => (
          <div
            key={index}
            className={`flex flex-col-reverse  md:flex-row  md:gap-15 lg:gap-40  ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} md:mb-10  `}
          >
            <div className="flex px-10  py-10 md:p-0 lg:flex-col  flex-col md:justify-center md:w-1/2 ">
              <h2 className=" text-[#210f60]  pb-5 md:pb-0  font-extrabold  text-[4vw] md:text-[2.7vw]   md:mb-5">
                {value.title}
              </h2>
              <p className="text-[#575757]   text-[3.5vw]  font-medium md:text-[1.3vw] lg:text-[1vw]  lg:whitespace-pre-line">
                {value.description}
              </p>
            </div>

            <img
              src={value.image}
              alt={value.title}
              className=" w-full md:w-1/2 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
