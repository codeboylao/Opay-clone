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
    <div className="bg-[#f8f8fa] lg:bg-white flex flex-col items-center justify-center pb-10 w-full h-auto lg:mr-10 lg:mt-30">
      <h1 className=" text-[#000000d9] py-15 leading-13 text-center text-4xl  lg:w-277.5 lg:text-[54px] font-bold  lg:leading-20 lg:text-[#210f60] lg:font-extrabold ">
        Trusted By Over <span className="text-[#1dcf9f]"> 1,000,000</span>{" "}
        <br /> Businesses Across Nigeria
      </h1>
      <div className="grid grid-cols-3 lg:grid-cols-6">
        {brands.map((brand, index) => (
          <div key={index} className="flex items-center justify-center px-10">
            <img
              className="w-34.25 pb-3.75"
              src={brand.logo}
              alt={brand.name}
            />
          </div>
        ))}
        <div className="flex items-center justify-center mt-2 mx-9 text-4xl bg-[#ececfa] font-bold w-34.25 h-11 text-[#686872] pb-4 lg:hidden">
          . . .
        </div>
        <div className=" hidden lg:flex items-center justify-center mt-2 mx-9 text-2xl font-semibold w-34.25 h-11 text-[#210f60] pb-3 text-center whitespace-nowrap">
          and more...
        </div>
      </div>
    </div>
  );
};

export default BrandPartner;
