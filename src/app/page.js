import Navbar from "@/components/Navbar";
import HeroSection from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import PurificationProcess from "@/components/PurificationProcess";
import WaterQuality from "@/components/WaterQuality";
import WhyChooseNeruva from "@/components/WhyChooseNeruva";
import WhoWeServe from "@/components/WhoWeServe";
import ServingStates from "@/components/ServingStates";
import PartnerTestimonials from "@/components/PartnerTestimonials";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import PureWaterBanner from "@/components/PureWaterBanner";

export default function Page() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ProductsSection/>
      <PurificationProcess/>
      <WaterQuality/>
      <WhyChooseNeruva/>
<WhoWeServe/>
<ServingStates/>
<PartnerTestimonials/>
<FAQSection/>
      <ContactSection/>
      <PureWaterBanner/>
      <Footer/>
      {/* ...rest of your sections */}
    </>
  );
}