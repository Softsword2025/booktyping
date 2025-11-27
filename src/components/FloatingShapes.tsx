import React from "react";
import { motion } from "framer-motion";

const FloatingShapes: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

      {/* لایه اول - گرادیان اصلی */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, #ffedd5 0%, #fed7aa 40%, #fdba74 70%, #fb923c 100%)"
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* لایه دوم - موج رنگی محو */}
      <motion.div
        className="absolute inset-0 opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 80% 70%, #fff7ed 0%, #ffedd5 45%, #fed7aa 80%)"
        }}
        animate={{
          scale: [1, 1.15, 1],
          x: [-50, 50, -50],
          y: [-30, 30, -30],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* لایه سوم - حرکت نرم سایه‌ها */}
      <motion.div
        className="absolute inset-0 mix-blend-overlay opacity-30 blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #fef3c7 0%, transparent 70%)"
        }}
        animate={{
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

export default FloatingShapes;
