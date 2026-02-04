import axios from "axios";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaTerminal, FaCode } from "react-icons/fa";

function Project() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          "https://balajidryfruits.com/portfolio/get/get_all_projects.php"
        );
        setCards(response.data.data);
      } catch (error) {
        console.error("Error fetching project data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <section
      id="project"
      className="min-h-screen relative w-full text-amber-500 font-mono bg-[#020202] overflow-hidden py-24 px-6"
    >
      {/* Background HUD Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 bg-[length:100%_4px,4px_100%] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))]" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-amber-500/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 border border-amber-500/30 px-4 py-1.5 rounded-full mb-4 bg-amber-950/10"
          >
            <FaTerminal className="text-xs animate-pulse" />
            <span className="text-[10px] uppercase font-black tracking-[0.3em]">
              Archive // Deployment_History
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-white italic tracking-tighter uppercase">
            Featured <span className="text-amber-500">Engagements</span>
          </h2>
          <p className="text-amber-500/50 mt-4 max-w-xl text-sm leading-relaxed uppercase tracking-widest">
            Detailed log of software solutions, architectural builds, and technical deployments.
          </p>
        </div>

        {/* Project Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-xs animate-pulse">DECRYPTING_DATA_FILES...</p>
          </div>
        ) : (
          <motion.div 
            initial="hidden"
            whileInView="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {cards.map((card, index) => (
              <ProjectCard key={index} card={card} index={index} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

const ProjectCard = ({ card, index }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
      }}
      whileHover={{ y: -10 }}
      className="group relative bg-amber-950/5 border border-amber-500/20 rounded-2xl overflow-hidden backdrop-blur-sm flex flex-col h-[480px]"
    >
      {/* Visual Header / Image */}
      <div className="relative h-56 overflow-hidden border-b border-amber-500/20">
        {/* Tech scanlines on image */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle,transparent_20%,black_150%)]" />
        <div className="absolute inset-0 z-10 opacity-20 group-hover:opacity-0 transition-opacity duration-500 bg-[size:15px_15px] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]" />
        
        <img
          src={`https://balajidryfruits.com/${card.img_url}`}
          alt={card.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
        />

        {/* Project ID Tag */}
        <div className="absolute top-4 left-4 z-20 bg-black/80 border border-amber-500/40 px-3 py-1 rounded-md">
          <span className="text-[10px] font-black text-amber-500">ID_{index + 1}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1 relative">
        {/* Technical Corner Brackets */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-amber-500/30 group-hover:border-amber-500 transition-colors" />
        
        <div className="mb-4">
          <h3 className="text-xl font-black text-white uppercase tracking-tighter italic mb-2 group-hover:text-amber-500 transition-colors">
            {card.title}
          </h3>
          <div className="flex gap-2 mb-4">
            <span className="flex items-center gap-1 text-[9px] font-bold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded text-amber-400">
               <FaCode /> MERN_STACK
            </span>
            <span className="flex items-center gap-1 text-[9px] font-bold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded text-amber-400">
               <FaTerminal /> PRODUCTION
            </span>
          </div>
          <p className="text-amber-100/60 text-xs leading-relaxed line-clamp-3 font-light">
            {card.description}
          </p>
        </div>

        <div className="mt-auto flex gap-4">
          <motion.a
            whileTap={{ scale: 0.95 }}
            href={card.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-amber-500 hover:bg-white text-black font-black uppercase text-[10px] py-3 rounded-lg text-center transition-colors flex items-center justify-center gap-2"
          >
            Execute_Link <FaExternalLinkAlt className="text-[8px]" />
          </motion.a>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="px-4 border border-amber-500/30 hover:border-amber-500 rounded-lg text-amber-500 transition-colors"
          >
            <FaGithub />
          </motion.button>
        </div>
      </div>

      {/* Animated Bottom Progress Bar */}
      <motion.div 
        className="absolute bottom-0 left-0 h-[2px] bg-amber-500"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </motion.div>
  );
};

export default Project;