import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import image from "../../assets/image/user.webp";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Terminal,
  Cpu,
} from "lucide-react";

function Hero_section() {

  const [nav, setNav] = useState(0);
  const roles = [
    "Full Stack Developer",
    "System Architect",
    "MERN Stack Engineer",
    "UI/UX Designer",
  ];

  return (
    <div
      className="relative min-h-[100dvh] w-full bg-[#050505] text-white overflow-hidden font-mono"
      id="home"
    >
      {/* --- BACKGROUND IMAGE SHOWCASE --- */}
      <div className="absolute inset-0 z-0">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url(${image})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom center", // Mobile: Focus on face/top
            backgroundSize: "cover", // Mobile: Full screen image
          }}
        >
          {/* Desktop specific positioning override */}
          <style jsx={true}>{`
            @media (min-width: 1024px) {
              div {
                background-position: center  !important;
                background-size: contain !important;
                width: 100% !important;
              }
            }
          `}</style>

          {/* Black & White Style + Contrast Tuning */}
          <div className="absolute inset-0 bg-black/30 backdrop-grayscale-[1]"></div>

          {/* Fading Gradients: Bottom-up for text readability and Right-Left for desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent"></div>
        </div>
      </div>

      {/* --- TECH OVERLAYS --- */}
      <div className="absolute inset-0 z-[1] opacity-[0.05] pointer-events-none bg-[linear-gradient(to_right,#f59e0b_1px,transparent_1px),linear-gradient(to_bottom,#f59e0b_1px,transparent_1px)] bg-[size:30px_30px] lg:bg-[size:45px_45px]"></div>
      <div className="absolute top-[20%] left-[-10%] z-[1] w-[60%] lg:w-[40%] h-[40%] bg-amber-600/10 blur-[100px] lg:blur-[120px] rounded-full"></div>

      {/* --- NAVBAR --- */}
      <div className="fixed z-[1000] top-5 w-full flex justify-center px-4 lg:px-24">
        <nav className=" w-xl flex items-center justify-center px-4">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center justify-between gap-6 px-8 py-3  rounded-xl bg-black/60 backdrop-blur-xl border border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.1)]"
          >
            {["Home", "Project", "About", "Skills", "Contact"].map((item) => (
              <a
                key={item}
                onClick={()=>setNav(item )}
                href={`#${item.toLowerCase()}`}
                className="text-[10px] font-bold uppercase tracking-widest text-amber-400 hover:text-amber-500 transition-all relative group"
              >
                {item}
                <span className={`absolute -bottom-1 left-0 w-0 h-[1px] bg-amber-500 transition-all group-hover:w-full ${nav === item ? 'w-full' : ''}`}></span>
              </a>
            ))}
          </motion.div>
        </nav>
      </div>

      {/* --- MAIN CONTENT --- */}
      {/* 
          Mobile: justify-end + pb-10 (Pins text to bottom)
          Desktop: justify-center + items-start (Standard layout)
      */}
      <div className="relative z-10 flex flex-col justify-end lg:justify-center items-start h-[100dvh] px-6 sm:px-16 lg:px-24 pb-12 lg:pb-0">
        {/* Status Tag (Smaller on mobile) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 mb-4 lg:mb-6"
        >
          <span className="relative flex h-1.5 w-1.5 lg:h-2 lg:w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 lg:h-2 lg:w-2 bg-amber-500"></span>
          </span>
          <span className="text-[8px] lg:text-[10px] uppercase tracking-[0.3em] lg:tracking-[0.4em] text-amber-500/80 font-black">
            System_Active // ID_V24
          </span>
        </motion.div>

        {/* Main Name (Shrinks on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-6xl lg:text-8xl font-black tracking-tighter mb-2 lg:mb-4 leading-none uppercase">
            ABHIJIT <br />
            <span className=" pr-8 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 italic">
              GAUTAM
            </span>
          </h1>

          <div className="flex items-center gap-2 h-8 lg:h-12 text-sm lg:text-3xl font-bold text-gray-400">
            <Terminal size={14} className="text-amber-500 lg:w-6 lg:h-6" />
            <Typewriter
              words={roles}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </div>
        </motion.div>

        {/* Description (Hides some details on mobile for clean look) */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-[280px] lg:max-w-lg text-gray-400 mt-4 lg:mt-8 leading-relaxed text-[10px] lg:text-base border-l border-amber-500/30 pl-4 lg:pl-6"
        >
          Architecting high-performance digital systems with
          <span className="text-white font-medium ml-1">
            aesthetic precision
          </span>
          .
        </motion.p>

        {/* Buttons (Side-by-side on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 lg:mt-12 flex flex-row lg:flex-wrap gap-4 lg:gap-6"
        >
          <a href="#project">
            <button className="group relative px-5 lg:px-10 py-3 lg:py-4 bg-amber-500 text-black font-black uppercase text-[8px] lg:text-xs tracking-widest transition-all">
              <span className="relative z-10 flex items-center gap-2">
                Init <ArrowUpRight className="w-3 h-3 lg:w-4 lg:h-4" />
              </span>
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/40 opacity-40 group-hover:animate-shine" />
            </button>
          </a>

          <a href="#contact">
            <button className="px-5 lg:px-10 py-3 lg:py-4 border border-amber-500/20 text-amber-500 font-bold uppercase text-[8px] lg:text-xs tracking-widest hover:bg-amber-500/5 transition-all">
              Contact
            </button>
          </a>
        </motion.div>

        {/* --- MOBILE SOCIAL LINKS --- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 flex gap-6 lg:gap-8 text-gray-500"
        >
          <a href="#" className="hover:text-amber-500 transition-colors">
            <Github size={18} />
          </a>
          <a href="#" className="hover:text-amber-500 transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="#" className="hover:text-amber-500 transition-colors">
            <Mail size={18} />
          </a>
        </motion.div>
      </div>

      {/* Sidebar Decorator (Hides on mobile) */}
      <div className="absolute right-10 bottom-10 hidden lg:flex items-center gap-4 rotate-[-90deg] origin-right opacity-30">
        <p className="text-[10px] tracking-[0.5em] uppercase font-bold">
          SECURE_CONNECTION_v4.0
        </p>
        <Cpu size={14} className="text-amber-500" />
      </div>

      <style jsx>{`
        @keyframes shine {
          100% {
            left: 125%;
          }
        }
        .animate-shine {
          animation: shine 0.8s;
        }
      `}</style>
    </div>
  );
}

export default Hero_section;
