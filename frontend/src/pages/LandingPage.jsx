import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TypeAnimation } from "react-type-animation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutSection from "../components/AboutSection";
import DomainsSection from "../components/DomainsSection";

// --- REQUIRED IMPORTS FOR ANIMATIONS & ICONS ---
import AOS from "aos";
import "aos/dist/aos.css";

// Icons specifically curated for a MERN / IoT Developer
import { FaReact, FaNodeJs, FaTerminal } from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiTailwindcss,
  SiArduino,
  SiCplusplus
} from "react-icons/si";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ---------- GLOBAL SCROLL PROGRESS BAR ----------
let scrollBarTween;

if (typeof window !== "undefined" && !scrollBarTween) {
  const existing = document.getElementById("scroll-progress-bar");
  if (!existing) {
    const bar = document.createElement("div");
    bar.id = "scroll-progress-bar";
    bar.style.position = "fixed";
    bar.style.top = "0";
    bar.style.left = "0";
    bar.style.height = "4px";
    bar.style.width = "0%";
    bar.style.zIndex = "99999";
    bar.style.backgroundColor = "#ff8c00";
    bar.style.boxShadow = "0 0 20px rgba(255, 140, 0, 1)";
    bar.style.transformOrigin = "left center";
    bar.style.pointerEvents = "none";
    bar.style.transition = "opacity 0.3s ease-out";
    document.body.appendChild(bar);

    scrollBarTween = gsap.to(bar, {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
      },
    });
  }
}

