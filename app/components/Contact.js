"use client";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Sparkles } from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub, FaQuora } from "react-icons/fa";
import InteractiveRubiksCube from "./InteractiveRubiksCube";

export default function Contact() {
  return (
    <section 
      id="contact" 
      className="relative py-5 sm:py-6 overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: 'var(--background)' }}
    >
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-orange-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-green-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col lg:flex-row gap-8 items-center">
        
        {/* Left Side: Contact Information & Hub */}
        <motion.div 
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="flex-1 flex flex-col justify-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest border mb-2 self-start"
               style={{ borderColor: 'var(--primary-accent)', color: 'var(--primary-accent)', backgroundColor: 'rgba(255, 122, 0, 0.08)' }}>
            <Sparkles size={14} /> Global Hardware & Mentor Network
          </div>

          <h2 
            className="text-4xl lg:text-5xl font-black mb-3 tracking-tight flex items-center gap-3"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="w-8 h-1.5 rounded-full bg-gradient-to-r from-orange-500 to-green-500"></span> Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-green-500 to-cyan-500">Network</span>
          </h2>

          <p className="mb-5 text-base sm:text-lg font-light max-w-lg cursor-default leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
             Connect with our core robotics team. We are standing by to collaborate, supply high-grade robotics kits, train engineering students, and deploy intelligent IoT solutions.
          </p>

          <div className="space-y-4 mb-5">
            <div className="flex items-center gap-4 cursor-default">
               <div 
                 className="w-12 h-12 rounded-2xl border flex items-center justify-center shadow-md transition-colors"
                 style={{
                   backgroundColor: 'var(--card-bg)',
                   borderColor: 'var(--primary-accent)',
                   color: 'var(--primary-accent)'
                 }}
               >
                  <MapPin size={22} />
               </div>
               <div>
                 <h4 className="font-bold uppercase tracking-widest text-xs mb-0.5" style={{ color: 'var(--text-primary)' }}>Headquarters</h4>
                 <div className="font-light text-sm flex flex-col leading-snug" style={{ color: 'var(--text-secondary)' }}>
                   <span>SAMASTIPUR, PATSA</span>
                   <span>SAMASTIPUR-848206 - BIHAR</span>
                 </div>
               </div>
            </div>

            <div className="flex items-center gap-4 cursor-default">
               <div 
                 className="w-12 h-12 rounded-2xl border flex items-center justify-center shadow-md transition-colors"
                 style={{
                   backgroundColor: 'var(--card-bg)',
                   borderColor: 'var(--primary-accent)',
                   color: 'var(--primary-accent)'
                 }}
               >
                  <MapPin size={22} />
               </div>
               <div>
                 <h4 className="font-bold uppercase tracking-widest text-xs mb-0.5" style={{ color: 'var(--text-primary)' }}>Regional Office</h4>
                 <p className="font-light text-sm" style={{ color: 'var(--text-secondary)' }}>Uttar Dinajpur - West Bengal</p>
               </div>
            </div>

            <div className="flex items-center gap-4 cursor-default">
               <div 
                 className="w-12 h-12 rounded-2xl border flex items-center justify-center shadow-md transition-colors"
                 style={{
                   backgroundColor: 'var(--card-bg)',
                   borderColor: 'var(--secondary-accent)',
                   color: 'var(--secondary-accent)'
                 }}
               >
                  <Mail size={22} />
               </div>
               <div>
                 <h4 className="font-bold uppercase tracking-widest text-xs mb-0.5" style={{ color: 'var(--text-primary)' }}>Digital Transmission</h4>
                 <a href="mailto:contact.kiterobotics@gmail.com" className="font-light text-sm hover:underline whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
                   contact.kiterobotics@gmail.com
                 </a>
               </div>
            </div>

            <div className="flex items-center gap-4 cursor-default">
               <div 
                 className="w-12 h-12 rounded-2xl border flex items-center justify-center shadow-md transition-colors"
                 style={{
                   backgroundColor: 'var(--card-bg)',
                   borderColor: 'var(--tertiary-accent)',
                   color: 'var(--tertiary-accent)'
                 }}
               >
                  <Phone size={22} />
               </div>
               <div>
                 <h4 className="font-bold uppercase tracking-widest text-xs mb-0.5" style={{ color: 'var(--text-primary)' }}>Comms Channel</h4>
                 <div className="font-light text-sm flex flex-col" style={{ color: 'var(--text-secondary)' }}>
                   <a href="tel:+919564866985" className="hover:underline">+91 9564866985</a>
                   <a href="tel:+918101208581" className="hover:underline">+91 8101208581</a>
                 </div>
               </div>
            </div>
          </div>

          <div className="flex gap-3">
             {[
               { Icon: FaLinkedin, href: "https://www.linkedin.com/feed/update/urn:li:activity:7409878807303598080" },
               { Icon: FaFacebook, href: "https://www.facebook.com/share/14Ua5eeJSi2/" },
               { Icon: FaInstagram, href: "https://www.instagram.com/robotics_kite/" },
               { Icon: FaTwitter, href: "https://x.com/kiteroboticspvt" },
               { Icon: FaQuora, href: "https://www.quora.com/profile/Kite-Robotics-2" },
               { Icon: FaGithub, href: "https://github.com/roboticskite" }
             ].map(({ Icon, href }, idx) => (
               <a 
                 key={idx} 
                 href={href} 
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-11 h-11 rounded-xl border flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-sm cursor-pointer"
                 style={{
                   backgroundColor: 'var(--card-bg)',
                   borderColor: 'var(--card-border)',
                   color: 'var(--text-primary)'
                 }}
               >
                 <Icon size={18} />
               </a>
             ))}
          </div>
        </motion.div>

        {/* Right Side: Replaced Form with 3D Rubik's Interactive Cube */}
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="flex-1 w-full rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden border backdrop-blur-xl transition-colors flex flex-col items-center justify-center"
           style={{
             backgroundColor: 'var(--card-bg)',
             borderColor: 'var(--card-border)',
             boxShadow: 'var(--card-shadow)'
           }}
        >
          <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-br from-orange-500/15 via-emerald-500/10 to-transparent blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-gradient-to-tr from-cyan-500/15 via-purple-500/10 to-transparent blur-3xl pointer-events-none" />

          {/* Interactive Rubik's Cube component */}
          <div className="w-full relative z-10">
            <InteractiveRubiksCube />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
