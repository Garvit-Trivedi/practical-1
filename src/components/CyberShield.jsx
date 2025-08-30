import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const CyberShield = () => {
  return (
    <div className="relative w-64 h-64 mx-auto">
      {/* Main Shield */}
      <motion.div
        animate={{ 
          rotate: [0, 5, -5, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Shield Background Glow */}
        <motion.div
          animate={{ 
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-cyan-400/30 to-blue-500/30 rounded-full blur-xl"
        />

        {/* Shield Icon */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative z-10 w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl"
        >
          <Shield className="h-16 w-16 text-white" />
          
          {/* Inner Glow */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-2 bg-gradient-to-br from-cyan-300/50 to-blue-400/50 rounded-xl"
          />
        </motion.div>

        {/* Protection Waves */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              scale: [1, 2.5, 1],
              opacity: [0.6, 0, 0.6],
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              delay: i * 1,
              ease: "easeOut"
            }}
            className="absolute inset-0 border-2 border-cyan-400/40 rounded-full"
          />
        ))}
      </motion.div>

      {/* Scanning Lines */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-8 border border-cyan-400/20 rounded-full"
      >
        <div className="absolute top-0 left-1/2 w-0.5 h-4 bg-cyan-400 transform -translate-x-1/2" />
        <div className="absolute bottom-0 left-1/2 w-0.5 h-4 bg-cyan-400 transform -translate-x-1/2" />
        <div className="absolute left-0 top-1/2 w-4 h-0.5 bg-cyan-400 transform -translate-y-1/2" />
        <div className="absolute right-0 top-1/2 w-4 h-0.5 bg-cyan-400 transform -translate-y-1/2" />
      </motion.div>
    </div>
  );
};

export default CyberShield;
