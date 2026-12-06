"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, 
  Cpu, 
  BrainCircuit, 
  Zap, 
  Sparkles, 
  Search, 
  Layers, 
  ExternalLink, 
  BookOpen, 
  Lightbulb, 
  ChevronRight, 
  Sliders, 
  Compass, 
  Eye, 
  Share2, 
  Terminal, 
  Atom, 
  Code2, 
  Flame, 
  Check, 
  ArrowUpRight,
  HelpCircle,
  Award,
  Activity,
  Rocket
} from "lucide-react";
import Footer from "../components/Footer";
import KinematicsSimulator from "./KinematicsSimulator";

// Comprehensive Robotics Knowledge Graph Data
const ROBOTICS_KNOWLEDGE = [
  {
    id: "inverse-kinematics",
    title: "Inverse Kinematics (IK) & 6-DOF Coordinate Transform",
    tagline: "How robotic arms calculate exact motor angles to touch a 3D coordinate",
    category: "Kinematics",
    difficulty: "Advanced",
    readTime: "6 min read",
    icon: "Cpu",
    gradient: "from-orange-500 via-amber-500 to-yellow-400",
    summary: "Forward kinematics determines tool position from joint angles; inverse kinematics solves the nonlinear geometric math to calculate joint angles required to reach a specific coordinate in 6-DOF workspace.",
    keyPoints: [
      "DH (Denavit-Hartenberg) parameters standardize coordinate frames per link.",
      "Analytical solutions provide instantaneous exact angles for up to 6-DOF arms.",
      "Numerical methods (Jacobian Transpose, Levenberg-Marquardt) solve redundant actuators (7+ DOF).",
      "Singularity avoidance is essential to prevent infinite joint velocity demands."
    ],
    interactiveFormula: {
      label: "Jacobian Differential Velocity Equation",
      code: "v_end_effector = J(θ) · θ̇\nθ̇ = J⁺(θ) · v_desired   (Pseudo-inverse formulation)"
    },
    facts: "KITE 6-DOF Robotic Arms compute inverse kinematic transforms at 500Hz for trajectory smoothing without jerky servo motions.",
    tags: ["Arm Manipulation", "Jacobian", "6-DOF", "DH Parameters"]
  },
  {
    id: "slam-lidar-navigation",
    title: "Simultaneous Localization and Mapping (SLAM)",
    tagline: "Empowering mobile robots to map unfamiliar terrain while knowing where they stand",
    category: "Autonomous Systems",
    difficulty: "Advanced",
    readTime: "7 min read",
    icon: "Compass",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    summary: "SLAM solves the 'chicken-and-egg' dilemma of autonomous robots: to build an accurate map, the robot must know its position; to estimate its position, it needs an accurate map.",
    keyPoints: [
      "LiDAR point clouds emit 100,000+ pulsed laser beams per second for sub-centimeter depth.",
      "Visual SLAM uses stereo cameras or monocular feature trackers (ORB-SLAM3).",
      "Extended Kalman Filters (EKF) and Graph-SLAM build pose-graph constraints.",
      "Loop closure recognition recognizes revisited landmarks and eliminates cumulative drift."
    ],
    interactiveFormula: {
      label: "Bayesian State Estimation",
      code: "P(x_t, m | z_{1:t}, u_{1:t}) = η · P(z_t | x_t, m) ∫ P(x_t | x_{t-1}, u_t) P(x_{t-1}, m | ...) dx_{t-1}"
    },
    facts: "Modern rovers on Mars navigate autonomous kilometers using visual odometry & stereo SLAM without Earth latency delays.",
    tags: ["LiDAR", "GraphSLAM", "Autonomous Navigation", "ROS2"]
  },
  {
    id: "bldc-foc-actuators",
    title: "Field Oriented Control (FOC) for BLDC Actuators",
    tagline: "The secret to quiet, buttery-smooth torque in quadruped and humanoid joints",
    category: "Hardware & Actuation",
    difficulty: "Intermediate",
    readTime: "5 min read",
    icon: "Zap",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    summary: "Traditional brushless motor commutations produce cogging and torque ripples. FOC projects 3-phase AC stator currents into a rotating 2-coordinate vector (d-q frame) to decouple magnetic flux from torque.",
    keyPoints: [
      "Clarke Transform converts 3-phase stator currents (Ia, Ib, Ic) into 2-phase stationary (Iα, Iβ).",
      "Park Transform shifts (Iα, Iβ) into rotating rotor frame (Id, Iq).",
      "Iq controls electromagnetic torque directly, while Id controls flux field.",
      "Provides peak back-drivability crucial for agile quadruped robots (like Spot or Unitree)."
    ],
    interactiveFormula: {
      label: "Electromagnetic Torque Direct Control",
      code: "τ_motor = (3/2) · (P / 2) · [ λ_f · I_q + (L_d - L_q) · I_d · I_q ]"
    },
    facts: "High-power density quasi-direct drive (QDD) actuators enable robots to jump, land smoothly, and safely absorb violent collisions.",
    tags: ["Brushless Motors", "Torque Control", "Inverters", "Quadrupeds"]
  },
  {
    id: "edge-ai-computer-vision",
    title: "Edge Computer Vision & Real-Time Object Detection",
    tagline: "Neural network inferencing at 60 FPS on low-power silicon embedded processors",
    category: "AI & Perception",
    difficulty: "Intermediate",
    readTime: "5 min read",
    icon: "Eye",
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    summary: "Robots cannot send raw camera feeds to cloud servers due to network jitter and latency. Embedded NPUs run quantized INT8 TensorRT/ONNX models directly on the robotic chassis.",
    keyPoints: [
      "YOLOv8 & RT-DETR architectures deliver single-stage anchor-free bounding boxes under 15ms.",
      "Depth-sensing RGB-D sensors project spatial coordinates (X, Y, Z) into 3D camera space.",
      "Segmentation masks (Segment Anything & FastSAM) separate graspable geometries.",
      "Edge TPU/Jetson accelerators consume under 15W while providing up to 40-100 TOPS."
    ],
    interactiveFormula: {
      label: "Pinhole Camera Intrinsics 2D-to-3D Projection",
      code: "X = (u - c_x) · Z / f_x\nY = (v - c_y) · Z / f_y"
    },
    facts: "KITE robotics vision kits use low-latency edge accelerators allowing students to build autonomous sorting arms and follow-me robots.",
    tags: ["Computer Vision", "TensorRT", "Edge AI", "Object Tracking"]
  },
  {
    id: "reinforcement-learning-sim2real",
    title: "Reinforcement Learning & Sim-to-Real Transfer",
    tagline: "Teaching robots to run, backflip, and assemble parts inside physics simulators",
    category: "AI & Perception",
    difficulty: "Advanced",
    readTime: "8 min read",
    icon: "BrainCircuit",
    gradient: "from-blue-600 via-violet-600 to-purple-500",
    summary: "Training humanoids physically causes expensive motor burnouts and mechanical breaks. In NVIDIA Isaac Sim and MuJoCo, robots simulate 10,000 years of trial-and-error in hours before downloading neural policies onto physical hardware.",
    keyPoints: [
      "Domain Randomization introduces random friction, masses, and motor latencies in simulation.",
      "PPO (Proximal Policy Optimization) balances exploitation of safe postures with exploration.",
      "Proprioceptive feedback feeds joint encoders and IMU accelerations straight to the policy.",
      "Zero-shot transfer enables walking on slippery mud, rocks, and stairs without manual tuning."
    ],
    interactiveFormula: {
      label: "Bellman Optimality Expectation",
      code: "Q*(s, a) = R(s, a) + γ · max_{a'} E [ Q*(s', a') ]"
    },
    facts: "Boston Dynamics and Figure humanoid robots train locomotion and warehouse pallet manipulation in massively parallel GPU simulators.",
    tags: ["Sim2Real", "Isaac Sim", "PPO", "Humanoids"]
  },
  {
    id: "ros2-dds-architecture",
    title: "ROS 2 & DDS Distributed Micro-Service Architecture",
    tagline: "The industry standard nervous system connecting sensors, planners, and actuators",
    category: "Software & Protocols",
    difficulty: "Beginner",
    readTime: "4 min read",
    icon: "Terminal",
    gradient: "from-orange-600 via-rose-600 to-red-500",
    summary: "Robot Operating System (ROS 2) is not an OS, but a modular middleware ecosystem using Data Distribution Service (DDS) for zero-copy inter-process communication.",
    keyPoints: [
      "Publish/Subscribe nodes decouple camera publishers from path planning nodes.",
      "QoS (Quality of Service) configurations specify best-effort vs reliable message deliveries.",
      "Real-time micro-ROS connects small STM32 or ESP32 microcontrollers to main SBC controllers.",
      "URDF (Unified Robot Description Format) visualizes kinematic tree links and collisions."
    ],
    interactiveFormula: {
      label: "Pub-Sub Latency Guarantees",
      code: "Topics (Streaming Sensor Data) | Services (Request-Response) | Actions (Long-running Goals)"
    },
    facts: "NASA's VIPER moon rover and thousands of commercial warehouse AMRs run on ROS 2 middleware.",
    tags: ["ROS2", "DDS", "Micro-ROS", "URDF"]
  },
  {
    id: "soft-robotics-bionics",
    title: "Soft Robotics & Bio-Inspired Grippers",
    tagline: "Compliant silicone, pneumatic muscles, and tentacles solving fragile handling",
    category: "Hardware & Actuation",
    difficulty: "Intermediate",
    readTime: "5 min read",
    icon: "Atom",
    gradient: "from-teal-400 via-emerald-500 to-green-600",
    summary: "Rigid metal grippers frequently crush organic objects like eggs, fruits, or marine life. Soft robotics utilizes elastomers, dielectric polymers, and fluidic elastomer actuators (PneuNets) for natural passive compliance.",
    keyPoints: [
      "Underactuated mechanics adapt morphologically without needing per-joint torque sensors.",
      "Granular jamming grippers transition from pliable to rock-solid with slight vacuum pressure.",
      "Shape Memory Alloys (SMA) contract like animal muscles when current induces heating.",
      "Revolutionizing minimally invasive medical surgical tools and agricultural harvesting."
    ],
    interactiveFormula: {
      label: "Hyperelastic Mooney-Rivlin Strain Energy Density",
      code: "W = C₁₀(I₁ - 3) + C₀₁(I₂ - 3) + (1/D₁) · (J_el - 1)²"
    },
    facts: "Chameleon-tongue inspired suction grippers can accelerate from 0 to 100 km/h in milliseconds to catch items without damage.",
    tags: ["Soft Grippers", "Bio-Robotics", "Pneumatics", "Medical Bots"]
  },
  {
    id: "swarm-robotics-coordination",
    title: "Swarm Robotics & Decentralized Flocking",
    tagline: "How thousands of tiny robots self-organize without any centralized commander",
    category: "Autonomous Systems",
    difficulty: "Intermediate",
    readTime: "6 min read",
    icon: "Sparkles",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    summary: "Inspired by ant colonies, bird flocking, and bee swarms, swarm robotics relies on local sensing and neighbor-to-neighbor communication to achieve macroscopic collective intelligence.",
    keyPoints: [
      "Craig Reynolds' Boids Rules: Separation (avoid collision), Alignment (match heading), Cohesion (stay together).",
      "Decentralized fault-tolerance: if 20% of the robots fail, the swarm completes the objective seamlessly.",
      "Stigmergy enables robots to communicate indirectly through environmental modifications.",
      "Applied in disaster zone search-and-rescue, environmental drone mapping, and cosmic construction."
    ],
    interactiveFormula: {
      label: "Flocking Vector Summation",
      code: "v_steering = w₁·v_separation + w₂·v_alignment + w₃·v_cohesion + w₄·v_target"
    },
    facts: "Harvard's Kilobot project demonstrated 1,024 independent robots coordinating into shapes like wrenches and starfish.",
    tags: ["Swarm Intelligence", "Flocking", "Decentralized", "Drone Lightshows"]
  }
];

