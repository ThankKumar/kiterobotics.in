"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, Sparkles, Cpu, Globe2, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import CountryComparisonDashboard from "./CountryComparisonDashboard";

// 1. General KITE FAQ Data
const generalFaqData = [
  {
    question: "What is Kite Robotics?",
    answer: "Kite Robotics is a technology-driven organization providing robotics, AI, IoT, and coding education with hands-on learning, mentorship, and high-quality hardware kits.",
    tag: "About"
  },
  {
    question: "Who can join Kite Robotics programs?",
    answer: "School students, college students, beginners, educators, and makers can join our foundational and advanced tracks.",
    tag: "Admissions"
  },
  {
    question: "Do you provide hands-on practical training?",
    answer: "Yes, all our programs focus on real-time projects, hardware handling, testing sensors, and practical problem-solving.",
    tag: "Training"
  },
  {
    question: "What courses does Kite Robotics offer?",
    answer: "We offer Robotics, Arduino, AI & Machine Learning, IoT, Python, Embedded Systems, and STEM-based innovation courses.",
    tag: "Curriculum"
  },
  {
    question: "Do you provide kits and tools for learning?",
    answer: "Yes, comprehensive robotics kits, microcontrollers, sensors, and tools are provided during training sessions and available for purchase.",
    tag: "Hardware"
  },
  {
    question: "Are your programs suitable for beginners?",
    answer: "Absolutely. Our courses start from basics with visual guidance and step-by-step assembly before moving to advanced concepts.",
    tag: "Beginners"
  },
  {
    question: "Do you provide certificates after completion?",
    answer: "Yes, participants receive verified industry-recognized certificates after successful course or workshop completion.",
    tag: "Certification"
  },
  {
    question: "Do you conduct workshops and school programs?",
    answer: "Yes, we conduct hands-on workshops, bootcamps, teacher training, and Atal Tinkering Lab (ATL) school setup programs.",
    tag: "Outreach"
  },
  {
    question: "Is online and offline training available?",
    answer: "Yes, Kite Robotics provides both interactive online live sessions and offline classroom/lab training across various centers.",
    tag: "Formats"
  },
  {
    question: "What makes Kite Robotics different?",
    answer: "We focus on practical learning, mentorship by IIT talent, industry-relevant curriculum, affordable robotics kits, and KMS-AI support.",
    tag: "Vision"
  },
];

// 2. Core Robotics Concepts & Engineering Database
const roboticsConceptsData = [
  {
    question: "What is Inverse Kinematics (IK) & 6-DOF Robotic Manipulation?",
    answer: "Inverse Kinematics calculates the precise joint angles required for a robot's end-effector (gripper or tool) to reach a designated 3D coordinate (X, Y, Z, Roll, Pitch, Yaw). Analytical equations solve fixed 6-DOF joints instantaneously, while Jacobian matrices compute real-time velocities to prevent singularity lockups.",
    tag: "Kinematics",
    highlight: "Essential for 6-DOF robotic arms & pick-and-place precision"
  },
  {
    question: "How does LiDAR SLAM (Simultaneous Localization & Mapping) work?",
    answer: "SLAM enables mobile autonomous robots to navigate unknown environments without GPS. The robot fires pulsed lasers (LiDAR point clouds) 100,000+ times per second to gauge surrounding obstacles while simultaneously using Graph-SLAM or Extended Kalman Filters (EKF) with loop-closure detection to calculate its own exact pose without drift.",
    tag: "Autonomous Nav",
    highlight: "Powers autonomous warehouse AGVs and Mars exploration rovers"
  },
  {
    question: "What is Field Oriented Control (FOC) in BLDC Actuators?",
    answer: "FOC (Vector Control) decouples magnetic field generation from mechanical torque in brushless DC motors using Clarke and Park mathematical transformations. This delivers whisper-quiet rotation, exceptional torque density, and back-drivable compliance essential for quadrupeds and agile humanoid joints.",
    tag: "Hardware & Motors",
    highlight: "Enables backflipping quadrupeds & smooth humanoid actuation"
  },
  {
    question: "How do Edge AI & Computer Vision run on embedded robots?",
    answer: "Robots cannot rely on slow cloud connections for obstacle avoidance. Instead, quantized deep neural networks (YOLOv8, RT-DETR, FastSAM) run locally on low-power NPUs (like NVIDIA Jetson or Raspberry Pi AI) at 60+ FPS, converting 2D pixel bounding boxes into real-world 3D depth grasping coordinates.",
    tag: "Perception & AI",
    highlight: "Real-time edge inference with under 15ms obstacle latency"
  },
  {
    question: "What is Sim-to-Real Reinforcement Learning in Isaac Sim & MuJoCo?",
    answer: "Rather than risking costly mechanical motor damage in physical labs, humanoid robots train locomotion and dexterity inside massively parallel GPU physics simulators for 10,000+ virtual years. Using Proximal Policy Optimization (PPO) and Domain Randomization, neural policies transfer flawlessly to physical robots.",
    tag: "Machine Learning",
    highlight: "How modern humanoid robots learn balance and parkour"
  },
  {
    question: "What is ROS 2 (Robot Operating System) and why is DDS critical?",
    answer: "ROS 2 is an open-source middleware architecture connecting a robot's sensors, perception nodes, and motor controllers. It relies on the DDS (Data Distribution Service) standard for zero-copy, fault-tolerant publish/subscribe messaging with deterministic Real-Time Quality of Service (QoS) guarantees.",
    tag: "Software & ROS 2",
    highlight: "NASA VIPER lunar rover and global industrial robotics standard"
  },
  {
    question: "How do Bio-Inspired Soft Robotics and Granular Jamming grippers work?",
    answer: "Unlike rigid metal claws that can crush delicate fruits, eggs, or organs, soft robots use silicone elastomers, pneumatic air muscles (PneuNets), and granular jamming (which turns loose beads rock-solid under vacuum pressure) to passively conform around objects of any irregular geometry.",
    tag: "Bio-Robotics",
    highlight: "Revolutionizing surgical bots and fragile agricultural harvesting"
  },
  {
    question: "What is Swarm Robotics and Decentralized Emergent Intelligence?",
    answer: "Swarm robotics coordinates hundreds or thousands of simple robots using local sensing rules without any central server or single point of failure (Craig Reynolds' Flocking: Separation, Alignment, Cohesion). If 30% of the swarm gets destroyed, the remaining agents complete the mission seamlessly.",
    tag: "Swarm AI",
    highlight: "Inspired by ant colonies; used in search & rescue and drone swarms"
  }
];

