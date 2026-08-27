import React from "react";
import HeroSection from "../components/HeroSection";
import WhyUsSection from "../components/WhyUsSection";
import StepsSection from "../components/StepsSection";
import Navbar from "../components/Navbar";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import HeroSectionAbout from "../components/HeroSectionAbout";

function About() {
  return (
    <main>
    <Navbar/>
    <HeroSectionAbout/>
    <WhyUsSection/>
    <StepsSection/>
    <CTASection/>
    <Footer/>
    </main>
  )
}

export default About