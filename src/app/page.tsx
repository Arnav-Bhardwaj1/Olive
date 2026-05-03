import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white p-3 sm:p-4 md:p-5">
      <div className="relative bg-[#f5faf6] max-w-[1280px] mx-auto rounded-[28px] sm:rounded-[36px] min-h-[calc(100vh-40px)] overflow-hidden border border-[#dce3e8]">
        <Navbar />
        <HeroSection />
      </div>
    </main>
  );
}
