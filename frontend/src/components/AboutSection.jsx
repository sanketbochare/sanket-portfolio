import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import AOS from "aos";
import "aos/dist/aos.css";
import { TypeAnimation } from "react-type-animation";

// --- ICONS ---
import { 
  FaReact, FaNodeJs, FaPython, FaGitAlt, FaGithub, FaBriefcase
} from "react-icons/fa";
import { 
  SiMongodb, SiExpress, SiJavascript, SiTailwindcss, 
  SiCplusplus, SiArduino, SiPostman, SiRaspberrypi, SiDjango
} from "react-icons/si";
import { VscTerminal, VscCircuitBoard } from "react-icons/vsc";
import { MdDeveloperMode, MdSchool } from "react-icons/md";

const AboutSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    // 1. Initialize AOS for entry animations
    AOS.init({
      once: false,
      mirror: true,
      duration: 800,
      offset: 50,
      easing: "ease-out-cubic",
    });

    // 2. Initialize GSAP for continuous/ambient animations
    let ctx = gsap.context(() => {
      // Continuous Marquee
      gsap.to(".marquee-content", {
        xPercent: -50,
        repeat: -1,
        duration: 15, // Slightly faster for better energy
        ease: "linear",
      });

      // Floating Icons (Tech Stack)
      gsap.to(".floating-icon", {
        y: "-10px",
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: {
          each: 0.1,
          from: "random"
        }
      });
      
      // Ambient Background Orbs
      gsap.to(".bg-orb-1", { y: "40px", x: "30px", duration: 5, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".bg-orb-2", { y: "-50px", x: "-40px", duration: 6, yoyo: true, repeat: -1, ease: "sine.inOut" });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const educationData = [
    { deg: "B.Tech in IT", loc: "D. Y. Patil College", stat: "Current" },
    { deg: "Diploma Comp Eng.", loc: "State Board", stat: "93.54%" },
    { deg: "SSC (10th)", loc: "Maharashtra Board", stat: "92.60%" },
  ];

  const techStack = [
    { icon: <FaReact />, color: "group-hover:text-[#61DAFB] text-[#61DAFB]/70", name: "React" },
    { icon: <FaNodeJs />, color: "group-hover:text-[#339933] text-[#339933]/70", name: "Node.js" },
    { icon: <SiMongodb />, color: "group-hover:text-[#47A248] text-[#47A248]/70", name: "MongoDB" },
    { icon: <SiExpress />, color: "group-hover:text-white text-gray-400", name: "Express" },
    { icon: <SiJavascript />, color: "group-hover:text-[#F7DF1E] text-[#F7DF1E]/70", name: "JavaScript" },
    { icon: <SiDjango />, color: "group-hover:text-[#092E20] text-[#092E20]/70", name: "Django" },
    { icon: <FaPython />, color: "group-hover:text-[#3776AB] text-[#3776AB]/70", name: "Python" },
    { icon: <SiCplusplus />, color: "group-hover:text-[#00599C] text-[#00599C]/70", name: "C++" },
    { icon: <SiTailwindcss />, color: "group-hover:text-[#06B6D4] text-[#06B6D4]/70", name: "Tailwind" },
  ];

  return (
    <section ref={sectionRef} id="about" className="relative min-h-screen bg-[#040812] pt-16 pb-24 overflow-hidden border-t border-white/5 flex flex-col items-center selection:bg-[#ff8c00] selection:text-black z-10">
      
      {/* --- INJECTED CUSTOM CSS --- */}
      <style>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(circle at center, black, transparent 80%);
          -webkit-mask-image: radial-gradient(circle at center, black, transparent 80%);
        }
        .glass-panel {
          background: rgba(10, 15, 30, 0.4);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.5);
        }
        .shine-sweep {
          position: relative;
          overflow: hidden;
        }
        .shine-sweep::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 50%; height: 100%;
          background: linear-gradient(to right, rgba(255,140,0,0) 0%, rgba(255,140,0,0.05) 50%, rgba(255,140,0,0) 100%);
          transform: skewX(-25deg);
          animation: sweep 7s infinite;
          pointer-events: none;
        }
        @keyframes sweep {
          0% { left: -100%; }
          20% { left: 200%; }
          100% { left: 200%; }
        }
      `}</style>

      {/* --- BACKGROUND EFFECTS --- */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0"></div>
      <div className="bg-orb-1 absolute top-[-10%] left-[-10%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen z-0"></div>
      <div className="bg-orb-2 absolute bottom-[-10%] right-[-10%] w-[500px] md:w-[700px] h-[500px] md:h-[700px] bg-[#ff8c00]/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen z-0"></div>
      
      {/* --- SCROLLING MARQUEE --- */}
      <div className="w-full overflow-hidden bg-[#ff8c00] py-2.5 mb-16 shadow-[0_0_20px_rgba(255,140,0,0.3)] z-10 relative">
        <div className="marquee-content whitespace-nowrap flex items-center text-black font-black font-mono text-sm md:text-base tracking-widest uppercase">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="mx-4 flex items-center gap-4">
              <span>/// SYSTEM ONLINE</span>
              <span className="w-2 h-2 rounded-full bg-black animate-pulse"></span>
              <span>MERN ARCHITECT</span>
              <span className="w-2 h-2 rounded-full bg-black animate-pulse"></span>
              <span>IOT INNOVATOR</span>
            </span>
          ))}
        </div>
      </div>

      <div className="w-full max-w-[1400px] px-5 md:px-8 relative z-20">
        
        {/* HEADER */}
        <div data-aos="fade-down" className="mb-12 flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase drop-shadow-lg">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8c00] to-amber-400">System.</span>
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-[#ff8c00] to-transparent mt-4 rounded-full"></div>
        </div>

        {/* --- BENTO GRID LAYOUT --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 auto-rows-auto">
          
          {/* 1. BIO BOX (Spans 2 columns on large screens) */}
          <div data-aos="fade-right" data-aos-delay="100" className="md:col-span-2 lg:col-span-2 glass-panel shine-sweep hover:border-[#ff8c00]/40 rounded-[2rem] p-6 md:p-10 relative group transition-all duration-500 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[60px] group-hover:bg-[#ff8c00]/10 transition-colors duration-700 pointer-events-none"></div>
            
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ff8c00] to-orange-600 flex items-center justify-center shadow-[0_0_20px_rgba(255,140,0,0.3)] mb-6">
              <MdDeveloperMode className="text-white text-3xl" />
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">The Architect.</h3>
            
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 font-light max-w-2xl">
              I am a Fullstack Developer and IoT Innovator. I don't just build websites; I engineer interconnected systems. From crafting pixel-perfect, glassmorphic frontends to architecting robust databases and integrating physical hardware components.
            </p>
            
            {/* Terminal Typing Effect */}
            <div className="bg-[#050505] border border-white/10 p-4 md:p-5 rounded-xl font-mono text-xs md:text-sm text-green-400 shadow-inner flex items-center gap-3 w-fit">
              <span className="text-gray-500">~/sanket&gt;</span>
              <TypeAnimation
                sequence={["./initialize_skills.sh", 1000, "Compiling assets...", 1000, "Modules loaded successfully.", 3000]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>
          </div>

          {/* 2. EXPERIENCE BOX (NEW) */}
          <div data-aos="fade-left" data-aos-delay="200" className="md:col-span-1 lg:col-span-1 glass-panel hover:border-green-500/40 rounded-[2rem] p-6 md:p-8 flex flex-col justify-between group transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-green-500/5 to-transparent z-0 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-5">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <FaBriefcase className="text-green-400 text-xl" />
                </div>
                <span className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 text-[10px] uppercase tracking-widest font-bold rounded-full">Internship</span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-1">Software Engineering Intern</h3>
              <p className="text-[#ff8c00] text-sm font-medium mb-3 flex items-center gap-2">
                Sumago Infotech, Nashik
              </p>
              
              <p className="text-gray-400 text-sm font-light leading-relaxed mb-4">
                Worked as a Full Stack Django Developer — built server-side logic, REST endpoints, and contributed to production-grade web features.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-3 mt-auto">
              <span className="text-xs text-gray-500 font-mono"><SiDjango className="inline text-lg text-[#092E20] mr-1"/> Django</span>
              <span className="text-xs text-gray-500 font-mono"><FaPython className="inline text-lg text-[#3776AB] mr-1"/> Python</span>
            </div>
            {/* Timeline Tag */}
            <div className="absolute bottom-6 right-6 text-[10px] text-gray-500 font-mono border border-gray-700 px-2 py-1 rounded">
              Jun 24 - Jul 24
            </div>
          </div>

          {/* 3. EDUCATION TIMELINE */}
          <div data-aos="fade-up" data-aos-delay="100" className="md:col-span-1 lg:col-span-1 glass-panel hover:border-white/20 rounded-[2rem] p-6 md:p-8 transition-all duration-500 hover:-translate-y-1">
            <h3 className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-8 flex items-center gap-2">
              <MdSchool className="text-lg" />
              Education Logs
            </h3>
            
            <div className="space-y-6 border-l-2 border-[#ff8c00]/30 pl-5 relative">
              {educationData.map((edu, idx) => (
                <div key={idx} className="relative group/edu">
                  <div className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full bg-[#040812] border-2 border-[#ff8c00] group-hover/edu:bg-[#ff8c00] group-hover/edu:shadow-[0_0_10px_#ff8c00] transition-all duration-300"></div>
                  
                  <h4 className="text-white font-bold text-sm md:text-base group-hover/edu:text-[#ff8c00] transition-colors">{edu.deg}</h4>
                  <p className="text-gray-400 text-xs font-mono mb-2">{edu.loc}</p>
                  <span className="inline-block px-2 py-1 bg-white/5 border border-white/10 text-gray-300 text-[10px] rounded-md uppercase font-bold tracking-wider group-hover/edu:bg-[#ff8c00]/10 group-hover/edu:border-[#ff8c00]/30 group-hover/edu:text-[#ff8c00] transition-colors">
                    {edu.stat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. IoT / HARDWARE SPECIALTY */}
          <div data-aos="fade-up" data-aos-delay="200" className="md:col-span-1 lg:col-span-1 glass-panel hover:border-blue-500/40 rounded-[2rem] p-6 md:p-8 flex flex-col justify-between group transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-600/10 rounded-full blur-[40px] z-0 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                <VscCircuitBoard className="text-blue-400 text-2xl drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Hardware <br/>Meets Web</h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed">Passionate about bridging physical and digital worlds using microcontrollers and IoT ecosystems.</p>
            </div>
            
            <div className="relative z-10 mt-8 flex gap-4">
              <div className="w-12 h-12 rounded-full bg-[#050505] flex items-center justify-center border border-white/10 group-hover:border-blue-400/50 group-hover:shadow-[0_0_15px_rgba(0,151,157,0.3)] transition-all">
                <SiArduino className="text-2xl text-[#00979D]" />
              </div>
              <div className="w-12 h-12 rounded-full bg-[#050505] flex items-center justify-center border border-white/10 group-hover:border-red-400/50 group-hover:shadow-[0_0_15px_rgba(197,26,74,0.3)] transition-all">
                <SiRaspberrypi className="text-2xl text-[#C51A4A]" />
              </div>
            </div>
          </div>

          {/* 5. TECH STACK MATRIX */}
          <div data-aos="zoom-in" data-aos-delay="300" className="md:col-span-2 lg:col-span-1 glass-panel hover:border-[#ff8c00]/30 rounded-[2rem] p-6 md:p-8 flex flex-col relative group transition-all duration-500 hover:-translate-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white text-xs font-mono font-bold uppercase mb-6 w-fit">
              <VscTerminal className="text-[#ff8c00]" /> Tech Arsenal
            </div>
            
            <div className="flex flex-wrap gap-4 md:gap-5 justify-start mt-auto">
              {techStack.map((tech, idx) => (
                <div key={idx} className="floating-icon flex flex-col items-center gap-2 group/icon cursor-pointer">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#050505] border border-white/10 flex items-center justify-center text-2xl transition-all duration-300 shadow-lg group-hover/icon:scale-110 group-hover/icon:bg-white/10 group-hover/icon:border-white/30 group-hover/icon:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    <span className={`transition-colors duration-300 ${tech.color}`}>
                      {tech.icon}
                    </span>
                  </div>
                  <span className="text-[10px] md:text-xs font-mono font-bold text-gray-500 opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover/icon:translate-y-0 absolute -bottom-5">
                    {tech.name}
                  </span>
                </div>
              ))}
              
              {/* Extra Tools Pill */}
              <div className="flex items-center gap-4 px-5 py-3 bg-[#050505] border border-white/10 rounded-2xl mt-1 floating-icon hover:bg-white/10 transition-colors w-full sm:w-auto justify-center">
                 <FaGitAlt className="text-[#F05032] text-xl" title="Git" />
                 <FaGithub className="text-white text-xl" title="GitHub" />
                 <SiPostman className="text-[#FF6C37] text-xl" title="Postman" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;