import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNode, FaPhp, 
  FaDocker, FaGitAlt, FaFigma, FaPalette 
} from "react-icons/fa";
import { 
  SiNextdotjs, SiTailwindcss, SiExpress, SiPostgresql, 
  SiMongodb, SiPostman, SiLinux, SiFlutter, SiDart 
} from "react-icons/si";


const ALL_SKILLS = [
  { id: "react", name: "React.js", icon: <FaReact />, cat: "Frontend", level: 94, info: "Virtual DOM, Hooks, Context API", use: "Scalable SPAs" },
  { id: "next", name: "Next.js", icon: <SiNextdotjs />, cat: "Frontend", level: 88, info: "SSR, ISR, App Router", use: "Production SEO" },
  { id: "node", name: "Node.js", icon: <FaNode />, cat: "Backend", level: 89, info: "V8 Engine, Event-Loop", use: "High-Perf Servers" },
  { id: "tailwind", name: "Tailwind", icon: <SiTailwindcss />, cat: "Frontend", level: 93, info: "Utility-first CSS, PurgeCSS", use: "Rapid UI/UX" },
  { id: "mongo", name: "MongoDB", icon: <SiMongodb />, cat: "Database", level: 90, info: "NoSQL, BSON, Aggregations", use: "Big Data" },
  { id: "flutter", name: "Flutter", icon: <SiFlutter />, cat: "Mobile", level: 84, info: "Dart, Skia Engine, Widgets", use: "Cross-platform" },
  { id: "js", name: "JavaScript", icon: <FaJs />, cat: "Frontend", level: 92, info: "ES6+, Async/Await, DOM", use: "Web Logic" },
  { id: "docker", name: "Docker", icon: <FaDocker />, cat: "Tools", level: 80, info: "Containerization, Microservices", use: "Deployment" },
  { id: "postgres", name: "PostgreSQL", icon: <SiPostgresql />, cat: "Database", level: 85, info: "SQL, ACID Compliance, JSONB", use: "Data Integrity" },
  { id: "express", name: "Express", icon: <SiExpress />, cat: "Backend", level: 87, info: "Middleware, MVC Pattern", use: "RESTful APIs" },
  { id: "git", name: "Git", icon: <FaGitAlt />, cat: "Tools", level: 93, info: "Version Control, CI/CD", use: "Collaboration" },
  { id: "dart", name: "Dart", icon: <SiDart />, cat: "Mobile", level: 82, info: "AOT/JIT Compilation, OOP", use: "Mobile Apps" },
  { id: "php", name: "PHP", icon: <FaPhp />, cat: "Backend", level: 85, info: "Server-side scripting", use: "Legacy Systems" },
  { id: "html", name: "HTML5", icon: <FaHtml5 />, cat: "Frontend", level: 95, info: "Semantic Tags, Web APIs", use: "Structure" },
  { id: "css", name: "CSS3", icon: <FaCss3Alt />, cat: "Frontend", level: 90, info: "Animations, Flex, Grid", use: "Presentation" },
  { id: "postman", name: "Postman", icon: <SiPostman />, cat: "Tools", level: 91, info: "API Documentation & Testing", use: "QA" },
  { id: "linux", name: "Linux", icon: <SiLinux />, cat: "Tools", level: 78, info: "Shell, CLI, SSH, Bash", use: "Infrastructure" },
  { id: "figma", name: "Figma", icon: <FaFigma />, cat: "Design", level: 85, info: "Prototyping, Design Systems", use: "UI Design" },
  { id: "palette", name: "Branding", icon: <FaPalette />, cat: "Design", level: 89, info: "Visual Identity, Vector Art", use: "Creatives" },
];

export default function CyberSkillsInterface() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const activeTech = ALL_SKILLS[activeIndex];
const dialRef = useRef(null);
const itemRefs = useRef([]);

useEffect(() => {
  const container = dialRef.current;
  const activeItem = itemRefs.current[activeIndex];

  if (container && activeItem) {
    const containerRect = container.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();

    const offset =
      itemRect.left -
      containerRect.left -
      containerRect.width / 2 +
      itemRect.width / 2;

    container.scrollBy({ left: offset, behavior: "smooth" });
  }
}, [activeIndex]);

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % ALL_SKILLS.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleManualSelect = (index) => {
    setIsAutoPlaying(false);
    setActiveIndex(index);
    setTimeout(() => setIsAutoPlaying(true), 15000);
  };

  return (
    <section id="skills" className="min-h-screen bg-[#020202] text-amber-500 font-mono overflow-hidden selection:bg-amber-500/30">
      
      {/* HUD Background elements */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,4px_100%]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.05)_0%,transparent_70%)]" />

      {/* ================= MOBILE VIEW (DIAL INTERFACE) ================= */}
      <div className="lg:hidden flex flex-col h-screen p-6 justify-between relative">
        
        {/* 1. Main Focus unit */}
        <div className="flex-1 flex flex-col items-center justify-center pt-10">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTech.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
              className="relative w-full max-w-[320px] bg-amber-950/10 border border-amber-500/20 p-8 rounded-[2rem] backdrop-blur-md"
            >
              {/* Radial HUD Ring */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="50" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-amber-900/30" />
                  <motion.circle 
                    cx="64" cy="64" r="50" stroke="currentColor" strokeWidth="4" fill="transparent" 
                    strokeDasharray={314}
                    initial={{ strokeDashoffset: 314 }}
                    animate={{ strokeDashoffset: 314 - (314 * activeTech.level) / 100 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,1)]"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-3xl text-amber-400">
                  {activeTech.icon}
                </div>
              </div>

              <div className="mt-16 text-center">
                <h2 className="text-4xl font-black uppercase italic tracking-tighter text-white">
                  {activeTech.name}
                </h2>
                <div className="text-[10px] opacity-60 mt-1 uppercase tracking-[0.2em] font-bold">
                  Class: {activeTech.cat} // Level: {activeTech.level}%
                </div>

                <p className="mt-6 text-amber-100/70 text-sm leading-snug h-12">
                  {activeTech.info}
                </p>

                <div className="mt-8 pt-6 border-t border-amber-500/20 flex justify-between items-center">
                  <div className="text-left">
                    <span className="block text-[8px] opacity-40 uppercase">Optimal Use</span>
                    <span className="text-amber-400 font-bold italic text-xs">{activeTech.use}</span>
                  </div>
                  <div className="bg-amber-500 text-black px-3 py-1 rounded text-[10px] font-black animate-pulse">
                    ACTIVE
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 2. Cylindrical Selector Dial */}
      {/* 2. Cylindrical Selector Dial */}
