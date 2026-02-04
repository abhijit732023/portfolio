import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaLinkedin, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, 
  FaMapMarkerAlt, FaCheckCircle, FaExclamationCircle, FaGithub, 
  FaTwitter, FaDiscord, FaTelegram, FaCopy, FaClock, FaSatellite 
} from "react-icons/fa";

// Component for Social Tiles to keep main code clean
const SocialTile = ({ soc }) => (
  <motion.a
    href={soc.link}
    target="_blank"
    rel="noreferrer"
    whileHover={{ y: -5, scale: 1.02 }}
    whileTap={{ scale: 0.95 }}
    className={`group relative aspect-square bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center transition-all duration-500 ${soc.color}`}
  >
    <span className="text-xl md:text-2xl mb-1 group-hover:scale-110 transition-transform">{soc.icon}</span>
    <span className="text-[9px] font-bold uppercase tracking-tighter opacity-50 group-hover:opacity-100">{soc.label}</span>
  </motion.a>
);

function Contact() {
  const [form, setForm] = useState({ email: "", mobile: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(""); // 'success' | 'error' | ''
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  // Live Mumbai Time Clock
  useEffect(() => {
    const updateTime = () => {
      const time = new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setCurrentTime(time);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = useCallback((text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(""), 2000);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    setProgress(20);

    // Simulated progress logic
    const interval = setInterval(() => {
      setProgress(prev => (prev < 90 ? prev + 10 : prev));
    }, 200);

    try {
      // Replace with your actual backend URL
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      clearInterval(interval);
      setProgress(100);

      if (res.ok) {
        setStatus("success");
        setForm({ email: "", mobile: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
      setProgress(0);
    } finally {
      setLoading(false);
      setTimeout(() => { setStatus(""); setProgress(0); }, 5000);
    }
  };

  return (
    <section id="contact" className="min-h-screen w-full bg-[#030303] text-amber-500 font-mono overflow-x-hidden selection:bg-amber-500/30">
      
      {/* HUD Scanline Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[length:100%_4px,4px_100%] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))]" />

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-24">
        
        {/* Cinematic Header */}
        <header className="mb-12 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl"
          >
            <h2 className="text-5xl md:text-8xl font-black mb-4 tracking-tighter uppercase italic leading-none text-white">
              GET IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-600">TOUCH</span>
            </h2>
            <p className="text-amber-500/60 text-lg md:text-xl font-light">
              System Ready. Establishing secure communication channel for project inquiries and digital collaborations.
            </p>
          </motion.div>
          
          {/* Status HUD Block */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-amber-950/10 border border-amber-500/20 px-6 py-4 rounded-2xl backdrop-blur-xl flex items-center gap-5 shadow-2xl self-start lg:self-end"
          >
            <div className="relative h-3 w-3">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75"></span>
              <span className=" absolute inline-flex h-3 w-3 rounded-full bg-green-400 "></span>
              {/* <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span> */}
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-widest text-amber-500/40 font-bold">Mumbai // Local_Time</p>
              <p className="text-lg font-mono text-amber-100 flex items-center gap-2">
                <FaClock className="text-amber-500 text-sm" /> {currentTime}
              </p>
            </div>
          </motion.div>
        </header>

        {/* Responsive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-amber-950/5 border border-amber-500/10 rounded-[2rem] p-8 relative overflow-hidden"
            >
              <h3 className="text-xl font-bold mb-8 text-white uppercase italic">Direct_Frequency</h3>
              <div className="space-y-4">
                {/* Email Item */}
                <div onClick={() => handleCopy("abhijitgautam2004@email.com", "email")} className="cursor-pointer group flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-amber-500/10 transition-all border border-transparent hover:border-amber-500/30">
                  <div className="flex items-center gap-4">
                    <FaEnvelope className="text-amber-500 text-xl" />
                    <div className="overflow-hidden">
                      <p className="text-[9px] uppercase text-amber-500/40 font-bold">Email_Protocol</p>
                      <p className="text-xs md:text-sm text-amber-100 truncate">abhijitgautam2004@email.com</p>
                    </div>
                  </div>
                  <FaCopy className={`text-sm ${copied === 'email' ? 'text-green-400' : 'text-amber-500/20'}`} />
                </div>

                {/* Phone Item */}
                <div onClick={() => handleCopy("+91 8976350904", "phone")} className="cursor-pointer group flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-amber-500/10 transition-all border border-transparent hover:border-amber-500/30">
                  <div className="flex items-center gap-4">
                    <FaPhone className="text-amber-500 text-xl" />
                    <div>
                      <p className="text-[9px] uppercase text-amber-500/40 font-bold">Voice_Comm</p>
                      <p className="text-sm text-amber-100">+91 8976350904</p>
                    </div>
                  </div>
                  <FaCopy className={`text-sm ${copied === 'phone' ? 'text-green-400' : 'text-amber-500/20'}`} />
                </div>

                {/* Location Item */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-transparent">
                  <FaMapMarkerAlt className="text-amber-500 text-xl" />
                  <div>
                    <p className="text-[9px] uppercase text-amber-500/40 font-bold">Coordinates</p>
                    <p className="text-sm text-amber-100">Mumbai, Maharashtra, IN</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Social Grid (Nested inside left col) */}
            <div className="grid grid-cols-3 gap-4">
               {[
                 { icon: <FaGithub />, link: "https://github.com/abhijit732023", color: "hover:bg-white/10 hover:text-white", label: "Github" },
                 { icon: <FaLinkedin />, link: "https://linkedin.com/in/abhijitgautam-dev", color: "hover:bg-[#0077b5] hover:text-white", label: "LinkedIn" },
                 { icon: <FaTwitter />, link: "#", color: "hover:bg-[#1da1f2] hover:text-white", label: "X" },
                 { icon: <FaInstagram />, link: "https://instagram.com/abhijit______83", color: "hover:bg-pink-600 hover:text-white", label: "Insta" },
                 { icon: <FaWhatsapp />, link: "https://wa.me/8976350904", color: "hover:bg-[#25d366] hover:text-white", label: "Wp" },
                 { icon: <FaDiscord />, link: "#", color: "hover:bg-[#5865f2] hover:text-white", label: "Discord" },
               ].map((soc, i) => <SocialTile key={i} soc={soc} />)}
            </div>
          </div>

          {/* Right Column: Main Terminal Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-8 bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-3xl relative shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
            
            <form onSubmit={handleSubmit} className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-bold italic tracking-tighter text-white">Terminal.v4.0.1</h3>
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500/20"></div>
                  <div className="h-2 w-2 rounded-full bg-yellow-500/20"></div>
                  <div className="h-2 w-2 rounded-full bg-green-500/20"></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="group relative">
                  <input 
                    type="email" name="email" value={form.email} required onChange={handleChange} 
                    className="peer w-full bg-transparent border-b border-white/10 py-3 focus:border-amber-500 outline-none transition-all placeholder-transparent" 
                    placeholder="Email" 
                  />
                  <label className="absolute left-0 top-0 text-[10px] uppercase font-bold tracking-widest text-amber-500/40 peer-focus:text-amber-500 transition-all -translate-y-6 peer-placeholder-shown:translate-y-3 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-focus:-translate-y-6 peer-focus:text-[10px]">
                    Client_Email
                  </label>
                </div>
                <div className="group relative">
                  <input 
                    type="tel" name="mobile" value={form.mobile} onChange={handleChange} 
                    className="peer w-full bg-transparent border-b border-white/10 py-3 focus:border-amber-500 outline-none transition-all placeholder-transparent" 
                    placeholder="Mobile" 
                  />
                  <label className="absolute left-0 top-0 text-[10px] uppercase font-bold tracking-widest text-amber-500/40 peer-focus:text-amber-500 transition-all -translate-y-6 peer-placeholder-shown:translate-y-3 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-focus:-translate-y-6 peer-focus:text-[10px]">
                    Frequency_Mobile
                  </label>
                </div>
              </div>

              <div className="mb-8 relative flex-1 min-h-[150px]">
                <textarea 
                  name="message" value={form.message} required onChange={handleChange} 
                  className="peer w-full h-full bg-white/5 rounded-2xl p-6 border border-white/10 focus:border-amber-500 outline-none transition-all resize-none placeholder-transparent"
                  placeholder="Message"
                ></textarea>
                <label className="absolute left-4 top-0 text-[10px] uppercase font-bold tracking-widest text-amber-500/40 transition-all -translate-y-3 bg-[#0a0a0a] px-2">
                  Project_Brief
                </label>
              </div>

              {/* Status & Loader */}
              <AnimatePresence>
                {loading && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="mb-6"
                  >
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }} 
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-amber-500 shadow-[0_0_10px_amber]"
                      />
                    </div>
                    <p className="text-[9px] mt-2 animate-pulse uppercase tracking-[0.3em]">Sending Data...</p>
                  </motion.div>
                )}

                {status === "success" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3 text-green-500"
                  >
                    <FaCheckCircle /> <span className="text-xs">Transmission Success: Message encrypted and sent.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button 
                type="submit" 
                disabled={loading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full h-16 bg-amber-500 text-black font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-white transition-all duration-300 shadow-[0_10px_30px_rgba(245,158,11,0.2)]"
              >
                {loading ? "INITIALIZING..." : "START_TRANSMISSION"}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Dynamic System Footer */}
        <footer className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-bold text-amber-500/20 tracking-[0.5em] uppercase">
          <div className="flex items-center gap-2">
            <FaSatellite className="animate-bounce" />
            <p>© 2024 Abhijit Gautam // Core System Active</p>
          </div>
          <div className="flex gap-8">
             <p>Latency: 0.002ms</p>
             <p>Protocol: HTTPS/V4</p>
             <p>Status: All Systems Go</p>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;