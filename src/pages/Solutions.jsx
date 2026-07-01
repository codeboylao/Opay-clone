import React from "react";
import Heading from "../component/Heading";
import solutionImg1 from "../assets/solutionImg1.png";
import solutionImg2 from "../assets/solutionImg2.png";
import solutionImg3 from "../assets/solutionImg3.png";
import solutionImg4 from "../assets/solutionImg4.png";
import solutionImg5 from "../assets/solutionImg5.png";
import solutionImg6 from "../assets/solutionImg6.png";
import item1 from "../assets/item-1.png";
import item2 from "../assets/item-2.png";
import item3 from "../assets/item-3.png";
import item4 from "../assets/item-4.png";
import item5 from "../assets/item-5.png";
import item6 from "../assets/item-6.png";
import Button from "../component/Button";

const Solutions = () => {
  const solutions = [
    {
      image: item1,
      title: "Digitize value\n chains",
      description:
        "Get different payment\n collection tools and integration\n  services to meet your specific\n  business needs.",
    },
    {
      image: item2,
      title: "Automate payment collection processes",
      description:
        "Avoid man-made mistakes\n  and enhance efficiency in\n collection, settlement &\n  reconciliation.",
    },
    {
      image: item3,
      title: "Eliminate potential business risks",
      description:
        "Enhance the security of funds\n  along your business operation\n  journey.",
    },
    {
      image: item4,
      title: "Expand sales\n channels",
      description:
        "Create your online website\n  with ease and manage\n  inventory, sales, and\n  customers anywhere you\n  want.",
    },
    {
      image: item5,
      title: "Enhance customer loyalty and improve repeat purchase rate",
      description:
        "Provide exceptional customer\n  experiences with loyalty\n  programs and reward systems",
    },
    { image: item6, title: ". . . . .", description: "" },
  ];
  return (
    <>
      <Heading className="bg-[url(/src/assets/bannerSolution.png)] bg-cover bg-center text-white  ">
        <div className=" border-b-2 pb-5  md:border-b-2  md:pb-14   md:mx-auto ">
          <span className="text-[#1DCF9F] "> Innovative </span> Payment
          Solutions <br className="md:hidden" /> for Your Business
        </div>

        <div className="text-[2.8vw] md:text-[1.2vw]  lg:text-md font-medium lg:whitespace-pre-line mt-8 pb-10 leading-7">
          By understanding your business models and identifying pain points,
          OPay Business provides customized industrial solutions with ready-made
          products to help you outpace competitors.
        </div>
      </Heading>
      <div className="grid grid-cols-2  -mt-15 mx-10  md:mx-10 lg:mx-35 md:grid md:grid-cols-3 gap-2 md:z-10 lg:-mt-15 mb-40">
        <img src={solutionImg1} alt="solution 1" />
        <img src={solutionImg2} alt="solution 2" />
        <img src={solutionImg3} alt="solution 3" />
        <img src={solutionImg4} alt="solution 4" />
        <img src={solutionImg5} alt="solution 5" />
        <img src={solutionImg6} alt="solution 6" />
      </div>

      {/* small device */}
      <div className=" mx-10 md:hidden ">
        {solutions
          .filter((_, index) => index !== 5)
          .map((item, index) => (
            <div className="flex flex-col mb-10">
              <img
                className="w-20 md:mb-9 mb-5"
                src={item.image}
                alt={`solution ${index + 1}`}
              />
              <h1 className=" text-[4.5vw] mb-5 md:text-2xl font-bold md:mb-7 text-[#210F60]">
                {item.title}
              </h1>
              <p className="text-[3.3vw] mb-5 text-xl text-[#575757] md:text-xl font-medium  ">
                {item.description}
              </p>
            </div>
          ))}
      </div>

      {/* md & larger screeen */}
      <div className=" hidden  md:grid md:grid-cols-3 md:gap-10 gap-30  md:mx-15  lg:mx-35 lg:my-40 lg:gap-30  md:whitespace-pre-line">
        {solutions.map((item, index) => (
          <div className="flex flex-col mb-10">
            <img
              className="w-20 md:w-15 md:mb-9 mb-5"
              src={item.image}
              alt={`solution ${index + 1}`}
            />
            <h1 className=" text-[4.5vw] md:text-[1.8vw] mb-5 md:text-2xl font-bold md:mb-7 text-[#210F60]">
              {item.title}
            </h1>
            <p className="text-[3vw] md:text-[1.5vw] lg:text-[1.3vw] mb-5 font-medium text-[#575757] md:text-xl ">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="w-full flex flex-col items-center justify-center gap-12 my-20 py-20">
        <Button />
        <p className="text-[#575757] text-[3vw] md:text-[1.3vw] font-medium  md:text-2xl ">
          Get in touch with us to learn more
        </p>
      </div>
    </>
  );
};

export default Solutions;