// Interactive Quiz Questions
const QUIZ_QUESTIONS = [
  {
    question: "Which algorithm is used in SLAM to identify if a robot has returned to a previously mapped location?",
    options: ["Loop Closure Detection", "Gradient Descent", "Dead Reckoning", "Dijkstra Routing"],
    correct: 0,
    explanation: "Loop Closure recognition compares sensor features to identify previously visited landmarks, eliminating cumulative drift error."
  },
  {
    question: "What transformation converts 3-phase AC stator currents (Ia, Ib, Ic) into a stationary 2-phase frame (Iα, Iβ)?",
    options: ["Fast Fourier Transform", "Clarke Transform", "Park Transform", "Laplace Transform"],
    correct: 1,
    explanation: "The Clarke Transform projects 3-phase currents onto a 2-phase stationary orthogonal coordinate system."
  },
  {
    question: "In autonomous navigation, what does the 'E' in EKF SLAM stand for?",
    options: ["Electromagnetic", "Extended", "Embedded", "Exponential"],
    correct: 1,
    explanation: "EKF stands for Extended Kalman Filter, which linearizes non-linear robotic motion and sensor models."
  }
];

const CATEGORIES = ["All", "Kinematics", "Autonomous Systems", "Hardware & Actuation", "AI & Perception", "Software & Protocols"];

