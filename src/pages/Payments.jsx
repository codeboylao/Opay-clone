import React from "react";
import pos from "../assets/pos.png";
import paywith from "../assets/paywith.png";
import phoneapp from "../assets/phoneapp.png";
import googleplay from "../assets/googleplay.png";
import iconRightArrow from "../assets/iconRightArrow.png";
import dashboard from "../assets/dashboard.png";
import tracking from "../assets/tracking.png";
import branch from "../assets/branch.png";
import funds from "../assets/funds.png";
import management from "../assets/management.png";
import Button from "../component/Button";
import Heading from "../component/Heading";
import useEmblaCarousel from "embla-carousel-react";

const Payments = () => {
  const paymentMethod = [
    {
      name: "POS Terminals",
      description: "Get POS terminals that meet your specific \n needs",
      features: [
        "Best network uptime & lowest charges",
        "No delay in receiving payments",
        "Automated dispute resolution",
        "Durable hardware & strong battery",
        "EOD reports for easier reconciliation",
        "Bill payments & more value-added services",
      ],
      image: pos,
    },
    {
      name: "Transfer Number",
      description: "Receive transfers in a safer & faster way",
      features: [
        "Receive funds safely with masked accounts",
        "Instant voice notifications",
        "100% transaction success rate",
        "Instant confirmation by branch employees",
      ],
      image: paywith,
    },
    {
      name: "OPay Business App",
      description: "Manage your business at your fingertips",
      features: [
        "collect Payments via multiple channels",
        "Check transaction history & details in real-time",
        "Manage branches, employees & customers",
        "Get access to online sales & more value-\nadded services",
      ],
      image: phoneapp,
    },
  ];

  const operations = [
    {
      image: tracking,
      description: "  Real-time performance tracking & regular reports",
    },
    {
      image: branch,
      description: " Branch and employee management with ease",
    },
    {
      image: funds,
      description:
        " Corporate funds management & flexible settlement configuration",
    },
    {
      image: management,
      description: "Payroll management & more value-added services",
    },
  ];

  const [emblaRef] = useEmblaCarousel({
    loop: false,
  });

  return (
    <>
      <Heading>
        Upgrade Your <br className="md:hidden" /> Business with OPay <br />{" "}
        <span className="text-[#1DCF9F] "> Omnichannel </span>{" "}
        <br className="md:hidden" /> Payments
      </Heading>

      <div className="lg:m-30 md:m-20 bg-[#FAFAFA]">
        {paymentMethod.map((item, index) => (
          <div
            key={index}
            className={`w-full flex flex-col ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"} text-start  md:my-20  lg:my-30 md:gap-10 `}
          >
            <div className="md:w-1/2">
              <img src={item.image} />
            </div>
            <div className="flex flex-col    px-13.25 py-8 md:px-2 md:py-4 md:w-1/2  md:justify-center  ">
              <h1 className=" text-[5.5vw] md:text-[3.5vw]   lg:text-[3.3vw] text-[#210F60] font-extrabold">
                {item.name}
              </h1>
              <p className="  text-[3.5vw] md:text-[1.5vw]   lg:text-[1.5vw] lg:whitespace-nowrap text-[#210F60] font-bold whitespace-pre-line mb-8 md:mb-2">
                {item.description}
              </p>
              {item.features.map((feature, index) => (
                <ul className="pl-10 md:pl-0">
                  <li
                    className=" text-[3.5vw] md:text-[1.5vw]  md:ml-0 lg:ml-10 lg:text-{1.5vw] text-[#575757]  font-medium list-disc marker:text-[#1DCF9F] marker:text-[7vw]  md:marker:text-[2.5vw] "
                    key={index}
                  >
                    {feature}{" "}
                  </li>
                </ul>
              ))}
              {index === 0 && (
                <button className="w-full py-6 md:py-2 md:w-50   bg-[#1DCF9F] hover:bg-[#1AA885] cursor-pointer text-white font-bold mx-auto md:mx-0 my-10  rounded-full text-[5vw] md:text-[1.5vw]">
                  Apply for POS
                </button>
              )}
              {index === 2 && (
                <a
                  href="https://twitter.com/opay/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="w-56  h-15  lg:h-12 lg:w-45 cursor-pointer mt-10"
                    src={googleplay}
                    alt="GooglePlay"
                  />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className=" flex flex-col w-full justify-center items-center overflow-hidden ">
        <h1 className="text-[rgb(33,15,96)] p-7 text-[4.3vw] font-bold md:text-[4vw]">
          {" "}
          Online Payments For Everyone{" "}
        </h1>
        <div className=" ml-20   md:ml-20 lg:ml-30 " ref={emblaRef}>
          <div className="flex flex-row gap-5 ">
            <div className="flex-[0_0_60%] md:flex-[0_0_30%] relative md:h-[70vh] lg:h-screen  bg-[url(/src/assets/fullsuite.png)] bg-cover flex flex-col justify-end">
              <h1 className="text-[4.7vw] md:text-[2.5vw] p-5 font-medium md:font-extrabold text-white ">
                Full suite of <br /> payment options
              </h1>
              <p className="text-[3vw] md:text-[1.1vw] p-5 font-bold text-white">
                Accept payments anytime and everywhere. Payments are made easier
                with OPay.{" "}
              </p>
            </div>
            <div className=" flex-[0_0_60%] md:flex-[0_0_30%] relative h-screen  md:h-[70vh] lg:h-screen    bg-[url(/src/assets/fraudDetection.png)] bg-cover flex flex-col justify-end">
              <h1 className="text-[4.7vw] md:text-[2.5vw] p-5 md:h font-bold md:font-extrabold text-white ">
                {" "}
                Fraud <br /> detection{" "}
              </h1>
              <p className="text-[3vw]  md:text-[1.1vw]  p-5 font-medium text-white">
                We enable Level 1 PCI compliance and set custom fraud
                protections.
              </p>
            </div>
            <div className="flex-[0_0_60%] md:flex-[0_0_30%] relative   md:h-[70vh] lg:h-screen  bg-[url(/src/assets/247.png)] bg-cover flex flex-col justify-end">
              <h1 className="text-[4.7vw] md:text-[2.5vw] p-5 font-bold md:font-extrabold text-white ">
                {" "}
                24/7 <br /> customer care
              </h1>
              <p className="text-[3vw] md:text-[1.1vw]   p-5 font-medium text-white">
                Our team of experts are ready to handle your concerns according
                to your business models all day long.
              </p>
            </div>
          </div>
        </div>
        <p className="text-[3vw] md:text-[1.2vw] p-5 md:px-10 md:py-5 font-medium text-[#575757]">
          <span className="pl-10 md:pl-5 ">
            Let your customers choose their preferred{" "}
            <br className="md:hidden" />{" "}
          </span>
          <span className="">
            {" "}
            payment methods and accept payments anytime,
          </span>{" "}
          <br /> <span className="pl-50 md:hidden"> everywhere.</span>
        </p>{" "}
        <div className="text-[#1DCF9F] font-bold text-[4.5vw] md:text-[2vw]  pb-20">
          <a
            href="https://opay.com/online-gateway"
            target="_blank"
            rel="noopener noreferrer"
          >
            Apply for OPay Online Gateway &gt;
          </a>{" "}
        </div>
      </div>
      <div className="pt-10 bg-[#FAFAFA]">
        <h1 className="text-[4.5vw] md:text-[4vw] text-[#210F60] font-bold text-center pb-10">
          Get A <span className="text-[#1DCF9F]"> Professional Dashboard </span>{" "}
          with <br /> Visualizations & Business <br className="md:hidden" />{" "}
          Intelligence
        </h1>
        <img
          src={dashboard}
          alt="Dashboard"
          className="w-full md:w-[80%] object-cover md:m-auto"
        />
      </div>

      <div className="bg-[#FAFAFA] flex-col px-10 py-30">
        <div className="text-center text-[4.5vw] md:text-[2.7vw] font-bold md:font-extrabold mb-10 md:text-[#210F60]">
          Digitalize the way you handle your <br className="hidden" />{" "}
          <span>business operations</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4  gap-3 lg:gap-5 lg:mx-25 ">
          {operations.map((operation, index) => (
            <div
              key={index}
              className="bg-white flex flex-col justify-center items-center p-3  text-[#210F60]"
            >
              <img
                src={operation.image}
                alt={`Operation ${index + 1}`}
                className="w-14 h-14 text-center mb-4"
              />
              <p className=" text-[#575757] font-medium text-[2.8vw] md:text-[1.2vw] whitespace-pre-line text-center ">
                {operation.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="p-10 flex flex-col justify-center items-center lg:mx-20 lg:mb-20  ">
        <h1 className="text-[3.5vw] md:text-[2.5vw] md:py-5 py-10 font-bold md:text-[#210F60] ">
          Get insights about your business
        </h1>
        <p className="text-[3.3vw] md:text-[1.4vw] lg:text-[1.3vw] text-[#575757] font-medium text-center  ">
          Access a comprehensive data analysis of your business to help you
          discover your business opportunities and customer purchase behaviour.
          Save time, boost sales and earn more money by getting insights on your
          best-selling products and highest-spending customers.
        </p>
      </div>
      <div className="w-full flex flex-col items-center justify-center mb-15 lg:mb-30  ">
        <Button />

        <p className="text-[3.3vw] md:text-[1.4vw] text-[#575757] font-medium text-center my-10 ">
          Get in touch with us to learn more{" "}
        </p>
      </div>
    </>
  );
};

export default Payments;
