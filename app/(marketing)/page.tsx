import Navbar from "@/components/marketing/navbar";
import Hero from "@/components/marketing/hero";
import TrustedBy from "@/components/marketing/trusted-by";
import PopularCourses from "@/components/marketing/popular-courses";
import Testimonials from "@/components/marketing/testimonials";
import Footer from "@/components/marketing/footer";
import BackgroundEffects from "@/components/shared/background-effects";
import ScrollReveal from "@/components/animations/scroll-reveal";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-[#04130a] text-white">

      {/* BACKGROUND */}
      <BackgroundEffects />

      {/* NAVBAR */}
      <ScrollReveal><Navbar /></ScrollReveal>
      
      {/* HERO */}
      <ScrollReveal><Hero /></ScrollReveal>
      
      {/* TRUSTED */}
      <ScrollReveal><TrustedBy /></ScrollReveal>
      
      {/* COURSES (Hapa ndio palikuwa na error - Tumeondoa ScrollReveal ya nje) */}
      <ScrollReveal><PopularCourses /></ScrollReveal>
      
      {/* TESTIMONIALS */}
      <ScrollReveal><Testimonials /></ScrollReveal>
      
    </main>
  );
}