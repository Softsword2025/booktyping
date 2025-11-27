import React from 'react';
import { Timer, Target, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface StatsDisplayProps {
  wpm: number;
  accuracy: number;
  progress: number;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ wpm, accuracy, progress }) => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const progressBarVariants = {
    hidden: { width: 0 },
    visible: {
      width: `${progress}%`,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.3
      }
    }
  };

  const numberVariants = {
    hidden: { scale: 0.5, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 10
      }
    },
    update: {
      scale: [1, 1.2, 1],
      color: ["#1c1917", "#ea580c", "#1c1917"],
      transition: {
        duration: 0.4
      }
    }
  };

  const iconVariants = {
    hidden: { rotate: -180, scale: 0 },
    visible: {
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 150,
        damping: 10
      }
    },
    pulse: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: "reverse"
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-stone-200 mb-6"
      whileHover={{ 
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        y: -2
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex gap-8">
        {/* WPM Stat */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            variants={iconVariants}
            animate="visible"
            whileHover="pulse"
            className="p-2 bg-amber-100 text-amber-700 rounded-md"
          >
            <Zap className="w-5 h-5" />
          </motion.div>
          <div>
            <div className="text-xs text-stone-500 uppercase font-bold tracking-wider">Speed</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={wpm}
                variants={numberVariants}
                initial="hidden"
                animate="visible"
                className="text-xl font-bold text-stone-900"
              >
                {wpm} <span className="text-sm font-normal text-stone-500">WPM</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Accuracy Stat */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            variants={iconVariants}
            animate="visible"
            whileHover="pulse"
            className="p-2 bg-emerald-100 text-emerald-700 rounded-md"
          >
            <Target className="w-5 h-5" />
          </motion.div>
          <div>
            <div className="text-xs text-stone-500 uppercase font-bold tracking-wider">Accuracy</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={accuracy}
                variants={numberVariants}
                initial="hidden"
                animate="visible"
                className="text-xl font-bold text-stone-900"
              >
                {accuracy}%
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Progress Bar */}
      <motion.div
        variants={itemVariants}
        className="flex items-center gap-3 min-w-[150px]"
        whileHover={{ scale: 1.02 }}
      >
        <div className="flex-1">
          <div className="flex justify-between text-xs mb-1">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-stone-500 font-medium"
            >
              Progress
            </motion.span>
            <AnimatePresence mode="wait">
              <motion.span
                key={progress}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.2, opacity: 0 }}
                className="text-stone-900 font-bold"
              >
                {progress}%
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
            <motion.div
              variants={progressBarVariants}
              initial="hidden"
              animate="visible"
              className="h-full bg-amber-500 relative"
            >
              {/* Shimmer effect on progress bar */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ["-100%", "100%"]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};