<div className="h-48 relative flex flex-col justify-center pb-8">
  <div className="text-center mb-4 text-[10px] font-bold tracking-widest opacity-40">
    &lt; ROTATE SELECTION DIAL &gt;
  </div>

  {/* Scroll Container */}
  <div
    ref={dialRef}
    className="flex items-center gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory"
  >
    {/* Left Spacer (pushes first item to center) */}
    <div className="flex-shrink-0 w-[50vw]" />

    {ALL_SKILLS.map((tech, index) => (
      <motion.div
        key={tech.id}
        ref={(el) => (itemRefs.current[index] = el)}
        onClick={() => handleManualSelect(index)}
        animate={{
          scale: activeIndex === index ? 1.4 : 0.7,
          opacity: activeIndex === index ? 1 : 0.3,
          rotateY: (index - activeIndex) * 25,
          translateZ: activeIndex === index ? 20 : -50,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
        className={`
          flex-shrink-0 w-20 h-20 snap-center rounded-2xl border-2 flex items-center justify-center text-3xl
          ${
            activeIndex === index
              ? "bg-amber-500 border-white text-black drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]"
              : "bg-black border-amber-500/40 text-amber-500"
          }
        `}
      >
        {tech.icon}
      </motion.div>
    ))}

    {/* Right Spacer */}
    <div className="flex-shrink-0 w-[50vw]" />
  </div>

  {/* Focus Brackets — Now EXACT viewport center */}
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-24 h-24 border-2 border-amber-500/20 pointer-events-none rounded-3xl" />
</div>

      </div>


      {/* ================= DESKTOP VIEW (MAINTAINED 3D GRID) ================= */}
      <div className="hidden lg:grid grid-cols-12 gap-10 max-w-7xl mx-auto h-screen items-center px-10">
        
        {/* Left Card */}
        <div className="col-span-4 space-y-6">
          <motion.div layout className="bg-amber-950/10 border border-amber-500/40 p-8 rounded-2xl backdrop-blur-xl relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="flex items-center gap-6">
                  <div className="text-7xl text-amber-400 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                    {activeTech.icon}
                  </div>
                  <div>
                    <h2 className="text-4xl font-black uppercase text-white tracking-tighter italic">{activeTech.name}</h2>
                    <span className="inline-block border border-amber-500 px-2 py-0.5 text-[10px] font-bold mt-2">SECTOR: {activeTech.cat}</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] text-amber-500/40 uppercase mb-2 font-bold tracking-[0.2em]">Data_Output</p>
                    <p className="text-amber-100/90 text-lg leading-tight">{activeTech.info}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-amber-500/40 uppercase mb-2 font-bold tracking-[0.2em]">Application</p>
                      <p className="text-amber-400 font-bold italic">{activeTech.use}</p>
                    </div>
                    <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className={`h-4 w-1.5 ${i < activeTech.level / 20 ? 'bg-amber-500 shadow-[0_0_8px_amber]' : 'bg-amber-900/20'}`} />
                        ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="bg-black/40 border border-amber-500/20 p-4 rounded text-[10px] text-amber-500/40">
             {`> SEARCH_STATUS: CONNECTED`} <br />
             {`> ACTIVE_MODULE: ${activeTech.id}_v2.0`} <br />
             {`> INTERFACE_LOAD: STABLE`}
          </div>
        </div>

        {/* Right Isometric Grid */}
        <div className="col-span-8 flex justify-center items-center h-full" style={{ perspective: "1500px" }}>
             <div className="grid grid-cols-5 gap-6 transform-gpu rotate-x-[25deg] rotate-z-[12deg]">
                {ALL_SKILLS.map((tech, index) => (
                  <motion.div
                    key={tech.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    whileHover={{ translateZ: 40, scale: 1.1 }}
                    className={`
                      w-32 h-32 border-2 flex flex-col items-center justify-center gap-3 cursor-crosshair transition-all relative
                      ${activeIndex === index 
                        ? 'bg-amber-500 border-white text-black shadow-[0_0_40px_rgba(245,158,11,0.5)]' 
                        : 'bg-black/80 border-amber-500/30 text-amber-500/70'}
                    `}
                  >
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-current" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-current" />
                    <div className="text-4xl">{tech.icon}</div>
                    <span className="text-[10px] font-black uppercase tracking-widest">{tech.name}</span>
                  </motion.div>
                ))}
             </div>
        </div>
      </div>

      <style jsx={true}>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        /* 3D Perspective for Mobile Dial */
        .lg\\:hidden {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}