import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { novels, Genre } from '../data/novels';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Book, Tag, Sparkles } from 'lucide-react';
import clsx from 'clsx';

const genres: (Genre | 'All')[] = ['All', 'Romance', 'Adventure', 'Drama', 'Horror', 'Sci-Fi'];

// Typewriter component for the header
const TypewriterHeader: React.FC = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const texts = [
    "Master Typing with Masterpieces",
    "Improve Your Speed & Accuracy",
    "Type Classic Literature",
    "Become a Typing Master",
    "Learn Through Great Stories",
    "Practice with Prose & Poetry"
  ];

  const [textIndex, setTextIndex] = useState(0);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseTime = 2000;

  useEffect(() => {
    const currentFullText = texts[textIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing phase
        if (currentIndex < currentFullText.length) {
          setCurrentText(currentFullText.substring(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        // Deleting phase
        if (currentIndex > 0) {
          setCurrentText(currentFullText.substring(0, currentIndex - 1));
          setCurrentIndex(currentIndex - 1);
        } else {
          // Finished deleting, move to next text
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting, textIndex, texts]);

  return (
    <div className="relative text-center mb-12">
      <div className="relative inline-block">
        <Sparkles className="absolute -top-4 -left-6 w-8 h-8 text-amber-500 opacity-60 animate-pulse" />
        
        <AnimatePresence mode="wait">
          <motion.h1
            key={textIndex}
            className="text-4xl md:text-5xl font-serif font-bold text-stone-900 relative min-h-[80px] flex items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {currentText}
            <motion.span
              className="ml-1 w-1 h-12 bg-amber-500 inline-block"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </motion.h1>
        </AnimatePresence>
        
        <Sparkles className="absolute -bottom-4 -right-6 w-8 h-8 text-amber-500 opacity-60 animate-pulse" />
      </div>
      
      {/* Floating particles background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-amber-400/30 text-xl"
            initial={{
              x: Math.random() * 400 - 200,
              y: Math.random() * 100 - 50,
              scale: 0,
              rotate: 0
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: 360,
              y: [0, -30, 0],
              x: [0, Math.random() * 100 - 50, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
          >
            ✦
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.8
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  },
  exit: {
    opacity: 0,
    y: -50,
    scale: 0.8,
    transition: {
      duration: 0.2
    }
  },
  hover: {
    y: -8,
    scale: 1.02,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  }
};

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

const genreButtonVariants = {
  inactive: {
    scale: 1,
    backgroundColor: "#ffffff",
    color: "#57534e",
    borderColor: "#e7e5e4"
  },
  active: {
    scale: 1.05,
    backgroundColor: "#1c1917",
    color: "#ffffff",
    borderColor: "#1c1917",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17
    }
  },
  hover: {
    scale: 1.02,
    borderColor: "#a8a29e",
    transition: {
      duration: 0.2
    }
  }
};

const imageVariants = {
  rest: {
    scale: 1
  },
  hover: {
    scale: 1.1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

const shineVariants = {
  rest: {
    x: '-100%'
  },
  hover: {
    x: '200%',
    transition: {
      duration: 0.8,
      ease: "easeInOut"
    }
  }
};

const playButtonVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17
    }
  }
};

export const Home: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState<Genre | 'All'>('All');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const filteredNovels = selectedGenre === 'All' 
    ? novels 
    : novels.filter(novel => novel.genre === selectedGenre);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <motion.div 
        className="text-center space-y-6 py-12"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Typewriter Header */}
        <TypewriterHeader />
        
        <motion.p 
          variants={textVariants}
          className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed"
        >
          Improve your typing speed and accuracy by rewriting history's greatest stories. 
          Choose a genre and begin your literary journey.
        </motion.p>

        {/* Genre Filter */}
        <motion.div 
          variants={textVariants}
          className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto"
        >
          {genres.map((genre) => (
            <motion.button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              variants={genreButtonVariants}
              initial="inactive"
              animate={selectedGenre === genre ? "active" : "inactive"}
              whileHover="hover"
              className={clsx(
                "px-5 py-2.5 rounded-full text-sm font-medium border-2",
                "shadow-sm hover:shadow-md"
              )}
            >
              {genre}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>

      {/* Novels Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="popLayout">
          {filteredNovels.map((novel) => (
            <motion.div
              key={novel.id}
              layout
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover="hover"
              onHoverStart={() => setHoveredCard(novel.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="group bg-white rounded-2xl shadow-lg border border-stone-200 overflow-hidden flex flex-col relative"
            >
              {/* Background Glow Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-stone-50/50 opacity-0 group-hover:opacity-100"
                initial={false}
                animate={{ opacity: hoveredCard === novel.id ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Image Container */}
              <div className="h-400 overflow-hidden relative">
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10"
                  initial={false}
                  animate={{ opacity: hoveredCard === novel.id ? 0.3 : 0.2 }}
                  transition={{ duration: 0.3 }}
                />
                
                <motion.img 
                  src={novel.cover} 
                  alt={novel.title} 
                  className="w-full h-full object-cover"
                  initial="rest"
                  whileHover="hover"
                  variants={imageVariants}
                />
                
                {/* Genre Badge */}
                <motion.div 
                  className="absolute top-4 left-4 z-20"
                  initial={false}
                  animate={{ 
                    y: hoveredCard === novel.id ? -2 : 0
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-xs font-bold text-stone-800 shadow-lg uppercase tracking-wider border border-white/20">
                    {novel.genre}
                  </span>
                </motion.div>

                {/* Play Button */}
                <motion.div
                  initial="hidden"
                  animate={hoveredCard === novel.id ? "visible" : "hidden"}
                  variants={playButtonVariants}
                >
                  <Link 
                    to={`/practice/${novel.id}`}
                    className="absolute bottom-4 right-4 z-20 bg-white text-stone-900 p-4 rounded-full shadow-2xl hover:bg-amber-50 border border-amber-100"
                  >
                    <Play className="w-6 h-6" />
                  </Link>
                </motion.div>
              </div>
              
              {/* Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col relative z-10">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-stone-900 font-serif leading-tight">
                      {novel.title}
                    </h3>
                    <motion.span 
                      className="text-xs font-mono text-stone-400 bg-stone-100 px-2 py-1 rounded"
                      initial={false}
                      animate={{ 
                        backgroundColor: hoveredCard === novel.id ? '#fef3c7' : '#f5f5f4',
                        color: hoveredCard === novel.id ? '#92400e' : '#78716c'
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {novel.year}
                    </motion.span>
                  </div>
                  <p className="text-amber-700 text-sm font-medium flex items-center gap-2">
                    <Book className="w-4 h-4" />
                    {novel.author}
                  </p>
                </div>
                
                <p className="text-stone-500 text-sm leading-relaxed flex-1">
                  {novel.description}
                </p>
              </div>

              {/* Shine Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 z-0"
                initial="rest"
                whileHover="hover"
                variants={shineVariants}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {/* Empty State */}
      <AnimatePresence>
        {filteredNovels.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center py-16 text-stone-400"
          >
            <Tag className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p className="text-lg">No novels found in this genre.</p>
            <p className="text-sm mt-2">Try selecting a different genre.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};