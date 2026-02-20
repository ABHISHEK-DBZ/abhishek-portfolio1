import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Footer from "@/components/Footer";
import BackgroundWrapper from "@/components/BackgroundWrapper";

export default function Home() {
  return (
    <main className="relative selection:bg-white selection:text-black min-h-screen">
      {/* ── 3D Interactive Background ───────────────────── */}
      <BackgroundWrapper />

      {/* ── Navigation ──────────────────────────────────── */}
      <Navbar />

      {/* ── Hero: scroller + dark overlay ───────────────── */}
      <div className="relative z-10">
        <ScrollyCanvas />
      </div>

      {/* ── Layout Wrapper ──────────────────────────────── */}
      {/* Transparent background so 3D shows through */}
      <div className="relative z-20 w-full">
        <Projects />
        <About />
      </div>

      {/* ── Footer ──────────────────────────────────────── */}
      <div className="relative z-30 w-full bg-black">
        <Footer />
      </div>
    </main>
  );
}
