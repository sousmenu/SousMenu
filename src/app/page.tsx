import FAQs from "@/features/landing/FAQs";
import Footer from "@/features/landing/Footer";
import Header from "@/features/landing/Header";
import Hero from "@/features/landing/Hero";
import HowItWorks from "@/features/landing/HowItWorks";

export default function Home() {
  return (
    <div className="relative bg-background">
      <Header />
      <Hero />
      <HowItWorks />
      <FAQs />
      <Footer />
    </div>
  );
}
