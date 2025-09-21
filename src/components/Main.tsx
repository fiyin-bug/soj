import { HeroSection } from "@/sections/HeroSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { WhyChooseSection } from "@/sections/WhyChooseSection";
import { GallerySection } from "@/sections/GallerySection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { ContactSection } from "@/sections/ContactSection";
import { BookingSection } from "@/sections/BookingSection";

export const Main = () => {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <WhyChooseSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <BookingSection />
    </main>
  );
};
