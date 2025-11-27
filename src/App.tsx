import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Practice } from './pages/Practice';
import FloatingShapes from './components/FloatingShapes';
import { motion, AnimatePresence } from 'framer-motion';

// بک‌گراند انیمیشنی پیشرفته
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* گرادینت انیمیشنی اصلی */}
      <motion.div
        className="absolute inset-0"
        initial={{
          background: "linear-gradient(135deg, #fef3c7 0%, #fed7aa 50%, #fdba74 100%)"
        }}
        animate={{
          background: [
            "linear-gradient(135deg, #fef3c7 0%, #fed7aa 50%, #fdba74 100%)",
            "linear-gradient(225deg, #fdba74 0%, #fed7aa 50%, #fef3c7 100%)",
            "linear-gradient(315deg, #fef3c7 0%, #fed7aa 50%, #fdba74 100%)",
            "linear-gradient(45deg, #fdba74 0%, #fed7aa 50%, #fef3c7 100%)",
          ]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  );
};

// کامپوننت برای انیمیشن‌های بین صفحات
const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        duration: 0.4,
        ease: "easeOut"
      }}
    >
      {children}
    </motion.div>
  );
};

// کامپوننت اصلی App
function AppContent() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen">
      {/* بک‌گراند انیمیشنی */}
      <AnimatedBackground />
      
      {/* Floating Shapes */}
      <FloatingShapes />
      
      {/* محتوای اصلی با انیمیشن صفحه‌بندی */}
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Layout />}>
            <Route 
              index 
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              } 
            />
            <Route 
              path="practice/:id" 
              element={
                <PageTransition>
                  <Practice />
                </PageTransition>
              } 
            />
          </Route>
        </Routes>
      </AnimatePresence>
    </div>
  );
}

// کامپوننت اصلی App
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;