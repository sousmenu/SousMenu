import FAQs from "@/features/public/landing/FAQs";
import Footer from "@/features/public/landing/Footer";
import Header from "@/features/public/landing/Header";
import Hero from "@/features/public/landing/Hero";
import HowItWorks from "@/features/public/landing/HowItWorks";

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
