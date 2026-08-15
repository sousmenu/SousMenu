import FAQs from "@/features/public/landing/FAQs";
import Footer from "@/features/public/landing/Footer";
import Hero from "@/features/public/landing/Hero";
import Header from "@/features/public/landing/Header";
import Features from "@/features/public/landing/Features";
import ValueProposition from "@/features/public/landing/ValueProposition";
import Testimonials from "@/features/public/landing/Testimonials";

export default function Home() {
  return (
    <div className="relative bg-background">
      <Header />
      <Hero />
      <Features />
      <Testimonials />
      <ValueProposition />
      <FAQs />
      <Footer />
    </div>
  );
}
