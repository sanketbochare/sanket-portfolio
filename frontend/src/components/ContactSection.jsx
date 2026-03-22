import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Github, Linkedin, MessageCircle, Mail, ExternalLink } from 'lucide-react';

const contactMethods = [
  {
    id: "whatsapp",
    title: "WhatsApp",
    desc: "Start a quick chat with me directly.",
    icon: <MessageCircle className="w-8 h-8" />,
    link: "https://wa.me/8308490603",
    buttonText: "MESSAGE NOW",
    delay: "0"
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    desc: "Let's build a professional network.",
    icon: <Linkedin className="w-8 h-8" />,
    link: "https://www.linkedin.com/in/sanketbochare/",
    buttonText: "CONNECT",
    delay: "100"
  },
  {
    id: "github",
    title: "GitHub",
    desc: "Check out my latest repositories & code.",
    icon: <Github className="w-8 h-8" />,
    link: "https://github.com/sanketbochare",
    buttonText: "VIEW PROFILE",
    delay: "200"
  },
  {
    id: "email",
    title: "Email",
    desc: "Drop me an email for project inquiries.",
    icon: <Mail className="w-8 h-8" />,
    link: "mailto:sanketbochare@gmail.com", 
    buttonText: "SEND EMAIL",
    delay: "300"
  }
];

const ContactSection = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: false, offset: 100 });
  }, []);

  return (
    <section className="relative w-full min-h-[80vh] bg-[#050505] text-[#d0d0d0] py-20 px-6 md:px-12 lg:px-24 overflow-hidden font-sans flex flex-col justify-center">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-[30%] left-[-5%] w-[400px] h-[400px] bg-[#ff8c00]/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#ff3300]/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="mb-16 text-center" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#ff8c00]/10 border border-[#ff8c00]/30 mb-6 shadow-[0_0_15px_rgba(255,140,0,0.15)]">
            <span className="text-[#ff8c00] font-mono text-sm">{">_ ./initiate_contact.sh"}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">
            Let's {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8c00] via-[#ffaa00] to-[#ff5500] drop-shadow-[0_0_10px_rgba(255,140,0,0.3)]">
              Connect.
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Whether you have a question, a project proposal, or just want to say hi, 
            my inbox is always open. I'll try my best to get back to you!
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {contactMethods.map((method) => (
            <div 
              key={method.id}
              data-aos="fade-up"
              data-aos-delay={method.delay}
              /* UPDATED: Uses bg-white/[0.03] to create a visible frosted glass shape that pops against the black background */
              className="group relative flex flex-col items-center text-center p-8 sm:p-10 rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-[#ff8c00]/50 hover:bg-[#ff8c00]/[0.05] hover:shadow-[0_0_30px_rgba(255,140,0,0.15)] transition-all duration-500 overflow-hidden"
            >
              {/* Top Hover Gradient Ray */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff8c00]/0 to-transparent group-hover:via-[#ff8c00]/80 transition-all duration-700"></div>

              {/* Icon Container - Now clearly visible with a slightly lighter background and border */}
              <div className="w-20 h-20 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-gray-300 group-hover:text-[#ff8c00] group-hover:border-[#ff8c00]/40 group-hover:bg-[#ff8c00]/10 group-hover:shadow-[0_0_20px_rgba(255,140,0,0.2)] group-hover:-translate-y-2 transition-all duration-500 mb-6">
                {method.icon}
              </div>

              {/* Text Info */}
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#ffaa00] transition-colors duration-300">
                {method.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base mb-8 font-medium">
                {method.desc}
              </p>

              {/* Action Button - Now clearly outlined and filled slightly so it looks clickable before hovering */}
              <a 
                href={method.link}
                target="_blank"
                rel="noreferrer"
                className="mt-auto relative w-full overflow-hidden flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all duration-300 bg-white/[0.03] border border-white/20 text-white group-hover:border-[#ff8c00] group-hover:bg-[#ff8c00] group-hover:text-black group-hover:shadow-[0_0_20px_rgba(255,140,0,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {method.buttonText}
                  <ExternalLink className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ContactSection;