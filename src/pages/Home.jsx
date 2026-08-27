import React from 'react'
import FeaturesSection from '../components/FeaturesSection'
import WhyUsSection from '../components/WhyUsSection'
import StepsSection from '../components/StepsSection'
import StatsSection from '../components/StatsSection'
import CTASection from '../components/CTASection'
import HeroSection from '../components/HeroSection'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PricingSection from '../components/Checkoutplan'

function Home() {
  return (
    <main>
      <Navbar/>
      <HeroSection/>
      <FeaturesSection/>
      <WhyUsSection/>
      <StepsSection/>
      <StatsSection/>
      <PricingSection/>
      <CTASection/>
      <Footer/>
    </main>
  )
}

export default Home