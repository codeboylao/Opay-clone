import React from "react";
import Guinness from "../assets/guinness.png";
import fedex from "../assets/fedex.png";
import Genesis from "../assets/genesis.png";
import Shafa from "../assets/shafa.png";
import filmhouse from "../assets/filmhouse.png";
import medplus from "../assets/medplus.png";
import HMEDIX from "../assets/H-MEDIX.png";
import marketsquare from "../assets/market-square.png";
import kilimanjar from "../assets/kilimanjar.png";
import ELECTRMART from "../assets/ELECTR-MART.png";
import nettpharmacy from "../assets/nettpharmacy.png";
import fuhao from "../assets/fuhao.png";

const BrandPartner = () => {
  const brands = [
    { name: "Brand 1", logo: Guinness },
    { name: "Brand 2", logo: fedex },
    { name: "Brand 3", logo: Genesis },
    { name: "Brand 4", logo: Shafa },
    { name: "Brand 5", logo: filmhouse },
    { name: "Brand 6", logo: medplus },
    { name: "Brand 7", logo: HMEDIX },
    { name: "Brand 8", logo: marketsquare },
    { name: "Brand 9", logo: kilimanjar },
    { name: "Brand 10", logo: ELECTRMART },
    { name: "Brand 11", logo: nettpharmacy },
  ];
  return (
    <div className="bg-[#f8f8fa] md:bg-white flex flex-col items-center justify-center pb-10 w-full md:w-[90%]  md:mx-auto md:mt-30 ">
      <h1 className=" text-[#000000d9] py-15 leading-10 text-center text-[5vw] lg:text-[4vw]  md:text-[40px] font-bold  md:leading-20 md:text-[#210f60] md:font-extrabold ">
        Trusted By Over <span className="text-[#1dcf9f]"> 1,000,000</span>{" "}
        <br /> <span className="lg:-ml-2 ">businesses Across Nigeria </span>
      </h1>
      <div className="grid grid-cols-3 mx-5  md:grid-cols-6  md:-ml-10 lg:gap-5 md:pl-20 lg:pl-15">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="flex items-center justify-center md:justify-start"
          >
            <img className=" p-5 w-[30vw]" src={brand.logo} alt={brand.name} />
          </div>
        ))}
        <div className="flex items-center justify-center mt-2 mx-9 text-xl bg-[#ececfa] font-bold  text-[#686872] pb-4 md:hidden">
          . . .
        </div>
        <div className=" hidden md:flex items-center justify-center mt-2 mx-14 text-lg font-semibold  text-[#210f60] pb-3 text-center whitespace-nowrap">
          and more...
        </div>
      </div>
    </div>
  );
};

export default BrandPartner;
