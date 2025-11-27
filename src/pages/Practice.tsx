import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { novels } from '../data/novels';
import { soundEngine } from '../utils/sounds';
import { StatsDisplay } from '../components/StatsDisplay';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { ArrowLeft, RefreshCw } from 'lucide-react';

export const Practice: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const novel = novels.find(n => n.id === id);

  const [input, setInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [errorIndex, setErrorIndex] = useState<number | null>(null);
  const [isFocused, setIsFocused] = useState(true);
  
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Redirect if novel not found
  useEffect(() => {
    if (!novel) navigate('/');
  }, [novel, navigate]);

  // Focus management
  useEffect(() => {
    const handleClick = () => inputRef.current?.focus();
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const text = novel?.content || '';
  const isCompleted = input.length === text.length;

  // Stats Calculation
  const calculateStats = useCallback(() => {
    if (!startTime) return { wpm: 0, accuracy: 100 };
    
    const timeNow = endTime || Date.now();
    const timeElapsedMin = (timeNow - startTime) / 60000;
    
    // Standard WPM calculation: (characters / 5) / minutes
    const wpm = Math.round((input.length / 5) / (timeElapsedMin || 0.001));
    const accuracy = 100; // Since we block errors, accuracy is technically 100% of accepted input

    return { wpm, accuracy };
  }, [input.length, startTime, endTime]);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    
    soundEngine.playKeypress();

    if (!startTime) setStartTime(Date.now());

    if (value.length > input.length) {
      const newCharIndex = value.length - 1;
      const expectedChar = text[newCharIndex];
      const typedChar = value[newCharIndex];

      if (typedChar === expectedChar) {
        soundEngine.playKeypress();
        setInput(value);
        setErrorIndex(null);
        
        if (value.length === text.length) {
          setEndTime(Date.now());
          soundEngine.playSuccess();
        }
      } else {
        soundEngine.playError();
        setErrorIndex(newCharIndex);
      }
    } else {
      // Handle backspace
      setInput(value);
      setErrorIndex(null);
      soundEngine.playKeypress();
    }
  };

  const handleRestart = () => {
    setInput('');
    setStartTime(null);
    setEndTime(null);
    setErrorIndex(null);
    inputRef.current?.focus();
  };

  if (!novel) return null;

  const stats = calculateStats();
  const progress = Math.round((input.length / text.length) * 100);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Library
        </button>
        
        <div className="text-right">
          <h2 className="text-xl font-bold text-stone-900 font-serif">{novel.title}</h2>
          <p className="text-sm text-stone-500">{novel.author}</p>
        </div>
      </div>

      <StatsDisplay wpm={stats.wpm} accuracy={stats.accuracy} progress={progress} />

      <div 
        className="relative bg-white rounded-xl shadow-sm border border-stone-200 p-8 md:p-12 min-h-[400px] cursor-text font-serif text-left"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Hidden Input */}
        <textarea
          ref={inputRef}
          value={input}
          onChange={handleInput}
          className="absolute opacity-0 w-0 h-0"
          autoFocus
          onBlur={() => setIsFocused(false)}
          onFocus={() => setIsFocused(true)}
          disabled={isCompleted}
        />

        {/* Text Display */}
        <div className="text-2xl md:text-3xl leading-relaxed tracking-wide text-stone-300 select-none whitespace-pre-wrap">
          {text.split('').map((char, index) => {
            const isTyped = index < input.length;
            const isCurrent = index === input.length;
            const isError = errorIndex === index;

            return (
              <span
                key={index}
                className={clsx(
                  "transition-colors duration-100",
                  {
                    "text-stone-800": isTyped,
                    "text-stone-300": !isTyped,
                    "bg-red-100 text-red-600 animate-pulse": isError && isCurrent,
                    "border-b-2 border-amber-500": isCurrent && isFocused && !isCompleted,
                    "border-b-2 border-transparent": !isCurrent,
                  }
                )}
              >
                {char}
              </span>
            );
          })}
        </div>

        {!isFocused && !isCompleted && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-xl z-10">
            <div className="text-stone-500 font-medium animate-pulse">
              Click to focus and type...
            </div>
          </div>
        )}

        {isCompleted && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm rounded-xl z-20"
          >
            <h3 className="text-3xl font-bold text-stone-900 mb-4 font-serif">
              Chapter Complete!
            </h3>
            <div className="flex gap-8 mb-8">
              <div className="text-center">
                <div className="text-sm text-stone-500 uppercase tracking-wider font-bold">WPM</div>
                <div className="text-4xl font-bold text-amber-600">{stats.wpm}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-stone-500 uppercase tracking-wider font-bold">
                   Accuracy
                </div>
                <div className="text-4xl font-bold text-emerald-600">100%</div>
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={handleRestart}
                className="flex items-center gap-2 px-6 py-3 bg-stone-100 text-stone-700 rounded-full font-medium hover:bg-stone-200 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Try Again
              </button>
              <button 
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-stone-900 text-white rounded-full font-medium hover:bg-stone-800 transition-colors"
              >
                Next Novel
              </button>
            </div>
          </motion.div>
        )}
      </div>
      
      <div className="mt-6 text-center text-stone-400 text-sm">
        <p>Type the text exactly as shown. Errors will flash red.</p>
      </div>
    </div>
  );
};
