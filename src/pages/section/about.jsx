import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaUserShield, FaCode, FaTerminal, FaRocket } from "react-icons/fa";
import aboutImg from "../../assets/image/about.jpeg"; // Your profile image

const About = () => {
  const stats = [
    { label: "Experience", value: "5+", suffix: "Years" },
    { label: "Completed", value: "50+", suffix: "Projects" },
    { label: "Uptime", value: "100%", suffix: "Success" },
  ];

  const techHighlights = ["MERN", "TypeScript", "Flutter", "DevOps", "SQL"];

  return (
    <section
      id="about"
      className="min-h-screen bg-[#030303] text-amber-500 font-mono py-20 px-6 overflow-hidden relative"
    >
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-amber-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* ================= SECTION HEADER ================= */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 border border-amber-500/30 px-4 py-1.5 rounded-full mb-4 bg-amber-950/10"
          >
            <FaUserShield className="text-xs animate-pulse" />
            <span className="text-[10px] uppercase font-black tracking-[0.3em]">
              System_User // Identity_Check
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-white italic tracking-tighter uppercase">
            Architecting <span className="text-amber-500">Digital</span> Ecosystems
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* ================= LEFT: PROFILE VISUAL (LG: Col 5) ================= */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative group"
          >
            {/* Technical Frame Accents */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-amber-500 z-10" />
            <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-amber-500 z-10" />
            
            <div className="relative rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-amber-500/20">
              <img
                src={aboutImg}
                alt="Profile"
                className="w-full h-[500px] object-cover object-right transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              
              {/* Floating ID Tag */}
              <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-md border border-amber-500/40 p-4 rounded-lg">
                <p className="text-[10px] text-amber-500/60 mb-1 font-bold">UID_TOKEN</p>
                <p className="text-white font-black tracking-widest text-sm">DEV_ABHIJIT_2004</p>
              </div>
            </div>

            {/* Dynamic Scan Line Effect */}
            <motion.div 
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 w-full h-[2px] bg-amber-500/30 z-20 shadow-[0_0_15px_amber]"
            />
          </motion.div>

          {/* ================= RIGHT: CONTENT (LG: Col 7) ================= */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* 1. The Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-amber-950/5 border border-amber-500/10 p-8 rounded-3xl backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <FaTerminal className="text-amber-500" />
                <span className="text-[10px] font-bold text-amber-500/40 uppercase tracking-widest">Biography_Manifest</span>
              </div>
              
              <div className="text-amber-100/90 text-lg leading-relaxed space-y-4">
                <p>
                  <Typewriter
                    words={["I am a Full Stack Developer specializing in the intersection of scalable backend logic and high-fidelity frontend architecture."]}
                    loop={1}
                    cursor
                    cursorStyle="_"
                    typeSpeed={30}
                  />
                </p>
                <p className="text-sm font-light text-amber-100/70">
                  With a core focus on the <span className="text-white font-bold italic">MERN Stack, TypeScript, and SQL</span>, I build applications that prioritize performance and user experience. My approach combines rigorous engineering principles with creative design thinking.
                </p>
                <p className="text-sm font-light text-amber-100/70">
                  Beyond web tech, I deploy cross-platform mobile solutions using <span className="text-white font-bold italic">Flutter</span> and manage seamless infrastructure through modern <span className="text-white font-bold italic">DevOps</span> practices.
                </p>
              </div>

              {/* Tech Pills */}
              <div className="flex flex-wrap gap-3 mt-8">
                {techHighlights.map((tech) => (
                  <span key={tech} className="px-3 py-1 border border-amber-500/30 rounded text-[10px] font-bold text-amber-500 bg-amber-500/5 hover:bg-amber-500 hover:text-black transition-colors">
                    {tech}
                  </span >
                ))}
              </div>
            </motion.div>

            {/* 2. Stats Bento */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl text-center group hover:border-amber-500/40 transition-colors"
                >
                  <p className="text-4xl font-black text-white group-hover:scale-110 transition-transform">
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase text-amber-500/40 font-bold mt-2 tracking-widest">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* 3. Call to Action */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row items-center gap-6 pt-4"
            >
              <a
                href="#contact"
                className="w-full sm:w-auto px-10 py-4 bg-amber-500 text-black font-black uppercase tracking-[0.2em] rounded-xl hover:bg-white transition-all duration-300 shadow-[0_10px_30px_rgba(245,158,11,0.2)] text-center text-sm"
              >
                Establish_Connection
              </a>
              <div className="flex items-center gap-4 text-amber-500/40 text-xs font-bold">
                 <FaRocket className="animate-bounce" />
                 <span>READY FOR DEPLOYMENT</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Decorative Scanline HUD Effect */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[length:100%_4px,4px_100%] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))]" />
    </section>
  );
};

export default About;