import React from "react";
import HeroSectionsOthers from "../components/HeroSectionsOthers";
import CTASection from "../components/CTASection";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Contact_us() {
  return (
    <div>
      <Navbar/>
      <HeroSectionsOthers />
      <Contact/>
      <CTASection />
      <Footer/>
    </div>
  );
}

export default Contact_us;