export default function KnowledgePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState(ROBOTICS_KNOWLEDGE[0]);
  const [copiedId, setCopiedId] = useState(null);

  // Quiz state
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Filtered Articles
  const filteredArticles = useMemo(() => {
    return ROBOTICS_KNOWLEDGE.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyFormula = (code, id) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleQuizSelect = (optIndex) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIndex);
    if (optIndex === QUIZ_QUESTIONS[currentQuizIndex].correct) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    if (currentQuizIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizSubmitted(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizSubmitted(false);
  };

  return (
    <div 
      className="min-h-screen py-10 px-4 sm:px-6 lg:px-12 transition-colors duration-300"
      style={{ backgroundColor: 'var(--background)', color: 'var(--text-primary)' }}
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Navigation Breadcrumbs / Quick Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6" style={{ borderColor: 'var(--card-border)' }}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <Link 
              href="/" 
              className="px-3 py-1.5 rounded-lg border hover:opacity-80 transition"
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', color: 'var(--text-secondary)' }}
            >
              Home
            </Link>
            <ChevronRight size={14} className="opacity-40" />
            <Link 
              href="/buy" 
              className="px-3 py-1.5 rounded-lg border hover:opacity-80 transition"
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)', color: 'var(--text-secondary)' }}
            >
              Hardware Store
            </Link>
            <ChevronRight size={14} className="opacity-40" />
            <span className="text-orange-500 font-extrabold">Robotics Knowledge Codex</span>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="https://kms-ai-live.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border shadow-md transition hover:scale-105"
              style={{ borderColor: 'var(--primary-accent)', backgroundColor: 'var(--card-bg)', color: 'var(--primary-accent)' }}
            >
              <Sparkles size={14} /> Ask KMS-AI Bot
            </a>
          </div>
        </div>

        {/* Hero Banner Header */}
        <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12 border shadow-2xl backdrop-blur-xl"
             style={{ 
               backgroundColor: 'var(--card-bg)', 
               borderColor: 'var(--card-border)' 
             }}>
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-gradient-to-br from-orange-500/20 via-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest border"
                 style={{ borderColor: 'var(--primary-accent)', color: 'var(--primary-accent)', backgroundColor: 'rgba(255, 122, 0, 0.08)' }}>
              <BrainCircuit size={16} /> Interactive Robotics Academy & Simulator
            </div>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Master Modern <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-emerald-400 to-cyan-400">
                Robotics Engineering
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed font-light" style={{ color: 'var(--text-secondary)' }}>
              Explore real-time interactive kinematic arm simulation, mathematical equations, 
              sensor fusion algorithms, and test your engineering knowledge with live quizzes.
            </p>

            {/* Quick Stats Bar */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t" style={{ borderColor: 'var(--card-border)' }}>
              <div>
                <div className="text-2xl font-black text-orange-400">8+</div>
                <div className="text-xs uppercase font-medium" style={{ color: 'var(--text-secondary)' }}>Core Domains</div>
              </div>
              <div>
                <div className="text-2xl font-black text-emerald-400">Live Canvas</div>
                <div className="text-xs uppercase font-medium" style={{ color: 'var(--text-secondary)' }}>3-DOF Simulator</div>
              </div>
              <div>
                <div className="text-2xl font-black text-cyan-400">Interactive</div>
                <div className="text-xs uppercase font-medium" style={{ color: 'var(--text-secondary)' }}>Knowledge Check</div>
              </div>
              <div>
                <div className="text-2xl font-black text-purple-400">Open Access</div>
                <div className="text-xs uppercase font-medium" style={{ color: 'var(--text-secondary)' }}>IIT Mentored Codex</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── EXCITING INTERACTIVE FEATURE 1: LIVE 3-DOF KINEMATICS SIMULATOR ── */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Activity size={20} className="text-orange-400" />
            <h3 className="text-xl font-black" style={{ color: "var(--text-primary)" }}>
              Live Forward Kinematics Virtual Simulator
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-light max-w-2xl" style={{ color: "var(--text-secondary)" }}>
            Adjust the robotic arm joint sliders below or click <strong>Auto-Trace Trajectory</strong> to visualize trigonometric link kinematics, coordinate end-effector angles, and planar reach limits in real-time.
          </p>
          <KinematicsSimulator />
        </section>

        {/* Search & Category Filter Controls */}
        <div className="space-y-5 pt-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" size={18} />
              <input
                type="text"
                placeholder="Search topics (e.g., Inverse Kinematics, SLAM, FOC, ROS 2, Vision)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border text-sm focus:outline-none transition-all shadow-inner"
                style={{ 
                  backgroundColor: 'var(--card-bg)', 
                  borderColor: 'var(--input-border)',
                  color: 'var(--text-primary)'
                }}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold opacity-60 hover:opacity-100"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 border cursor-pointer ${
                    isSelected 
                      ? "shadow-lg scale-105" 
                      : "hover:opacity-80"
                  }`}
                  style={{
                    backgroundColor: isSelected ? 'var(--primary-accent)' : 'var(--card-bg)',
                    borderColor: isSelected ? 'var(--primary-accent)' : 'var(--card-border)',
                    color: isSelected ? '#FFFFFF' : 'var(--text-secondary)'
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Master Detail Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Topics Sidebar List (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                Knowledge Articles ({filteredArticles.length})
              </span>
              <span className="text-xs font-mono text-orange-400">Click to inspect</span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="p-8 text-center rounded-2xl border" style={{ borderColor: 'var(--card-border)', backgroundColor: 'var(--card-bg)' }}>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No topics found matching &quot;{searchQuery}&quot;</p>
              </div>
            ) : (
              filteredArticles.map((article) => {
                const isSelected = activeArticle.id === article.id;
                return (
                  <motion.div
                    key={article.id}
                    onClick={() => setActiveArticle(article)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                      isSelected ? "ring-2 ring-orange-500 shadow-xl" : "hover:border-orange-500/50"
                    }`}
                    style={{
                      backgroundColor: isSelected ? 'rgba(255, 122, 0, 0.06)' : 'var(--card-bg)',
                      borderColor: isSelected ? 'var(--primary-accent)' : 'var(--card-border)',
                    }}
                  >
                    {isSelected && (
                      <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-emerald-500" />
                    )}

                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md border tracking-wider"
                            style={{ borderColor: 'var(--card-border)', backgroundColor: 'rgba(255, 255, 255, 0.05)', color: 'var(--primary-accent)' }}>
                        {article.category}
                      </span>
                      <span className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-base font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                      {article.title}
                    </h3>
                    
                    <p className="text-xs line-clamp-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {article.tagline}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {article.tags.map((tag) => (
                        <span key={tag} className="text-[9px] px-2 py-0.5 rounded font-mono border"
                              style={{ borderColor: 'var(--card-border)', color: 'var(--text-secondary)' }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Right Column: Deep-Dive Interactive Article View (7 Cols) */}
          <div className="lg:col-span-7 sticky top-28 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArticle.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border p-6 sm:p-9 shadow-2xl backdrop-blur-xl relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--card-border)'
                }}
              >
                {/* Decorative header ribbon */}
                <div className={`h-2.5 w-full -mx-9 -mt-9 mb-8 bg-gradient-to-r ${activeArticle.gradient}`} />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border"
                          style={{ borderColor: 'var(--primary-accent)', color: 'var(--primary-accent)', backgroundColor: 'rgba(255, 122, 0, 0.08)' }}>
                      {activeArticle.category}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Difficulty: {activeArticle.difficulty}
                    </span>
                  </div>
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    {activeArticle.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black mb-3 leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {activeArticle.title}
                </h2>

                <p className="text-sm sm:text-base font-medium mb-6 italic" style={{ color: 'var(--primary-accent)' }}>
                  &ldquo;{activeArticle.tagline}&rdquo;
                </p>

                {/* Main Explanation */}
                <div className="space-y-4 text-sm sm:text-base leading-relaxed border-t pt-5" style={{ borderColor: 'var(--card-border)', color: 'var(--text-secondary)' }}>
                  <p>{activeArticle.summary}</p>
                </div>

                {/* Key Technical Tenets */}
                <div className="mt-6 space-y-3">
                  <h4 className="text-xs uppercase font-extrabold tracking-wider" style={{ color: 'var(--text-primary)' }}>
                    Key Architectural Fundamentals:
                  </h4>
                  <ul className="space-y-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {activeArticle.keyPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center bg-orange-500/10 text-orange-400 text-xs font-black shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mathematical or Code Formulation Card */}
                {activeArticle.interactiveFormula && (
                  <div className="mt-7 rounded-2xl border p-4 sm:p-5 relative group"
                       style={{ 
                         backgroundColor: 'rgba(0, 0, 0, 0.25)', 
                         borderColor: 'var(--card-border)' 
                       }}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Code2 size={16} className="text-cyan-400" />
                        <span className="text-xs font-mono font-bold text-cyan-400">
                          {activeArticle.interactiveFormula.label}
                        </span>
                      </div>
                      <button
                        onClick={() => handleCopyFormula(activeArticle.interactiveFormula.code, activeArticle.id)}
                        className="text-[11px] font-mono px-2.5 py-1 rounded border flex items-center gap-1 hover:border-cyan-400 transition cursor-pointer"
                        style={{ borderColor: 'var(--card-border)', color: 'var(--text-secondary)' }}
                      >
                        {copiedId === activeArticle.id ? (
                          <>
                            <Check size={12} className="text-green-400" /> Copied
                          </>
                        ) : (
                          <>Copy Equation</>
                        )}
                      </button>
                    </div>
                    <pre className="font-mono text-xs sm:text-sm p-3 rounded-lg overflow-x-auto text-amber-300 bg-black/40 border border-white/5">
                      {activeArticle.interactiveFormula.code}
                    </pre>
                  </div>
                )}

                {/* KITE Insight / Hardware note */}
                <div className="mt-6 p-4 rounded-2xl border flex items-start gap-3.5 bg-gradient-to-r from-orange-500/10 via-transparent to-transparent"
                     style={{ borderColor: 'rgba(255, 122, 0, 0.25)' }}>
                  <Lightbulb size={20} className="text-orange-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <strong className="text-orange-400 font-bold block mb-1">KITE Robotics Laboratory Note:</strong>
                    {activeArticle.facts}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-4" style={{ borderColor: 'var(--card-border)' }}>
                  <Link
                    href="/buy"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:opacity-90 transition"
                    style={{ background: 'linear-gradient(135deg, #FF7A00 0%, #22C55E 100%)' }}
                  >
                    Build This With KITE Kits <ArrowUpRight size={14} />
                  </Link>
                  <a
                    href="https://kms-ai-live.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono hover:underline"
                    style={{ color: 'var(--primary-accent)' }}
                  >
                    Ask KMS-AI deep questions about this topic →
                  </a>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* ── EXCITING INTERACTIVE FEATURE 2: ROBOTICS QUIZ & SKILL CHALLENGE ── */}
        <div className="rounded-3xl border p-8 sm:p-12 relative overflow-hidden backdrop-blur-xl shadow-2xl"
             style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--card-border)" }}>
              <div className="flex items-center gap-2">
                <Award size={20} className="text-yellow-400" />
                <h3 className="text-lg font-black uppercase tracking-wider" style={{ color: "var(--text-primary)" }}>
                  Interactive Robotics Engineering Quiz
                </h3>
              </div>
              <span className="text-xs font-mono text-cyan-400 font-bold">
                {!quizSubmitted ? `Question ${currentQuizIndex + 1} of ${QUIZ_QUESTIONS.length}` : "Completed"}
              </span>
            </div>

            {!quizSubmitted ? (
              <div className="space-y-5">
                <p className="text-base sm:text-lg font-bold leading-snug" style={{ color: "var(--text-primary)" }}>
                  {QUIZ_QUESTIONS[currentQuizIndex].question}
                </p>

                <div className="space-y-3">
                  {QUIZ_QUESTIONS[currentQuizIndex].options.map((opt, oIdx) => {
                    const isSelected = selectedOption === oIdx;
                    const isCorrect = oIdx === QUIZ_QUESTIONS[currentQuizIndex].correct;
                    let btnStyle = {
                      backgroundColor: "rgba(255, 255, 255, 0.03)",
                      borderColor: "var(--card-border)",
                      color: "var(--text-primary)",
                    };

                    if (selectedOption !== null) {
                      if (isCorrect) {
                        btnStyle = {
                          backgroundColor: "rgba(34, 197, 94, 0.2)",
                          borderColor: "#22C55E",
                          color: "#22C55E",
                        };
                      } else if (isSelected) {
                        btnStyle = {
                          backgroundColor: "rgba(239, 68, 68, 0.2)",
                          borderColor: "#EF4444",
                          color: "#EF4444",
                        };
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleQuizSelect(oIdx)}
                        className="w-full text-left p-4 rounded-2xl border text-sm font-medium transition flex items-center justify-between cursor-pointer hover:border-orange-500/50"
                        style={btnStyle}
                      >
                        <span>{opt}</span>
                        {selectedOption !== null && isCorrect && <Check size={16} className="text-green-500" />}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl border text-xs font-mono space-y-3 bg-black/30 border-white/10"
                  >
                    <p style={{ color: "var(--text-secondary)" }}>
                      💡 <strong>Explanation:</strong> {QUIZ_QUESTIONS[currentQuizIndex].explanation}
                    </p>
                    <button
                      onClick={handleNextQuiz}
                      className="px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white shadow-md cursor-pointer hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #FF7A00 0%, #22C55E 100%)" }}
                    >
                      {currentQuizIndex < QUIZ_QUESTIONS.length - 1 ? "Next Question →" : "See Final Score"}
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-gradient-to-tr from-yellow-400 to-orange-500 text-black font-black text-2xl shadow-xl">
                  {quizScore}/{QUIZ_QUESTIONS.length}
                </div>
                <h4 className="text-2xl font-black" style={{ color: "var(--text-primary)" }}>
                  {quizScore === QUIZ_QUESTIONS.length ? "Robotics Mastermind! 🏆" : "Great Effort, Engineer! ⚡"}
                </h4>
                <p className="text-sm font-light max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
                  You scored {quizScore} out of {QUIZ_QUESTIONS.length}. Ready to test your physical skills building real robotics hardware?
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={handleResetQuiz}
                    className="px-5 py-2.5 rounded-full border text-xs font-bold uppercase tracking-wider transition hover:opacity-80 cursor-pointer"
                    style={{ borderColor: "var(--card-border)", color: "var(--text-primary)" }}
                  >
                    Retake Quiz
                  </button>
                  <Link
                    href="/buy"
                    className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-md hover:scale-105 transition"
                    style={{ background: "linear-gradient(135deg, #FF7A00 0%, #22C55E 100%)" }}
                  >
                    Get Robotics Kits
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Community & Interactive Question Banner */}
        <div 
          className="rounded-3xl border p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl"
          style={{
            backgroundColor: 'var(--card-bg)',
            borderColor: 'var(--card-border)'
          }}
        >
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-gradient-to-tr from-orange-500 to-green-500 text-white shadow-lg">
              <Bot size={24} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
              Have a Specific Robotics or AI Question?
            </h3>
            <p className="text-sm sm:text-base font-light" style={{ color: 'var(--text-secondary)' }}>
              Ask questions directly to our fine-tuned <strong>KMS-AI Assistant</strong>, or use our interactive chatbot located on the bottom right corner of this screen.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <a
                href="https://kms-ai-live.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:scale-105 transition"
                style={{ background: 'linear-gradient(135deg, #FF7A00 0%, #22C55E 100%)' }}
              >
                Launch KMS-AI Studio
              </a>
              <Link
                href="/buy"
                className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider border hover:opacity-80 transition"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--card-border)', color: 'var(--text-primary)' }}
              >
                Explore Robotics Hardware
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}
