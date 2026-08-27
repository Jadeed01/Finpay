import CTASection from "../components/CTASection";
import PricingSection from "../components/PricingSection";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroSectionPricing from "../components/HeroSectionPricing";

function Pricing() {
  return (
    <main>
      <Navbar/>
      <HeroSectionPricing/>
      <PricingSection/>
      <CTASection/>
      <Footer/>
    </main>
  )
}

export default Pricing