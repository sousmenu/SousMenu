import Header from "@/components/pages/landing/Header";
import Hero from "@/components/pages/landing/Hero";
import BlurredBlobs from "@/components/UI/BlurredBlobs";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col px-4 md:px-16 lg:px-32 xl:px-48 overflow-hidden">
      <BlurredBlobs />
      <Header />
      <Hero />
    </div>
  );
}
