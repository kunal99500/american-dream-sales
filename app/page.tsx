"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import WhySection from "./components/WhySection";
import RetailSection from "./components/RetailSection";
import LuxurySection from "./components/LuxurySection";
import DiningSection from "./components/DiningSection";
import AttractionsSection from "./components/AttractionsSection";
import EventsSection from "./components/EventsSection";
import SponsorshipSection from "./components/SponsorshipSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const Cursor         = dynamic(() => import("./components/Cursor"),         { ssr: false });
const Loader         = dynamic(() => import("./components/Loader"),         { ssr: false });
const ModuleLauncher = dynamic(() => import("./components/ModuleLauncher"), { ssr: false });

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    const bar = document.getElementById("scroll-progress");
    const onScroll = () => {
      if (!bar) return;
      const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      bar.style.width = (pct * 100) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [loaded]);

  return (
    <>
      <div className="grain" aria-hidden="true"/>
      <Cursor/>
      <div id="scroll-progress"/>
      {!loaded && <Loader onDone={() => setLoaded(true)}/>}

      <main style={{ background:"#00000a", opacity: loaded ? 1 : 0, transition:"opacity 0.5s ease" }}>
        <Navigation/>
        <HeroSection/>
        <WhySection/>
        <RetailSection/>
        <LuxurySection/>
        <DiningSection/>
        <AttractionsSection/>
        <EventsSection/>
        <SponsorshipSection/>
        <ContactSection/>
        <Footer/>
      </main>

      {/* Phase 2 Module Dock — always visible after load */}
      {loaded && <ModuleLauncher/>}
    </>
  );
}
