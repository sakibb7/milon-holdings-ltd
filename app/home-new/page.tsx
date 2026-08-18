import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSlider from "@/components/home-new/HeroSlider";
import InvestmentCategories from "@/components/home-new/InvestmentCategories";
import FeaturedProjects from "@/components/home-new/FeaturedProjects";
import AboutSection from "@/components/home-new/AboutSection";
import WhyChooseUs from "@/components/home-new/WhyChooseUs";
import InvestmentJourney from "@/components/home-new/InvestmentJourney";
import HotelShareShowcase from "@/components/home-new/HotelShareShowcase";
import LandShareShowcase from "@/components/home-new/LandShareShowcase";
import ProjectProgress from "@/components/home-new/ProjectProgress";
import Locations from "@/components/home-new/Locations";
import Testimonials from "@/components/home-new/Testimonials";
import Statistics from "@/components/home-new/Statistics";
import FAQ from "@/components/home-new/FAQ";
import FinalCTA from "@/components/home-new/FinalCTA";

export default function HomeNew() {
  return (
    <div className="bg-[#F8F9FA] text-[#334155] font-sans antialiased min-h-screen">
      <Header />
      <main>
        <HeroSlider />
        <InvestmentCategories />
        <FeaturedProjects />
        <AboutSection />
        <WhyChooseUs />
        <InvestmentJourney />
        <HotelShareShowcase />
        <LandShareShowcase />
        <ProjectProgress />
        <Locations />
        <Testimonials />
        <Statistics />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
