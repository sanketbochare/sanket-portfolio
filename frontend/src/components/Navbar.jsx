import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const actionsRef = useRef(null);
  const audioRef = useRef(null);

  // --- EXACT SMOOTH SCROLL LOGIC ---
  const handleScrollToSection = (e, sectionId) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu if open

    const section = document.getElementById(sectionId);
    if (section) {
      const yOffset = -80; // Offset for the sticky navbar
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const toggleAudio = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);

    // Initial Audio Load
    const playPromise = audioRef.current?.play();
    if (playPromise !== undefined) {
      playPromise.then(() => setIsPlaying(true)).catch(() => {
        const startAudioOnInteract = () => {
          audioRef.current?.play();
          setIsPlaying(true);
          document.removeEventListener("click", startAudioOnInteract);
        };
        document.addEventListener("click", startAudioOnInteract);
      });
    }

    // GSAP Entrance Animations
    const tl = gsap.timeline();
    tl.fromTo(navRef.current, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", delay: 0.2 })
      .fromTo(logoRef.current, { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6")
      .fromTo(linksRef.current, { y: -15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.5)" }, "-=0.5")
      .fromTo(actionsRef.current, { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.4");
      
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "ABOUT", id: "about" },
    { name: "PROJECTS", id: "projects" },
    { name: "CONTACT", id: "contact" }
  ];

  return (
    <>
      <audio ref={audioRef} src="/audio/lofi.mp3" loop />

      {/* --- HACKER CSS ANIMATIONS --- */}
      <style>{`
        /* Terminal Brackets Hover */
        .cyber-link { position: relative; color: #a0a0a0; transition: color 0.3s ease; font-family: monospace; font-weight: bold; cursor: pointer; }
        .cyber-link::before, .cyber-link::after { position: absolute; opacity: 0; transition: all 0.3s ease; color: #ff8c00; }
        .cyber-link::before { content: '['; left: -15px; transform: translateX(10px); }
        .cyber-link::after { content: ']'; right: -15px; transform: translateX(-10px); }
        .cyber-link:hover { color: #ffffff; text-shadow: 0 0 8px rgba(255,140,0,0.6); }
        .cyber-link:hover::before { opacity: 1; transform: translateX(0); left: -12px; }
        .cyber-link:hover::after { opacity: 1; transform: translateX(0); right: -12px; }

        /* Glitch Animation for Logo */
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
        .hover-glitch:hover { animation: glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite; color: #ff8c00; }

        /* CRT Scanline Overlay for Mobile Menu */
        .scanlines {
          background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2));
          background-size: 100% 4px;
          position: absolute; top: 0; left: 0; right: 0; bottom: 0; z-index: -1; pointer-events: none;
        }

        /* Mobile Menu Clip */
        .clip-menu { clip-path: circle(0% at calc(100% - 40px) 40px); transition: clip-path 0.7s cubic-bezier(0.86, 0, 0.07, 1); }
        .clip-menu.open { clip-path: circle(150% at calc(100% - 40px) 40px); }
      `}</style>

      {/* DYNAMIC WRAPPER */}
      <div className={`fixed top-0 left-0 w-full z-50 flex justify-center px-4 pointer-events-none transition-all duration-500 ${isScrolled ? "pt-2 md:pt-4" : "pt-4 md:pt-6"}`}>
        
        {/* DYNAMIC NAV */}
        <nav 
          ref={navRef} 
          className={`pointer-events-auto w-full max-w-7xl flex justify-between items-center px-5 md:px-8 transition-all duration-500 ${
            isScrolled 
              ? "py-3 bg-[#0a0a0a]/90 backdrop-blur-md border border-[#ff8c00]/30 shadow-[0_4px_30px_rgba(255,140,0,0.15)] rounded-xl" 
              : "py-3 bg-transparent border-transparent rounded-none"
          }`}
        >
          
          {/* CUSTOM TERMINAL LOGO */}
          <button 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            ref={logoRef}
            className="flex items-center gap-1.5 group bg-transparent border-none cursor-pointer"
          >
            <span className="text-gray-500 font-mono text-sm md:text-base font-bold group-hover:text-[#ff8c00] transition-colors">root@</span>
            <span className="text-white font-black tracking-wider text-base md:text-lg hover-glitch">SANKET</span>
            <span className="text-gray-500 font-mono text-sm md:text-base font-bold group-hover:text-[#ff8c00] transition-colors">:~#</span>
            <span className="w-2.5 h-5 bg-[#ff8c00] animate-pulse ml-1 shadow-[0_0_10px_#ff8c00]"></span>
          </button>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex gap-10 lg:gap-14 items-center justify-center flex-1 ml-4">
            {navItems.map((item, index) => (
              <button 
                key={item.name} 
                onClick={(e) => handleScrollToSection(e, item.id)}
                ref={el => linksRef.current[index] = el} 
                className="cyber-link text-[11px] md:text-sm tracking-[0.2em] bg-transparent border-none uppercase"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div ref={actionsRef} className="hidden md:flex items-center gap-5">
            
            {/* Hacker Audio Equalizer */}
            <button 
              onClick={toggleAudio}
              className="group flex items-center justify-center gap-[3px] h-10 px-3 bg-[#111] border border-[#333] hover:border-[#ff8c00] rounded-md transition-all duration-300"
              title={isPlaying ? "Terminate Audio" : "Execute Audio"}
            >
              {[1, 2, 3, 4].map((i) => (
                <span 
                  key={i} 
                  className={`w-1 bg-[#ff8c00] rounded-sm transition-all duration-300 ${isPlaying ? `animate-[bounce_${0.5 + i*0.2}s_infinite]` : 'h-1 group-hover:h-2'}`}
                  style={{ height: isPlaying ? '16px' : '4px' }}
                ></span>
              ))}
            </button>

            {/* Terminal Command Button */}
            <a 
              href="https://linkedin.com/in/prathamesh-ingle" 
              target="_blank" 
              rel="noreferrer"
              className="relative flex items-center justify-center px-6 py-2.5 bg-transparent border border-[#ff8c00] text-[#ff8c00] font-mono text-xs font-bold tracking-widest overflow-hidden group hover:shadow-[0_0_20px_rgba(255,140,0,0.4)] transition-all duration-300 rounded-sm"
            >
              <span className="absolute inset-0 w-0 bg-[#ff8c00] transition-all duration-500 ease-out group-hover:w-full z-0"></span>
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">./CONNECT.sh</span>
            </a>
          </div>

          {/* MOBILE HAMBURGER (Animated to X) */}
          <button 
            className="md:hidden z-50 flex flex-col justify-center items-center w-10 h-10 border border-[#ff8c00]/50 rounded-md bg-[#0a0a0a]" 
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="relative w-5 h-[14px] flex flex-col justify-between">
              <span className={`block w-full h-[2px] bg-[#ff8c00] origin-left transition-all duration-300 ${isOpen ? 'rotate-45 translate-x-[2px] -translate-y-[1px]' : ''}`}></span>
              <span className={`block w-full h-[2px] bg-[#ff8c00] transition-all duration-300 ${isOpen ? 'opacity-0 translate-x-3' : 'opacity-100'}`}></span>
              <span className={`block w-full h-[2px] bg-[#ff8c00] origin-left transition-all duration-300 ${isOpen ? '-rotate-45 translate-x-[2px] translate-y-[1px]' : ''}`}></span>
            </div>
          </button>

        </nav>
      </div>

      {/* MOBILE MENU OVERLAY (Hacker Terminal Style) */}
      <div className={`clip-menu fixed inset-0 bg-[#050505] z-40 flex flex-col px-8 pt-32 ${isOpen ? 'open pointer-events-auto' : 'pointer-events-none'}`}>
        <div className="scanlines"></div> {/* CRT Scanline Effect */}
        
        <div className="flex flex-col items-start gap-8 w-full border-l-2 border-[#ff8c00]/30 pl-6">
          {navItems.map((item, i) => (
            <button 
              key={item.name} 
              onClick={(e) => handleScrollToSection(e, item.id)} 
              className="group relative text-3xl sm:text-4xl font-mono font-black text-gray-600 tracking-widest bg-transparent border-none text-left w-full" 
              style={{ transition: 'all 0.4s ease', transitionDelay: isOpen ? `${0.2 + (i * 0.1)}s` : '0s', transform: isOpen ? 'translateX(0)' : 'translateX(-40px)', opacity: isOpen ? 1 : 0 }}
            >
              <span className="text-[#ff8c00] opacity-0 group-hover:opacity-100 transition-opacity mr-2">&gt;</span>
              <span className="group-hover:text-white transition-colors duration-300">{item.name}</span>
            </button>
          ))}
        </div>
        
        <div 
          className="mt-16 flex flex-col items-start gap-8 border-t border-[#333] pt-8 w-full" 
          style={{ transition: 'all 0.5s ease', transitionDelay: isOpen ? '0.5s' : '0s', transform: isOpen ? 'translateY(0)' : 'translateY(20px)', opacity: isOpen ? 1 : 0 }}
        >
          {/* Mobile Audio Toggle */}
          <button onClick={toggleAudio} className="flex items-center gap-3 text-gray-400 hover:text-[#ff8c00] transition-colors text-sm font-mono font-bold tracking-widest uppercase bg-transparent border-none">
            [ {isPlaying ? "SYSTEM.AUDIO_PAUSE" : "SYSTEM.AUDIO_PLAY"} ]
            <div className="flex items-end gap-[2px] h-3 ml-2">
              <span className={`w-1.5 bg-[#ff8c00] transition-all duration-300 ${isPlaying ? 'animate-[bounce_0.8s_infinite] h-3' : 'h-1'}`}></span>
              <span className={`w-1.5 bg-[#ff8c00] transition-all duration-300 ${isPlaying ? 'animate-[bounce_1.2s_infinite] h-4' : 'h-1'}`}></span>
            </div>
          </button>

          {/* Mobile Contact */}
          <a 
            href="https://linkedin.com/in/prathamesh-ingle" 
            target="_blank" 
            rel="noreferrer"
            onClick={() => setIsOpen(false)} 
            className="w-full text-center bg-[#ff8c00]/10 border border-[#ff8c00] text-[#ff8c00] py-4 font-mono font-black text-lg tracking-widest hover:bg-[#ff8c00] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(255,140,0,0.2)]"
          >
            EXECUTE ./CONNECT
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;