import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import PartnerMarquee from "@/components/PartnerMarquee";
import ValueProposition from "@/components/ValueProposition";
import ProductsSection from "@/components/ProductsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import DealerCTA from "@/components/DealerCTA";
import Testimonials from "@/components/Testimonials";
import LeadForm from "@/components/LeadForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/WhatsAppButton";
import ManufacturingSection from "@/components/ManufacturingSection";
import WhoWeServe from "@/components/WhoWeServe";
import SocialGallery from "@/components/SocialGallery";
import FloatingRightMenu from "@/components/FloatingRightMenu";
import BottomNav from "@/components/BottomNav";

export default function Home() {
  return (
    <main className="min-h-screen bg-white w-full overflow-x-hidden pb-16 lg:pb-0">
      <Navbar />
      <HeroSlider />
      <PartnerMarquee />
     
      <ProductsSection />
      <WhyChooseUs />
      <ManufacturingSection />
      <WhoWeServe />
      <SocialGallery />
      <ValueProposition />
      <Testimonials />
      <DealerCTA />
      <FAQ />
      <LeadForm />
      <Footer />
      <FloatingButtons />
      <FloatingRightMenu />
      <BottomNav />
    </main>
  );
}
