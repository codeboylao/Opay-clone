import React from "react";
import Hero from "../component/Hero";
import Card from "../component/Card";
import BrandPartner from "../component/BrandPartner";
import Reviews from "../component/Reviews";
import CallToAction from "../component/CallToAction";

const Home = () => {
  return (
    <div>
      <Hero />
      <Card />
      <BrandPartner />
      <Reviews />
      <CallToAction />
    </div>
  );
};

export default Home;