export default function Faq() {
  const [activeTab, setActiveTab] = useState("dashboard"); // "dashboard" | "concepts" | "general"
  const [openIndex, setOpenIndex] = useState(0);

  const currentDataset = activeTab === "concepts" ? roboticsConceptsData : generalFaqData;

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const midIndex = Math.ceil(currentDataset.length / 2);
  const firstColumn = currentDataset.slice(0, midIndex);
  const secondColumn = currentDataset.slice(midIndex);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <div 
      id="faq" 
      className="py-5 sm:py-6 relative overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: 'var(--background)',
        color: 'var(--text-secondary)'
      }}
    >
      {/* Background ambient cosmic glow */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-orange-500/10 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/5 blur-[160px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        
        {/* Header Section */}
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-2 text-xs font-bold uppercase tracking-wider shadow-sm" 
               style={{ borderColor: 'var(--primary-accent)', backgroundColor: 'var(--card-bg)', color: 'var(--primary-accent)' }}>
            <Sparkles size={14} /> Comprehensive Knowledge Vault
          </div>
          
          <h2 
            className="text-4xl md:text-5xl font-black mb-2 tracking-tight flex justify-center items-center gap-3 flex-wrap"
            style={{ color: 'var(--text-primary)' }}
          >
             Knowledge <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-green-500 to-cyan-500">Database</span>
          </h2>

          <p className="max-w-2xl mx-auto text-sm sm:text-base leading-relaxed font-light" style={{ color: 'var(--text-secondary)' }}>
            Explore global robotics STEM benchmarks, fundamental engineering concepts, and KITE Robotics programs.
          </p>

          {/* Interactive Category Switcher Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-3 mt-4">
            {/* 1. Global Comparison Dashboard Tab */}
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
                activeTab === "dashboard"
                  ? "shadow-lg scale-105"
                  : "hover:opacity-80"
              }`}
              style={{
                backgroundColor: activeTab === "dashboard" ? 'var(--primary-cyan)' : 'var(--card-bg)',
                borderColor: activeTab === "dashboard" ? 'var(--primary-cyan)' : 'var(--card-border)',
                color: activeTab === "dashboard" ? '#FFFFFF' : 'var(--text-secondary)',
                boxShadow: activeTab === "dashboard" ? '0 4px 20px rgba(6, 182, 212, 0.35)' : 'none'
              }}
            >
              <Globe2 size={14} /> Global STEM Dashboard
            </button>

            {/* 2. Robotics Concepts Tab */}
            <button
              onClick={() => { setActiveTab("concepts"); setOpenIndex(0); }}
              className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
                activeTab === "concepts"
                  ? "shadow-lg scale-105"
                  : "hover:opacity-80"
              }`}
              style={{
                backgroundColor: activeTab === "concepts" ? 'var(--primary-accent)' : 'var(--card-bg)',
                borderColor: activeTab === "concepts" ? 'var(--primary-accent)' : 'var(--card-border)',
                color: activeTab === "concepts" ? '#FFFFFF' : 'var(--text-secondary)',
                boxShadow: activeTab === "concepts" ? '0 4px 20px rgba(255, 122, 0, 0.3)' : 'none'
              }}
            >
              <Cpu size={14} /> Robotics Concepts ({roboticsConceptsData.length})
            </button>

            {/* 3. Programs & FAQ Tab */}
            <button
              onClick={() => { setActiveTab("general"); setOpenIndex(0); }}
              className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
                activeTab === "general"
                  ? "shadow-lg scale-105"
                  : "hover:opacity-80"
              }`}
              style={{
                backgroundColor: activeTab === "general" ? 'var(--secondary-accent)' : 'var(--card-bg)',
                borderColor: activeTab === "general" ? 'var(--secondary-accent)' : 'var(--card-border)',
                color: activeTab === "general" ? '#FFFFFF' : 'var(--text-secondary)',
                boxShadow: activeTab === "general" ? '0 4px 20px rgba(34, 197, 94, 0.3)' : 'none'
              }}
            >
              <HelpCircle size={14} /> Programs & FAQ ({generalFaqData.length})
            </button>
          </div>
        </motion.div>

        {/* Tab 1: Country Comparison Dashboard */}
        {activeTab === "dashboard" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <CountryComparisonDashboard />
          </motion.div>
        )}

        {/* Tab 2 & 3: Accordion Grid (Robotics Concepts & Programs FAQ) */}
        {activeTab !== "dashboard" && (
          <motion.div 
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-4"
          >
            {[firstColumn, secondColumn].map((column, colIndex) => (
              <div key={colIndex} className="space-y-4">
                {column.map((item, index) => {
                  const realIndex = colIndex === 0 ? index : index + midIndex;
                  const isOpen = openIndex === realIndex;

                  return (
                    <motion.div
                      variants={itemVariants}
                      key={realIndex}
                      className="cursor-pointer border rounded-2xl transition-all duration-300 overflow-hidden backdrop-blur-md"
                      style={{
                        backgroundColor: 'var(--card-bg)',
                        borderColor: isOpen ? 'var(--primary-accent)' : 'var(--card-border)',
                        boxShadow: isOpen ? '0 10px 30px rgba(255, 122, 0, 0.18)' : 'var(--card-shadow)'
                      }}
                      onClick={() => toggleFaq(realIndex)}
                    >
                      <div className="flex justify-between items-center p-5 md:p-6 gap-4">
                        <div className="space-y-1.5 flex-1 pr-2">
                          {item.tag && (
                            <span 
                              className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border inline-block"
                              style={{ 
                                borderColor: 'var(--card-border)', 
                                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                color: isOpen ? 'var(--primary-accent)' : 'var(--text-muted)' 
                              }}
                            >
                              {item.tag}
                            </span>
                          )}
                          <h4 
                            className="font-bold text-sm md:text-base tracking-wide transition-colors leading-snug"
                            style={{ color: isOpen ? 'var(--primary-accent)' : 'var(--text-primary)' }}
                          >
                            {item.question}
                          </h4>
                        </div>

                        <motion.div 
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          className="min-w-8 min-h-8 w-8 h-8 flex items-center justify-center rounded-full border transition-colors flex-shrink-0"
                          style={{
                            backgroundColor: isOpen ? 'var(--primary-accent)' : 'rgba(255, 255, 255, 0.04)',
                            borderColor: isOpen ? 'var(--primary-accent)' : 'var(--card-border)',
                            color: isOpen ? '#FFFFFF' : 'var(--text-secondary)'
                          }}
                        >
                          <ChevronDown size={16} />
                        </motion.div>
                      </div>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                          >
                            <div 
                              className="px-5 md:px-6 pb-6 text-sm font-normal leading-relaxed border-t pt-4 space-y-3"
                              style={{ 
                                color: 'var(--text-secondary)',
                                borderColor: 'var(--card-border)'
                              }}
                            >
                              <p>{item.answer}</p>
                              
                              {item.highlight && (
                                <div className="flex items-center gap-2 p-2.5 rounded-xl border text-xs font-mono"
                                     style={{ borderColor: 'rgba(6, 182, 212, 0.3)', backgroundColor: 'rgba(6, 182, 212, 0.06)', color: 'var(--primary-cyan)' }}>
                                  <Sparkles size={14} className="shrink-0" />
                                  <span>{item.highlight}</span>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        )}

        {/* Link to Full Research Codex page */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4 p-4 rounded-3xl border backdrop-blur-md"
               style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}>
            <span className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Looking for deeper mathematical formulations, equations & ROS 2 architecture?
            </span>
            <Link
              href="/knowledge"
              className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-md hover:scale-105 transition flex items-center gap-1.5"
              style={{ background: 'linear-gradient(135deg, #FF7A00 0%, #22C55E 100%)' }}
            >
              Explore Full Codex & Formulas <ArrowUpRight size={14} />
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
