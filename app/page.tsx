import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSlider from "@/components/home/HeroSlider";
import InvestmentCategories from "@/components/home/InvestmentCategories";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import AboutSection from "@/components/home/AboutSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import InvestmentJourney from "@/components/home/InvestmentJourney";
import HotelShareShowcase from "@/components/home/HotelShareShowcase";
import LandShareShowcase from "@/components/home/LandShareShowcase";
import ProjectProgress from "@/components/home/ProjectProgress";
import Testimonials from "@/components/home/Testimonials";
import Statistics from "@/components/home/Statistics";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import Locations from "@/components/home-new/Locations";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
        <InvestmentCategories />
        <FeaturedProjects />
        {/* <AboutSection /> */}
        <WhyChooseUs />
        {/* <InvestmentJourney /> */}
        <HotelShareShowcase />
        <LandShareShowcase />
        {/* <ProjectProgress /> */}
        {/* <Locations /> */}
        <Testimonials />
        <Statistics />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
