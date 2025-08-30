import React from "react";
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  Users,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import Footer from "./Footer";
import TypewriterEffect from "./TypewriterEffect";
import CyberShield from "./CyberShield";  

const Home = ({ onStartClick }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-indigo-50 relative overflow-hidden">
      {/* Floating Background Elements */}
      {/* Animated Background Blobs */}
      <motion.div
        initial={{ x: -100, y: -50, opacity: 0.3 }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -40, 20, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full blur-3xl"
      />

      <motion.div
        initial={{ x: 100, y: 50, opacity: 0.3 }}
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 30, -50, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl"
      />

      {/* Hero Section */}
      <section className="pt-28 pb-36 px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-12"
          >
            <div className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 rounded-full text-sm font-semibold mb-6 shadow-sm">
              <Shield className="h-4 w-4 mr-2" />
              Trusted Fact-Checking Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-gray-900 via-blue-700 to-indigo-600 bg-clip-text text-transparent leading-tight drop-shadow-sm">
              Verify Truth,
              <br />
              Fight Misinformation
            </h1>

            {/* ✅ Typewriter Effect Added Here */}
            <TypewriterEffect
              messages={[
                "Fake News Detected...",
                "Scanning Headlines...",
                "Verified Truth",
              ]}
              className="justify-center text-xl md:text-2xl mb-8"
            />

            {/* ✅ CyberShield Component */}
            <div className="flex justify-center mb-12">
              <CyberShield />
            </div>

            <p className="text-lg md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Cyberli empowers you to fact-check any URL, text, or claim with
              advanced AI-driven analysis. Get instant verification results and
              make smarter, informed decisions.
            </p>
            <p className="text-lg md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Cyberli empowers you to fact-check any URL, text, or claim with advanced
              AI-driven analysis. Get instant verification results and make smarter,
              informed decisions.
            </p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.08, boxShadow: "0px 8px 30px rgba(37,99,235,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartClick}
            className="group bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-12 py-5 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300"
          >
            <span className="flex items-center justify-center">
              Start Fact-Checking
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </motion.button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-28 px-4 bg-gradient-to-b from-gray-50 to-white relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
              How Cyberli Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI-powered system analyzes claims across multiple dimensions to
              deliver transparent, comprehensive, and reliable fact-checking.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <CheckCircle className="h-6 w-6 text-white" />,
                title: "Instant Verification",
                desc: "Real-time credibility and safety checks for any URL or text content.",
                bg: "from-blue-400 to-indigo-500",
              },
              {
                icon: <AlertTriangle className="h-6 w-6 text-white" />,
                title: "Risk Assessment",
                desc: "AI-driven detection of misinformation patterns and harmful content.",
                bg: "from-cyan-400 to-blue-500",
              },
              {
                icon: <Users className="h-6 w-6 text-white" />,
                title: "Community Driven",
                desc: "Verified sources and community insights for maximum accuracy.",
                bg: "from-indigo-500 to-purple-500",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group p-10 bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {feature.desc}
                </p>
              </motion.div>

              
            ))}
          </div>
        </div>
      </section>

       <section className="py-28 px-4 bg-gradient-to-r from-cyan-900 via-blue-900 to-indigo-900 relative">
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
        Ready to Fight Misinformation?
      </h2>
      <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
        Join users across India who trust Cyberli to verify information
        using our comprehensive 3-month data analysis.
      </p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStartClick}
        className="group bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 px-12 py-5 rounded-2xl font-bold text-xl shadow-xl"
      >
        <span className="flex items-center justify-center">
          <Shield className="mr-3 h-6 w-6" />
          Begin Verification Now
          <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
        </span>
      </motion.button>
    </div>
  </section>
      <Footer />
    </div>
  );
};

export default Home;