const LandingPage = () => {
  const contentRef = useRef(null);
  const mainRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    // 1. Global Mouse Tracker (Works everywhere on the page)
    const handleGlobalMouseMove = (e) => {
      if (mainRef.current) {
        mainRef.current.style.setProperty("--mouse-x", `${e.clientX}px`);
        mainRef.current.style.setProperty("--mouse-y", `${e.clientY}px`);
      }
    };
    
    window.addEventListener("mousemove", handleGlobalMouseMove);

    // Initialize AOS
    AOS.init({
      once: false,
      mirror: true,
      offset: 80,
      duration: 800,
      easing: "ease-in-out-cubic",
    });

    // 2. Cinematic Background Image Reveal
    gsap.fromTo(
      ".hero-bg-image",
      { scale: 1.05, opacity: 0, filter: "blur(5px)" },
      { scale: 1, opacity: 0.85, filter: "blur(0px)", duration: 1.5, ease: "power3.out", delay: 0.2 }
    );

    // 3. High-End Text Reveal
    gsap.fromTo(
      contentRef.current.children,
      { y: 40, opacity: 0, filter: "blur(5px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.4,
        force3D: true,
      }
    );

    // 4. Tech Stack Spring Animation
    gsap.fromTo(
      ".tech-node",
      { opacity: 0, scale: 0.8, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: "back.out(1.5)",
        delay: 0.8,
      }
    );

    // GSAP Scroll Animations
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.to(".hero-bg-container", {
        yPercent: 15,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1 },
      });

      gsap.utils.toArray(".glow-orb").forEach((orb, i) => {
        gsap.to(orb, {
          y: -80 * (i + 1),
          x: (i % 2 === 0 ? 50 : -50),
          ease: "none",
          scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 2 },
        });
      });
    });

    return () => {
      mm.revert();
      // Cleanup the event listener when component unmounts
      window.removeEventListener("mousemove", handleGlobalMouseMove);
    };
  }, []);

  return (
    <div 
      ref={mainRef} 
      className="relative bg-[#050505] font-sans selection:bg-[#ff8c00] selection:text-black min-h-[100dvh] text-white overflow-hidden"
    >

      {/* --- INJECTED CUSTOM CSS --- */}
      <style>{`
        /* Global Glow Overlay - Positioned Fixed to follow you everywhere */
        .global-mouse-glow {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 9999;
          background: radial-gradient(600px circle at var(--mouse-x, 50vw) var(--mouse-y, 50vh), rgba(255, 140, 0, 0.08), transparent 40%);
          mix-blend-mode: screen; 
        }
        @keyframes floatSymbol {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        @keyframes bounceScroll {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>

      {/* Global Interactive Mouse Glow */}
      <div className="global-mouse-glow"></div>

      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-[100]">
        <Navbar />
      </div>

      {/* ========================================== */}
      {/* --- HERO SECTION --- */}
      {/* ========================================== */}
      <section
        ref={heroRef}
        className="hero-section relative min-h-[100dvh] flex flex-col w-full z-20 shadow-[0_20px_50px_rgba(0,0,0,0.9)] transform-gpu"
      >
        {/* === BACKGROUND LAYER === */}
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-[#050505] overflow-hidden">

          {/* Expanded Floating Code Symbols */}
          <div className="absolute top-[15%] left-[8%] text-[#ff8c00] font-mono text-3xl opacity-20" style={{ animation: 'floatSymbol 6s ease-in-out infinite' }}>{"</>"}</div>
          <div className="absolute top-[55%] right-[12%] text-[#ff8c00] font-mono text-6xl opacity-10" style={{ animation: 'floatSymbol 8s ease-in-out infinite 1s' }}>{"{ }"}</div>
          <div className="absolute bottom-[20%] left-[35%] text-[#ff8c00] font-mono text-2xl opacity-25" style={{ animation: 'floatSymbol 7s ease-in-out infinite 2s' }}>{"[ ]"}</div>
          <div className="absolute top-[30%] right-[35%] text-[#ff8c00] font-mono text-xl opacity-15" style={{ animation: 'floatSymbol 9s ease-in-out infinite 0.5s' }}>{"=>"}</div>
          <div className="absolute bottom-[15%] right-[25%] text-[#ff8c00] font-mono text-4xl opacity-[0.08]" style={{ animation: 'floatSymbol 10s ease-in-out infinite 1.5s' }}>{"();"}</div>
          <div className="absolute top-[12%] left-[45%] text-[#ff8c00] font-mono text-lg opacity-30" style={{ animation: 'floatSymbol 5s ease-in-out infinite 3s' }}>{";"}</div>

          {/* User Image */}
          <div className="hero-bg-container absolute right-0 top-0 w-full md:w-[65%] h-[60vh] md:h-full z-0 pointer-events-none">
            <img
              src="/sanket.jpeg"
              alt="Sanket Bochare"
              className="hero-bg-image w-full h-full object-cover object-[80%_top] md:object-right opacity-100"
            />
            {/* Lighter gradient mask specifically adjusted for high-contrast visibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/20 md:via-[#050505]/60 to-transparent"></div>
            {/* Heavy bottom fade on mobile to blend the 60vh image container into the black text section seamlessly */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent h-[50%] md:h-[40%] bottom-0 top-auto"></div>
          </div>

        </div>

        {/* === AMBIENT GLOWS === */}
        <div className="glow-orb absolute top-[25%] left-[5%] w-[250px] h-[250px] bg-[#ff8c00]/15 rounded-full blur-[120px] pointer-events-none transform-gpu z-0"></div>
        <div className="glow-orb absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-[#ff3300]/10 rounded-full blur-[140px] pointer-events-none transform-gpu z-0"></div>

        {/* === MAIN CONTENT === */}
        <main className="relative z-20 flex-1 flex flex-col justify-end md:justify-center px-6 md:px-12 lg:px-24 pt-[45vh] md:pt-32 pb-24 md:pb-16 transform-gpu">
          <div
            ref={contentRef}
            className="w-full sm:w-[95%] md:w-[80%] lg:w-[65%] text-left flex flex-col items-start relative transform-gpu"
          >
            {/* Terminal Prompt Badge */}
            <div className="mb-6 flex items-center gap-3 px-4 py-2 rounded-md bg-[#0a0a0a]/90 backdrop-blur-md border border-[#ff8c00]/40 shadow-[0_0_20px_rgba(255,140,0,0.15)] hover:shadow-[0_0_30px_rgba(255,140,0,0.3)] transition-all duration-300 cursor-default">
              <FaTerminal className="text-[#ff8c00] text-sm md:text-base" />
              <span className="text-xs md:text-sm font-mono tracking-widest text-[#ff8c00] font-semibold">
                ~/hello_world.exe
              </span>
              <span className="animate-pulse w-2 h-4 bg-[#ff8c00] inline-block ml-1"></span>
            </div>

            {/* Name Heading */}
            <h1 className="text-[3.5rem] sm:text-6xl md:text-[5.5rem] lg:text-[7.5rem] font-black leading-[0.9] tracking-tighter text-white mb-6 drop-shadow-[0_10px_20px_rgba(0,0,0,0.9)]">
              I'm Sanket <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8c00] via-[#ffaa00] to-[#ff5500] inline-block drop-shadow-[0_0_25px_rgba(255,140,0,0.4)]">
                Bochare.
              </span>
            </h1>

            {/* Subheadline & Typing Animation */}
            <div className="max-w-3xl text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#d0d0d0] leading-snug font-medium mb-10 min-h-[140px] md:min-h-[110px]">
              <span className="text-white font-mono opacity-80 mr-2">{`const role = `}</span>
              <span className="text-black font-bold bg-[#ff8c00] px-3 py-1 rounded-sm shadow-[0_0_20px_rgba(255,140,0,0.6)] inline-block hover:scale-105 transition-transform duration-300">
                Developer
              </span>
              <span className="text-white font-mono opacity-80 ml-2">{`;`}</span>
              <br className="mt-4 block" />
              <span className="text-[#ff8c00] font-mono mr-3 text-2xl">{`>`}</span>
              <TypeAnimation
                sequence={[
                  "Problem Solver.", 2000,
                  "MERN Stack Developer.", 2000,
                  "IoT Innovator.", 2000,
                  "Tech Enthusiast.", 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-white font-bold text-xl md:text-3xl lg:text-4xl mt-2 inline-block font-mono tracking-tight drop-shadow-lg"
              />
            </div>

            {/* Tech Stack Matrix */}
            <div className="tech-stack-container flex flex-wrap justify-start gap-3 md:gap-4 mt-2 w-full max-w-2xl relative z-30">
              {[
                { name: "MongoDB", icon: <SiMongodb /> },
                { name: "Express", icon: <SiExpress /> },
                { name: "React", icon: <FaReact /> },
                { name: "Node.js", icon: <FaNodeJs /> },
                { name: "JavaScript", icon: <SiJavascript /> },
                { name: "Tailwind", icon: <SiTailwindcss /> },
                { name: "C++", icon: <SiCplusplus /> },
                { name: "IoT", icon: <SiArduino /> },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className="tech-node group relative flex items-center justify-center px-4 py-2 md:py-3 rounded-lg bg-[#111111]/90 backdrop-blur-sm border border-[#333] hover:border-[#ff8c00] shadow-[0_4px_15px_rgba(0,0,0,0.6)] hover:shadow-[0_0_20px_rgba(255,140,0,0.5)] hover:-translate-y-1 transition-all duration-300 cursor-crosshair overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff8c00]/20 to-transparent -translate-x-full group-hover:animate-[sweep_1s_ease-in-out_infinite] pointer-events-none"></div>

                  <div className="relative flex items-center justify-center mr-2 text-[#777] group-hover:text-[#ff8c00] transition-colors duration-300 drop-shadow-md">
                    <div className="w-4 h-4 md:w-5 md:h-5 flex items-center justify-center text-lg">
                      {tech.icon}
                    </div>
                  </div>

                  <span className="relative z-10 text-[13px] md:text-[15px] font-mono font-bold text-[#888] group-hover:text-white transition-colors duration-300">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </main>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer text-[#ff8c00]">
          <span className="text-[10px] font-mono tracking-widest uppercase mb-2">Scroll</span>
          <div className="w-6 h-10 border-2 border-[#ff8c00] rounded-full flex justify-center p-1 shadow-[0_0_15px_rgba(255,140,0,0.4)]">
            <div className="w-1.5 h-1.5 bg-[#ff8c00] rounded-full" style={{ animation: 'bounceScroll 2s infinite' }}></div>
          </div>
        </div>

      </section>
      
      {/* OTHER SECTIONS */}
      <AboutSection />
      <DomainsSection />
      <ProjectsSection />
      <ContactSection />

      {/* ========================================== */}
      {/* --- FOOTER --- */}
      {/* ========================================== */}
      <div className="relative z-50 w-full border-t border-[#222] bg-[#050505]">
        <Footer />
      </div>

    </div>
  );
};

export default LandingPage;