import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Terminal, Smartphone, Cpu, CircuitBoard, Code2, Database, LayoutTemplate, Server } from 'lucide-react';

const domains = [
  {
    id: "web",
    title: "Web Development",
    level: "Intermediate → Advanced",
    icon: <Code2 className="w-6 h-6 text-[#ff8c00]" />,
    delay: "0",
    skills: ["React", "Node.js", "Express", "MongoDB", "Django", "Python", "Tailwind CSS", "REST APIs", "Git"],
    highlights: [
      { label: "Frontend", text: "Dynamic SPAs with React, state management, glassmorphism UI & Tailwind." },
      { label: "Backend", text: "Secure RESTful APIs with Express.js & Django (Fintech logic via PayNidhi)." },
      { label: "Database", text: "MongoDB with Mongoose for NoSQL data modelling and financial records." }
    ]
  },
  {
    id: "android",
    title: "Android Development",
    level: "Intermediate",
    icon: <Smartphone className="w-6 h-6 text-[#ff8c00]" />,
    delay: "100",
    skills: ["Java", "Android Studio", "Firebase Realtime DB", "IoT Control", "Native UI"],
    highlights: [
      { label: "Stack", text: "Native Android with Java, Firebase Realtime Database for live data sync." },
      { label: "Project", text: "Smart Irrigation App — displays live sensor readings and sends remote hardware commands." },
      { label: "Strength", text: "Rare mobile + IoT combination: full chain from sensor → cloud → phone." }
    ]
  },
  {
    id: "iot",
    title: "Internet of Things",
    level: "Intermediate",
    icon: <Cpu className="w-6 h-6 text-[#ff8c00]" />,
    delay: "200",
    skills: ["ESP8266", "ESP32", "SIM800L", "Arduino C++", "Firebase", "Sensors", "Relays"],
    highlights: [
      { label: "Pipeline", text: "End-to-end stack: Sensors → Microcontroller → Internet → Firebase → App." },
      { label: "Hardware", text: "ESP8266/32, GSM/GPRS, soil moisture, DHT11, relay modules, transistors." },
      { label: "Built", text: "Smart Irrigation System with auto control and live Firebase cloud sync." }
    ]
  },
  {
    id: "embedded",
    title: "Embedded Systems",
    level: "Beginner → Intermediate",
    icon: <CircuitBoard className="w-6 h-6 text-[#ff8c00]" />,
    delay: "0",
    skills: ["Logic Gates", "Multiplexers", "555 Timer", "7-Segment", "Transistors"],
    highlights: [
      { label: "Digital", text: "Logic gates, MUX/DEMUX, counters, 7-segment displays." },
      { label: "Analog", text: "555 timer circuits, transistor switching (2N2222), relay drivers." },
      { label: "Projects", text: "Traffic light controller, DEMUX with LED arrays bridging theory to hardware." }
    ]
  },
  {
    id: "cs",
    title: "CS Fundamentals",
    level: "Strong Foundation",
    icon: <Terminal className="w-6 h-6 text-[#ff8c00]" />,
    delay: "100",
    skills: ["C++", "Java", "Python", "Data Structures", "Algorithms", "OS Concepts", "GitHub"],
    highlights: [
      { label: "Languages", text: "C++ for algorithms/embedded, Java for Android, Python for backend/Django." },
      { label: "Concepts", text: "Divide & Conquer algorithms, OS Producer-Consumer problem, core DSA." },
      { label: "Tooling", text: "Git/GitHub REST API integration (GitPeek), collaborative source management." }
    ]
  }
];

const DomainsSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      offset: 100,
    });
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-[#050505] text-[#d0d0d0] py-20 px-6 md:px-12 lg:px-24 overflow-hidden font-sans">
      
      {/* INJECTED CSS FOR SHINING BACKGROUND EFFECT */}
      <style>{`
        @keyframes shine-pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes float-glow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -30px); }
        }
        .orb-1 {
          animation: shine-pulse 4s ease-in-out infinite, float-glow 8s ease-in-out infinite;
        }
        .orb-2 {
          animation: shine-pulse 5s ease-in-out infinite 1s, float-glow 10s ease-in-out infinite reverse;
        }
      `}</style>

      {/* Enhanced Animated Shining Glow Orbs */}
      <div className="orb-1 absolute top-[10%] left-[-10%] w-[400px] h-[400px] bg-[#ff8c00]/20 rounded-full blur-[130px] pointer-events-none mix-blend-screen"></div>
      <div className="orb-2 absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#ff8c00]/15 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>
      {/* Central ambient glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ff8c00]/5 rounded-full blur-[200px] pointer-events-none animate-pulse mix-blend-screen opacity-50"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16" data-aos="fade-right">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#ff8c00]/10 border border-[#ff8c00]/30 mb-6">
            <span className="text-[#ff8c00] font-mono text-sm">{">_ ./explore_domains.sh"}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Technical <span className="text-[#ff8c00]">Domains.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl">
            From crafting pixel-perfect frontends to soldering embedded circuits. 
            A cross-disciplinary approach to solving problems.
          </p>
        </div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {domains.map((domain) => (
            <div 
              key={domain.id}
              data-aos="fade-up"
              data-aos-delay={domain.delay}
              className="group relative flex flex-col p-6 rounded-2xl bg-[#ffffff]/[0.02] border border-white/10 backdrop-blur-sm hover:bg-[#ffffff]/[0.04] hover:border-[#ff8c00]/40 transition-all duration-500 overflow-hidden"
            >
              {/* Subtle hover gradient top */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff8c00]/0 to-transparent group-hover:via-[#ff8c00]/50 transition-all duration-500"></div>

              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#1a1a1a] border border-white/5 group-hover:border-[#ff8c00]/30 transition-colors">
                    {domain.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{domain.title}</h3>
                    <span className="text-xs font-mono text-[#ff8c00] bg-[#ff8c00]/10 px-2 py-1 rounded">
                      {domain.level}
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills Pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {domain.skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 text-xs font-mono text-gray-300 bg-black/40 border border-white/10 rounded-full group-hover:border-white/20 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Highlights */}
              <div className="mt-auto space-y-3 pt-4 border-t border-white/5">
                {domain.highlights.map((item, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <span className="text-[#ff8c00] font-mono text-sm mt-0.5">{">"}</span>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      <strong className="text-gray-200 font-medium mr-1">{item.label}:</strong>
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DomainsSection;