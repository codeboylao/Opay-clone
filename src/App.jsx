import "./App.css";
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import Card from "./component/Card";
import BrandPartner from "./component/BrandPartner";
import Reviews from "./component/Reviews";
import CallToAction from "./component/CallToAction";
import Footer from "./component/Footer";

function App() {
  return (
    <div className="h-full w-full ">
      <Navbar />
      <Hero />
      <Card />
      <BrandPartner />
      <Reviews />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;
