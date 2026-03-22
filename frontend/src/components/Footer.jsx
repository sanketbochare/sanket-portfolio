import React from "react";
import { 
  FaGithub, 
  FaLinkedinIn, 
  FaTwitter, 
  FaEnvelope, 
  FaHeart, 
  FaReact,
  FaMapMarkerAlt,
  FaPhoneAlt
} from "react-icons/fa";

const Footer = () => {
  // Smooth scroll back to the top of the page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const socials = [
    { icon: <FaGithub size={18} />, link: "https://github.com/sanketbochare/", color: "hover:border-[#ff8c00] hover:text-[#ff8c00] hover:shadow-[0_0_15px_rgba(255,140,0,0.5)] hover:bg-[#ff8c00]/10" },
    { icon: <FaLinkedinIn size={18} />, link: "https://www.linkedin.com/in/sanketbochare/", color: "hover:border-[#00ffcc] hover:text-[#00ffcc] hover:shadow-[0_0_15px_rgba(0,255,204,0.5)] hover:bg-[#00ffcc]/10" },
    { icon: <FaTwitter size={18} />, link: "#", color: "hover:border-[#ff8c00] hover:text-[#ff8c00] hover:shadow-[0_0_15px_rgba(255,140,0,0.5)] hover:bg-[#ff8c00]/10" },
    { icon: <FaEnvelope size={18} />, link: "mailto:sanketbochare90@gmail.com", color: "hover:border-[#00ffcc] hover:text-[#00ffcc] hover:shadow-[0_0_15px_rgba(0,255,204,0.5)] hover:bg-[#00ffcc]/10" }
  ];

  const navLinks = [
    { name: "Home", href: "#", cmd: "./home.sh" },
    { name: "About Me", href: "#about", cmd: "cat about.txt" },
    { name: "Tech Stack", href: "#tech-stack", cmd: "ls -la /skills" },
    { name: "Portfolio", href: "#projects", cmd: "cd /projects" },
    { name: "Contact", href: "#contact", cmd: "ping contact" }
  ];

  return (
    <footer className="relative w-full bg-[#030303] pt-16 pb-6 overflow-hidden z-20 border-t border-[#ff8c00]/20 font-sans">
      
      {/* --- CYBERPUNK BACKGROUND EFFECTS --- */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 140, 0, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 140, 0, 0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      ></div>
      <div className="absolute top-0 left-[-10%] w-[400px] h-[400px] bg-[#ff8c00]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* --- MAIN FOOTER GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 md:gap-8 mb-16">
          
          {/* Brand & Bio (Spans 5) */}
          <div className="sm:col-span-2 lg:col-span-5 flex flex-col items-start text-left" data-aos="fade-right" data-aos-delay="100">
            {/* Terminal Style Header */}
            <div className="flex items-center font-mono font-bold tracking-tighter text-xl md:text-2xl select-none cursor-pointer group mb-5 bg-[#0a0a0a] px-4 py-2 rounded border border-[#222] hover:border-[#ff8c00]/50 transition-colors" onClick={scrollToTop}>
              <span className="text-green-500 mr-2">root@sanket:~$</span>
              <span className="text-white group-hover:text-[#ff8c00] transition-colors duration-300">exit</span>
              <span className="animate-pulse w-2.5 h-5 bg-[#ff8c00] ml-1.5 inline-block"></span>
            </div>
            
            <p className="text-[#888] font-mono text-sm leading-relaxed max-w-sm mb-8 border-l-2 border-[#ff8c00]/50 pl-4">
              // Problem Solver, MERN Stack Developer & IoT Innovator. Building resilient architecture and executing precise code.
            </p>
            
            <div className="flex items-center gap-4">
              {socials.map((social, index) => (
                <a 
                  key={index}
                  href={social.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className={`w-11 h-11 shrink-0 bg-[#0a0a0a] border border-[#333] flex items-center justify-center text-[#666] transition-all duration-300 ${social.color} cursor-crosshair relative group`}
                >
                  {/* Cyberpunk corner brackets on hover */}
                  <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-current opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-current opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links (Spans 3) */}
          <div className="flex flex-col items-start lg:col-span-3" data-aos="fade-up" data-aos-delay="200">
            <h4 className="text-[#555] font-mono tracking-[0.2em] text-[11px] uppercase mb-6">
              [ System_Links ]
            </h4>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="group relative text-[#888] hover:text-[#00ffcc] font-mono text-sm transition-colors duration-300 flex items-center w-max cursor-crosshair"
                >
                  <span className="text-[#ff8c00] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 mr-2 text-base leading-none">{`>`}</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300 line-through decoration-transparent group-hover:decoration-[#00ffcc]/30">
                    {link.cmd}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info (Spans 4) */}
          <div className="flex flex-col items-start lg:col-span-4" data-aos="fade-left" data-aos-delay="300">
            <h4 className="text-[#555] font-mono tracking-[0.2em] text-[11px] uppercase mb-6">
              [ Comm_Protocols ]
            </h4>
            <div className="flex flex-col gap-5 text-[#888] font-mono text-sm w-full">
              
              <a href="mailto:sanketbochare90@gmail.com" className="flex items-center gap-4 hover:text-[#ff8c00] transition-colors duration-300 group cursor-crosshair p-2 -ml-2 rounded hover:bg-[#111]">
                <div className="text-[#444] group-hover:text-[#ff8c00] transition-colors duration-300">
                  <FaEnvelope size={16} />
                </div>
                <span className="break-all tracking-tight">sanketbochare90@gmail.com</span>
              </a>
              
              <a href="tel:+910000000000" className="flex items-center gap-4 hover:text-[#00ffcc] transition-colors duration-300 group cursor-crosshair p-2 -ml-2 rounded hover:bg-[#111]">
                <div className="text-[#444] group-hover:text-[#00ffcc] transition-colors duration-300">
                  <FaPhoneAlt size={16} />
                </div>
                <span className="tracking-widest">[ ENCRYPTED_CONNECTION ]</span>
              </a>
              
              <div className="flex items-center gap-4 p-2 -ml-2 group">
                <div className="text-[#444] group-hover:text-[#ff8c00] transition-colors duration-300">
                  <FaMapMarkerAlt size={16} />
                </div>
                <span className="tracking-tight group-hover:text-white transition-colors duration-300">Pune, Maharashtra</span>
              </div>

            </div>
          </div>

        </div>

        {/* --- BOTTOM COPYRIGHT BAR --- */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center pt-6 border-t border-[#222] gap-4 relative">
          
          <div className="flex items-center gap-2 text-[#555] font-mono text-[10px] uppercase tracking-[0.1em] text-center md:text-left">
            <span>SYS.VER 1.0.0</span>
            <span className="text-[#333]">|</span>
            <span>&copy; {new Date().getFullYear()} Sanket Bochare.</span>
          </div>
          
          <div className="flex items-center gap-2 text-[#666] font-mono text-[10px] tracking-widest bg-[#0a0a0a] px-4 py-2 border border-[#222]">
            <span className="text-green-500 mr-1 animate-pulse">●</span>
            RUNTIME: <FaReact className="text-[#00D8FF] mx-1 shrink-0" style={{ animation: 'spin-slow 4s linear infinite' }} size={14} /> 
            & <FaHeart className="text-[#ff0055] mx-1 shrink-0 animate-pulse" size={12} />
          </div>

        </div>

      </div>

      {/* Required Animations */}
      <style>{`
        @keyframes spin-slow { 100% { transform: rotate(360deg); } }
      `}</style>
    </footer>
  );
};

export default Footer;