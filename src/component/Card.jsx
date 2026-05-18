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
    <div className=" grid grid-cols-1 lg:grid-cols-2 gap-10 lg:ml-40 lg:mr-30 lg:mt-30">
      {cardData.map((card, index) => (
        <div key={index} className=" ">
          <img
            className="w-full h-auto lg:w-130"
            src={card.image}
            alt={card.title}
          />
          <h1 className="text-[#210f60] px-10 py-5 font-bold text-4xl lg:pl-0">
            {card.title}
          </h1>
          <p className="text-[#575757] px-10 font-semibold text-2xl lg:text-xl lg:pl-0 whitespace-pre-line">
            {card.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Card;
