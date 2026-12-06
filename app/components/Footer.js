"use client";
import { motion } from "framer-motion";
import { MessageCircle, MapPin, Phone, Mail, Bot, ArrowUp, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaQuora } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const handleOpenKmsAi = () => {
    window.dispatchEvent(new CustomEvent("open-kms-ai"));
  };

  const scrollToTop = () => {
    const container = document.getElementById("scrollable-container");
    if (container) {
      container.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      className="relative pt-10 pb-6 px-6 border-t overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--background)",
        borderColor: "var(--navbar-border)",
        color: "var(--text-secondary)",
      }}
    >
      {/* Top Neon Accent Line */}
      <div
        className="absolute top-0 inset-x-0 h-[2px] pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, #FF7A00, #22C55E, #06B6D4, transparent)",
        }}
      />

      {/* Ambient Cosmic Glows */}
      <div className="absolute -bottom-24 left-10 w-72 h-72 bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Main 12-Col Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 text-center md:text-left">
          {/* 1. Brand + Mission (4 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 flex flex-col items-center md:items-start space-y-4"
          >
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="p-[2px] rounded-2xl bg-gradient-to-r from-orange-500 via-green-500 to-cyan-500 shadow-md group-hover:scale-105 transition-transform">
                <div className="bg-white rounded-xl p-1.5 px-2.5">
                  <Image
                    src="/kite_logo.jpg"
                    alt="KITE Robotics Logo"
                    width={110}
                    height={70}
                    className="h-9 w-auto object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-lg font-black tracking-widest leading-none" style={{ color: "var(--text-primary)" }}>
                  KITE<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-green-500">ROBOTICS</span>
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest mt-1" style={{ color: "var(--text-muted)" }}>
                  Robotics • AI • IoT
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm leading-relaxed max-w-sm font-light" style={{ color: "var(--text-secondary)" }}>
              Empowering future innovators with hands-on robotics kits, IIT-mentored STEM education, and intelligent automation.
            </p>

            {/* Interactive Status & Quick Actions */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleOpenKmsAi}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border transition hover:scale-105 cursor-pointer"
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: "var(--primary-accent)",
                  color: "var(--primary-accent)",
                }}
              >
                <Sparkles size={12} /> Ask KMS-AI
              </button>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border transition hover:scale-105 cursor-pointer"
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: "var(--card-border)",
                  color: "var(--text-primary)",
                }}
              >
                <ArrowUp size={12} /> Top
              </button>
            </div>
          </motion.div>

          {/* 2. Headquarters & Regional Office (3 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3 space-y-4"
          >
            <h3 className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-primary)" }}>
              Locations
            </h3>

            <div className="space-y-3.5 text-xs sm:text-sm font-light">
              <div className="flex items-start gap-2.5 justify-center md:justify-start">
                <div
                  className="w-8 h-8 rounded-xl border flex flex-shrink-0 items-center justify-center mt-0.5"
                  style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
                >
                  <MapPin className="w-4 h-4 text-orange-500" />
                </div>
                <div className="text-left leading-snug">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-orange-400">Headquarters</span>
                  <span>SAMASTIPUR, PATSA</span>
                  <span className="block">SAMASTIPUR-848206 - BIHAR</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 justify-center md:justify-start">
                <div
                  className="w-8 h-8 rounded-xl border flex flex-shrink-0 items-center justify-center mt-0.5"
                  style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
                >
                  <MapPin className="w-4 h-4 text-green-500" />
                </div>
                <div className="text-left leading-snug">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-green-400">Regional Office</span>
                  <span>Uttar Dinajpur - West Bengal</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. Contact Stream (3 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-3 space-y-4"
          >
            <h3 className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-primary)" }}>
              Contact Stream
            </h3>

            <ul className="space-y-3 text-xs sm:text-sm font-light">
              <li className="flex items-center gap-2.5 justify-center md:justify-start">
                <div
                  className="w-8 h-8 rounded-xl border flex flex-shrink-0 items-center justify-center"
                  style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
                >
                  <Phone className="w-4 h-4 text-orange-500" />
                </div>
                <div className="flex flex-col leading-snug text-left">
                  <a href="tel:+919564866985" className="hover:text-orange-400 transition-colors">+91 9564866985</a>
                  <a href="tel:+918101208581" className="hover:text-orange-400 transition-colors">+91 8101208581</a>
                </div>
              </li>

              <li className="flex items-center gap-2.5 justify-center md:justify-start">
                <div
                  className="w-8 h-8 rounded-xl border flex flex-shrink-0 items-center justify-center"
                  style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
                >
                  <Mail className="w-4 h-4 text-cyan-500" />
                </div>
                <a
                  href="mailto:contact.kiterobotics@gmail.com"
                  className="whitespace-nowrap hover:text-cyan-400 transition-colors"
                >
                  contact.kiterobotics@gmail.com
                </a>
              </li>

              <li className="flex items-center gap-2.5 justify-center md:justify-start">
                <div
                  className="w-8 h-8 rounded-xl border flex flex-shrink-0 items-center justify-center"
                  style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
                >
                  <MessageCircle className="w-4 h-4 text-green-500" />
                </div>
                <a
                  href="https://wa.me/919564866985"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors"
                >
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </motion.div>

          {/* 4. Network & Quick Links (2 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            <h3 className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-primary)" }}>
              Network
            </h3>

            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {[
                { Icon: FaLinkedin, href: "https://www.linkedin.com/feed/update/urn:li:activity:7409878807303598080", label: "LinkedIn" },
                { Icon: FaFacebook, href: "https://www.facebook.com/share/14Ua5eeJSi2/", label: "Facebook" },
                { Icon: FaInstagram, href: "https://www.instagram.com/robotics_kite/", label: "Instagram" },
                { Icon: FaTwitter, href: "https://x.com/kiteroboticspvt", label: "X (Twitter)" },
                { Icon: FaQuora, href: "https://www.quora.com/profile/Kite-Robotics-2", label: "Quora" },
                { Icon: FaGithub, href: "https://github.com/roboticskite", label: "GitHub" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-xl border flex items-center justify-center hover:scale-110 hover:border-orange-500 transition-all"
                  style={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: "var(--card-border)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>

            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px] font-semibold uppercase tracking-wider pt-1">
              <li><a href="/#about" className="hover:text-orange-500 transition-colors">About</a></li>
              <li><a href="/#services" className="hover:text-orange-500 transition-colors">Services</a></li>
              <li><a href="/#products" className="hover:text-orange-500 transition-colors">Products</a></li>
              <li><Link href="/knowledge" className="hover:text-orange-500 transition-colors">Knowledge</Link></li>
              <li><Link href="/buy" className="hover:text-orange-500 transition-colors">Store</Link></li>
              <li><Link href="/blog" className="hover:text-orange-500 transition-colors">Blog</Link></li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Legal Bar */}
        <div
          className="text-center text-xs mt-8 border-t pt-5 flex flex-col gap-1.5"
          style={{ borderColor: "var(--navbar-border)", color: "var(--text-muted)" }}
        >
          <p className="font-semibold text-gray-400">
            PAN: AAMCK9318G &nbsp;|&nbsp; TAN: PTNK05972B &nbsp;|&nbsp; CIN: U85499BR2026PTC085389 &nbsp;|&nbsp; DPIIT : DIPP273391
          </p>
          <p>
            © {new Date().getFullYear()} KITE ROBOTICS. All rights reserved. • Powered by{" "}
            <span className="font-bold text-orange-500">KMS-AI</span> Intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
}
