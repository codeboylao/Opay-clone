import "./App.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Payments from "./pages/Payments";
import Solutions from "./pages/Solutions";
import AboutUs from "./pages/AboutUs";

function App() {
  return (
    <BrowserRouter>
      <div className="h-full w-full ">
        <Navbar />
        <main className="my-25 md:my-0 lg:mt-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Payments" element={<Payments />} />
            <Route path="/Solutions" element={<Solutions />} />
            <Route path="/aboutus" element={<AboutUs/>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
