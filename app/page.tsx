import Header from "@/components/pages/landing/Header";
import Hero from "@/components/pages/landing/Hero";

export default function Home() {
  return (
    <div className="relative w-full h-screen flex flex-col bg-background px-4 md:px-16 lg:px-32 xl:px-48">
      <Header />
      <Hero />
    </div>
  );
}
