import Header from "@/components/pages/landing/Header";
import Hero from "@/components/pages/landing/Hero";
import BlurredBlobs from "@/components/UI/BlurredBlobs";

export default function Home() {
  return (
    <div className="flex flex-col px-4 md:px-16 lg:px-32 overflow-hidden">
      <Header />
      <div className="min-h-screen">
        <BlurredBlobs />
        <Hero />
      </div>
      <div className="min-h-screen py-4" id="features">Test</div>
    </div>
  );
}
