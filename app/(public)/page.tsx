"use server"

import HeroSection from "./_components/home/HeroSection";
import PropertiesSection from "./_components/home/PropertiesSection";
import CategoriesSection from "./_components/home/CategoriesSection";
import HowItWorksSection from "./_components/home/HowItWorksSection";
import WhyChooseRentNestSection from "./_components/home/WhyChooseRentNestSection";
import CallToActionSection from "./_components/home/CallToActionSection";


const HomePage = async() => {
  return (
    <div>
      <HeroSection/>
      <PropertiesSection />
      <CategoriesSection />
      <HowItWorksSection />
      <WhyChooseRentNestSection />
      <CallToActionSection />
    </div>
  );
};

export default HomePage;
