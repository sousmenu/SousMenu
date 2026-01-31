import FAQs from "@/components/pages/landing/FAQs";
import Footer from "@/components/pages/landing/Footer";
import Header from "@/components/pages/landing/Header";
import Hero from "@/components/pages/landing/Hero";

export default function Home() {
  return (
    <div className="relative bg-background">
      <Header />
      <Hero />
      <FAQs />
      <Footer />
    </div>
  );
}
