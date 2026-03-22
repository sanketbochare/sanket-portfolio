import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Github, ExternalLink, X, CheckCircle, FolderGit2, ChevronRight } from 'lucide-react';

const projectsData = [
  {
    id: "paynidhi",
    type: "Full-Stack Web",
    title: "PayNidhi",
    subtitle: "B2B Fintech Platform",
    shortDesc: "A B2B invoice discounting platform built to compete with KredX — connecting businesses with investors.",
    objective: "Bridge the gap between businesses needing immediate working capital and investors looking for short-term, high-yield opportunities through verified invoice discounting.",
    features: [
      { name: "Behavioral Credit Engine", desc: "A sophisticated backend system designed to evaluate and assign credit metrics based on behavior and financial data." },
      { name: "Automated Settlement Logic", desc: "Streamlines complex financial transactions and payouts between investors and businesses." },
      { name: "Security & Compliance", desc: "Robust user authentication and a strict KYC verification flow to ensure platform safety." }
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    collaborators: "Prathamesh Ingle, Kartik Shivshankar, Gaurav Patil",
    liveLink: "https://pay-nidhi.vercel.app/",
    githubLink: "https://github.com/PayNidhi/PayNidhi"
  },
  {
    id: "api-community",
    type: "Full-Stack Web",
    title: "API Community Website",
    subtitle: "Full-Stack Community Platform",
    shortDesc: "A sleek platform for managing community interactions, events, and member applications with a premium UI.",
    objective: "Provide a centralized hub for community members while offering administrators a powerful dashboard to manage operations, speakers, and events.",
    features: [
      { name: "Premium Frontend UI", desc: "Modern design with dynamic animations, a floating glassmorphism nav, and custom branding." },
      { name: "Admin Dashboard Suite", desc: "Fully functional backend management with dedicated routing for Events, Speakers, and Applicant data." },
      { name: "Custom API Endpoints", desc: "Secure data pipelines including endpoints to query and retrieve user data." },
      { name: "Third-Party Integrations", desc: "Integrated with Brevo for reliable, automated email services." }
    ],
    tech: ["React", "Node.js", "MongoDB", "Brevo API"],
    collaborators: "Prathamesh Ingle",
    liveLink: "https://the-api-community.vercel.app/",
    githubLink: "https://github.com/prathamesh-ingle/TheApiCommunity"
  },
  {
    id: "smart-irrigation",
    type: "IoT / Android",
    title: "Smart Irrigation System",
    subtitle: "IoT + Android Mobile App",
    shortDesc: "An end-to-end IoT system that monitors soil moisture and weather in real time, with an Android remote control.",
    objective: "Create a complete end-to-end IoT system connecting sensors, microcontroller, cloud, and mobile application to enable intelligent, automated irrigation.",
    features: [
      { name: "Real-Time Sensor Data", desc: "Soil moisture and DHT11 sensors feed live readings to ESP8266/ESP32 continuously." },
      { name: "Firebase Cloud Logging", desc: "Sensor data transmitted to Firebase Realtime Database for persistent cloud logging." },
      { name: "Android Remote Control", desc: "App built in Java displays live conditions and allows remote motor ON/OFF control." },
      { name: "Intelligent Automation", desc: "Relay module automatically triggers irrigation based on soil moisture thresholds." }
    ],
    tech: ["ESP8266", "ESP32", "DHT11", "Firebase", "Java", "Android Studio"],
    collaborators: null,
    liveLink: null,
    githubLink: "https://github.com/sanketbochare"
  },
  {
    id: "driving-school",
    type: "Backend / Django",
    title: "Driving School System",
    subtitle: "Django Web Application",
    shortDesc: "A web-based management system for online course registration and dynamic A4 receipt generation.",
    objective: "Digitize the driving school enrollment process — replace paper forms with an online system that validates data server-side and generates printable receipts.",
    features: [
      { name: "Online Registration Form", desc: "Fields for personal info, course type, and duration with photo upload." },
      { name: "Backend Form Validation", desc: "All input validated server-side using Django to prevent invalid submissions." },
      { name: "Dynamic Receipt Generation", desc: "Automatically generates a formatted A4-size receipt after successful submission." }
    ],
    tech: ["Python", "Django", "HTML5", "CSS3"],
    collaborators: null,
    liveLink: null,
    githubLink: "https://github.com/sanketbochare/driving-school-website"
  },
  {
    id: "portfolio",
    type: "Frontend",
    title: "Developer Portfolio",
    subtitle: "Personal Showcase",
    shortDesc: "This very portfolio — featuring custom animations, interactive glows, and fully responsive design.",
    objective: "Build a standout developer portfolio that communicates technical depth, design sensibility, and personality to recruiters at a glance.",
    features: [
      { name: "Custom Animations", desc: "GSAP scroll triggers and AOS stagger animations with blur-in reveals." },
      { name: "Interactive Visuals", desc: "Global mouse tracking glow and animated shining orange orbs." },
      { name: "Responsive Design", desc: "Mobile-first layout preserving complex visual compositions across devices." }
    ],
    tech: ["React", "GSAP", "Tailwind CSS", "JavaScript"],
    collaborators: null,
    liveLink: "#",
    githubLink: "https://github.com/sanketbochare"
  },
  {
    id: "gitpeek",
    type: "Frontend",
    title: "GitPeek",
    subtitle: "GitHub Profile Explorer",
    shortDesc: "A dynamic frontend app integrating the GitHub REST API to instantly display any user's profile and stats.",
    objective: "Create a fast, responsive tool to visualize GitHub data using raw API requests and modern frontend DOM manipulation.",
    features: [
      { name: "Live API Integration", desc: "Fetches live data directly from GitHub's public REST endpoints." },
      { name: "Dynamic UI Generation", desc: "Parses JSON responses to build intuitive user statistic cards on the fly." }
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "GitHub API"],
    collaborators: null,
    liveLink: null,
    githubLink: "https://github.com/sanketbochare"
  }
];

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: false, offset: 100 });
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [selectedProject]);

  return (
    <section className="relative w-full min-h-screen bg-[#050505] text-[#d0d0d0] py-20 px-6 md:px-12 lg:px-24 overflow-hidden font-sans">
      
      {/* INJECTED CSS FOR MODAL ANIMATIONS */}
      <style>{`
        @keyframes modal-enter {
          0% { opacity: 0; transform: scale(0.95) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes backdrop-enter {
          0% { opacity: 0; backdrop-filter: blur(0px); }
          100% { opacity: 1; backdrop-filter: blur(8px); }
        }
        .animate-modal {
          animation: modal-enter 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-backdrop {
          animation: backdrop-enter 0.3s ease-out forwards;
        }
      `}</style>

      {/* Background Orange Glows */}
      <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-[#ff8c00]/10 rounded-full blur-[140px] pointer-events-none mix-blend-screen animate-pulse"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-[#ff3300]/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-16" data-aos="fade-right">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#ff8c00]/10 border border-[#ff8c00]/30 mb-6 shadow-[0_0_15px_rgba(255,140,0,0.15)]">
            <span className="text-[#ff8c00] font-mono text-sm">{">_ ./execute_projects.sh"}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Featured {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8c00] via-[#ffaa00] to-[#ff5500] drop-shadow-[0_0_10px_rgba(255,140,0,0.3)]">
              Builds.
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl">
            A selection of my best work across full-stack web, IoT hardware, and scalable backends. Click any card to explore the architecture.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projectsData.map((project, index) => (
            <div 
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              onClick={() => setSelectedProject(project)}
              className="group relative flex flex-col p-8 rounded-2xl bg-[#0a0a0a] border border-[#ff8c00]/20 cursor-pointer hover:-translate-y-2 hover:bg-[#ff8c00]/[0.03] hover:border-[#ff8c00]/60 hover:shadow-[0_10px_30px_rgba(255,140,0,0.15)] transition-all duration-500 overflow-hidden min-h-[320px]"
            >
              {/* Top Orange Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff8c00]/0 to-transparent group-hover:via-[#ff8c00]/80 transition-all duration-700"></div>

              {/* Type Badge */}
              <div className="flex items-center gap-2 mb-6">
                <FolderGit2 className="w-5 h-5 text-[#ff8c00]" />
                <span className="text-xs font-mono font-semibold tracking-wider text-[#ff8c00] uppercase">
                  {project.type}
                </span>
              </div>

              {/* Title & Desc */}
              <h3 className="text-2xl font-bold text-gray-100 mb-2 group-hover:text-white transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-sm font-medium text-[#ffaa00] mb-4">{project.subtitle}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">
                {project.shortDesc}
              </p>

              {/* Card Footer - Tech Pills */}
              <div className="mt-auto flex flex-wrap gap-2">
                {project.tech.slice(0, 3).map((t, i) => (
                  <span key={i} className="px-2 py-1 text-[11px] font-mono text-gray-300 bg-[#111] border border-white/10 rounded group-hover:border-[#ff8c00]/30 transition-colors">
                    {t}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="px-2 py-1 text-[11px] font-mono text-[#ff8c00] bg-[#111] border border-[#ff8c00]/20 rounded">
                    +{project.tech.length - 3}
                  </span>
                )}
              </div>

              {/* Read More Indicator */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <ChevronRight className="w-6 h-6 text-[#ff8c00] transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================== */}
      {/* --- PREMIUM ANIMATED MODAL --- */}
      {/* ========================================== */}
      {selectedProject && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6" onClick={() => setSelectedProject(null)}>
          
          {/* Animated Backdrop Blur */}
          <div className="absolute inset-0 bg-[#000000]/70 animate-backdrop"></div>

          {/* Modal Content Box - Animated */}
          <div 
            className="animate-modal relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl bg-[#0d0d0d] border border-[#ff8c00]/30 shadow-[0_0_50px_rgba(255,140,0,0.2)] flex flex-col"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* Glowing Top Edge */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ff3300] via-[#ff8c00] to-[#ffaa00]"></div>

            {/* Close Button */}
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-black/50 text-gray-400 hover:text-white hover:bg-[#ff8c00]/20 transition-all z-20 group"
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Scrollable Content Area */}
            <div className="overflow-y-auto flex-1 p-6 sm:p-10 custom-scrollbar">
              
              {/* Modal Header */}
              <div className="mb-10 max-w-3xl">
                <span className="inline-block px-3 py-1 mb-4 text-xs font-mono font-semibold tracking-wider text-black bg-[#ff8c00] rounded-sm shadow-[0_0_10px_rgba(255,140,0,0.4)]">
                  {selectedProject.type}
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 tracking-tight">
                  {selectedProject.title}
                </h2>
                <p className="text-lg sm:text-xl text-[#ffaa00] font-medium">{selectedProject.subtitle}</p>
              </div>

              {/* Modal Body - 2 Column Layout on Desktop */}
              <div className="flex flex-col lg:flex-row gap-10">
                
                {/* Left Col: Main Details */}
                <div className="flex-1 space-y-10">
                  {/* Objective Section */}
                  <div className="bg-[#111] p-6 rounded-xl border border-white/5">
                    <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                      <span className="text-[#ff8c00] font-mono">{">"}</span> Objective
                    </h4>
                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                      {selectedProject.objective}
                    </p>
                  </div>

                  {/* Features Section */}
                  <div>
                    <h4 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                      <span className="text-[#ff8c00] font-mono">{">"}</span> Key Features
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedProject.features.map((feature, i) => (
                        <div key={i} className="bg-[#111] p-5 rounded-xl border border-[#ff8c00]/10 hover:border-[#ff8c00]/40 transition-colors group">
                          <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-[#ff8c00] flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                            <div>
                              <strong className="text-gray-100 block mb-1">{feature.name}</strong>
                              <span className="text-gray-400 text-sm leading-relaxed">{feature.desc}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Col: Meta & Links (Sticky Sidebar effect on desktop) */}
                <div className="w-full lg:w-[320px] shrink-0 space-y-6">
                  
                  {/* Tech Stack Box */}
                  <div className="bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] p-6 rounded-xl border border-white/5 shadow-inner">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Tech Stack Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1.5 text-xs font-mono font-bold text-[#ffaa00] bg-[#ff8c00]/10 border border-[#ff8c00]/30 rounded shadow-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Team Box */}
                  {selectedProject.collaborators && (
                    <div className="bg-[#111] p-6 rounded-xl border border-white/5">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Team</h4>
                      <p className="text-gray-300 text-sm font-medium">{selectedProject.collaborators}</p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-4 flex flex-col gap-3">
                    {selectedProject.liveLink && (
                      <a 
                        href={selectedProject.liveLink} 
                        target="_blank" 
                        rel="noreferrer"
                        className="group flex items-center justify-center gap-2 w-full py-3.5 rounded bg-[#ff8c00] text-black font-bold hover:bg-[#ffaa00] shadow-[0_0_20px_rgba(255,140,0,0.3)] hover:shadow-[0_0_30px_rgba(255,140,0,0.5)] transition-all"
                      >
                        <ExternalLink className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" /> 
                        View Live Project
                      </a>
                    )}
                    {selectedProject.githubLink && (
                      <a 
                        href={selectedProject.githubLink} 
                        target="_blank" 
                        rel="noreferrer"
                        className="group flex items-center justify-center gap-2 w-full py-3.5 rounded bg-transparent border-2 border-[#ff8c00]/50 text-[#ff8c00] font-bold hover:bg-[#ff8c00]/10 hover:border-[#ff8c00] transition-all"
                      >
                        <Github className="w-4 h-4 group-hover:scale-110 transition-transform" /> 
                        View Source Code
                      </a>
                    )}
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Adding a custom scrollbar style for the modal specifically so it matches the theme */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0d0d0d;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #ff8c00;
        }
      `}</style>

    </section>
  );
};

export default ProjectsSection;