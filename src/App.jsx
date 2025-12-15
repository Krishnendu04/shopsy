import React, { Suspense, useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";

const Hero = React.lazy(() => import("./components/Hero/Hero.jsx"));
import Products from "./components/Products/Products";
import AOS from "aos";
import "aos/dist/aos.css";
import TopProducts from "./components/TopProducts/TopProducts.jsx";
import Banner from "./components/Banner/Banner.jsx";
import Subscribe from "./components/Subscribe/Subscribe.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Popup from "./components/Popup/Popup.jsx";
const App = () => {
  useEffect(()=>{
    AOS.init({
      offset:100,
      duration:800,
      easing:"ease-in-sine",
      delay:100
    });
    AOS.refresh();
  },[]);
  const [orderPopup,setOrderPopup]=useState(false);
  const handleOrderPopup=()=>{
    setOrderPopup(!orderPopup);
  }
  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Navbar handleOrderPopup={handleOrderPopup}/>
      <Suspense fallback={<div className="h-[500px] bg-gray-100" />}>
        <Hero handleOrderPopup={handleOrderPopup}/>
      </Suspense>
      <Products />
      <TopProducts handleOrderPopup={handleOrderPopup}/>
      <Banner/>
      <Subscribe/>
      <Products/>
      <Testimonials/>
      <Footer/>
      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup}/>
    </div>
  );
};

export default App;
