import React from "react";
import pic1 from "../assets/pic1.png";
import pic2 from "../assets/pic2.png";
import pic3 from "../assets/pic3.png";
import pic4 from "../assets/pic4.png";
const Card = () => {
  const cardData = [
    {
      image: pic1,
      title: "Omnichannel Payments",
      description:
        "Make payment collection safer, easier and faster via\nmultiple channels",
    },
    {
      image: pic2,
      title: "Industrial Payment Solutions",
      description: "Get a customized payment solution for your business",
    },
    {
      image: pic3,
      title: "Banking & Bill Payments",
      description:
        "Enjoy financial inclusion and efficiency with the largest \n banking agent network",
    },
    {
      image: pic4,
      title: "Online Sales & Marketing",
      description: "Expand your sales channels from offline to online",
    },
  ];
  return (
    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5 md:mx-20 lg:mx-30  md:mt-30">
      {cardData.map((card, index) => (
        <div key={index}>
          <img className="w-full" src={card.image} alt={card.title} />
          <h1 className="text-[#210f60] px-10 py-5 font-bold lg:font-extrabold text-[5vw] md:text-[2vw] lg:text-[1.5vw] md:pl-0">
            {card.title}
          </h1>
          <p className="text-[#575757] px-10   md:text-xl md:pl-0 whitespace-pre-line text-[3vw] md:text-[1vw] lg:text-[1.3vw] font-medium md:font-bold  lg:font-medium ">
            {card.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Card;
