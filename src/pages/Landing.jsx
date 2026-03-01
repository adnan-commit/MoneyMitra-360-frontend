import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FiArrowRight,
  FiUploadCloud,
  FiPieChart,
  FiShield,
  FiTrendingUp,
  FiActivity,
  FiFileText,
  FiCpu,
  FiMenu,
  FiX,
} from "react-icons/fi";

// --- Components ---

const Navbar = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent cursor-pointer"
          onClick={() => navigate("/")}
        >
          MoneyMitra 360
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-300">
          <a href="#features" className="hover:text-white transition">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-white transition">
            How it Works
          </a>
          <button
            onClick={() => navigate("/login")}
            className="hover:text-white transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <div
          className="md:hidden text-white text-2xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 p-6 flex flex-col gap-4 text-center"
        >
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="text-gray-300 py-2"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="text-gray-300 py-2"
          >
            How it Works
          </a>
          <button
            onClick={() => navigate("/login")}
            className="text-gray-300 py-2"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="bg-blue-600 text-white py-3 rounded-xl"
          >
            Get Started
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all group"
  >
    <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

const StepCard = ({ step, title, desc }) => (
  <div className="relative flex flex-col items-center text-center max-w-sm">
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-2xl font-bold text-white mb-6 shadow-lg shadow-blue-900/50 z-10">
      {step}
    </div>
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400">{desc}</p>
  </div>
);

// --- Main Landing Page ---

const Landing = () => {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] -z-10" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-medium">
            🚀 Turning Statements into Smart Decisions
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-gradient-to-b from-white via-white to-gray-500 bg-clip-text text-transparent">
            Master Your Money with <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              AI Intelligence
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Upload your bank statement and get an instant comprehensive
            financial health checkup. Detect fraud, predict trends, and optimize
            your budget in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/register")}
              className="px-8 py-4 bg-white text-black rounded-xl font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Analyze My Statement <FiArrowRight />
            </button>
            <button
              onClick={() => navigate("/login")}
              className="px-8 py-4 border border-white/20 bg-white/5 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              Login to Dashboard
            </button>
          </div>
        </motion.div>

        {/* Hero Dashboard Preview (Mockup) */}
        <motion.div
          style={{ y }}
          className="mt-20 w-full max-w-5xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/20"
        >
          <img
            src="/dashboard.png"
            alt="Dashboard Preview"
            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition duration-700"
          />
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Simple, Fast, Secure
            </h2>
            <p className="text-gray-400">
              Get control of your finances in 3 easy steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent z-0" />

            <StepCard
              step="1"
              title="Upload Data"
              desc="Securely upload your PDF, CSV, or text-based bank statements. We support all major Indian banks."
            />
            <StepCard
              step="2"
              title="AI Analysis"
              desc="Our engine extracts transactions, categorizes spending, and identifies hidden patterns instantly."
            />
            <StepCard
              step="3"
              title="Smart Insights"
              desc="Receive a health score, budget plan, and predictive trends to grow your wealth."
            />
          </div>
        </div>
      </section>

      {/* Features Grid (Bento Style) */}
      <section id="features" className="py-24 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-gray-400">
              A complete financial toolkit powered by advanced algorithms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={FiFileText}
              title="Smart Data Extraction"
              desc="Seamlessly parses messy bank PDFs and CSVs into structured, usable data with 99% accuracy."
              delay={0.1}
            />
            <FeatureCard
              icon={FiPieChart}
              title="Auto Categorization"
              desc="AI tags your spending automatically (Food, Travel, Bills) so you know exactly where money goes."
              delay={0.2}
            />
            <FeatureCard
              icon={FiActivity}
              title="Recurring Engine"
              desc="Detects subscriptions and recurring bills. Never miss a payment or pay for unused services again."
              delay={0.3}
            />
            <FeatureCard
              icon={FiTrendingUp}
              title="Predictive Trends"
              desc="Forecasts your future balance based on past habits. Know if you'll go broke before it happens."
              delay={0.4}
            />
            <FeatureCard
              icon={FiShield}
              title="Anomaly & Risk"
              desc="Flags unusual high-value transactions and potential risks instantly. Your financial watchdog."
              delay={0.5}
            />
            <FeatureCard
              icon={FiCpu}
              title="Financial Health Score"
              desc="A single credit-score-like metric (0-100) to gauge your overall financial wellness."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-900/20 to-purple-900/20 -z-10" />
        <div className="max-w-4xl mx-auto text-center p-12 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Master Your Finances?
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Join thousands of users making smarter decisions with MoneyMitra
            360. It's time to stop guessing and start knowing.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-600/30"
          >
            Start For Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2025 MoneyMitra 360. All rights reserved.</p>
        <p className="mt-2">Made with ❤️ for Smarter Finance.</p>
      </footer>
    </div>
  );
};

export default Landing;
