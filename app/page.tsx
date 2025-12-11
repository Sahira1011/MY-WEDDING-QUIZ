"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- DATA ---
const questions = [
  {
    id: 1,
    question: "Which service is commonly managed by a premium wedding planning company like The Wedding Company?",
    options: ["Designing mobile apps for guests", "Conducting honeymoon sightseeing tours personally", "Coordinating with venue, décor, photography, and logistics", "Manufacturing wedding outfits in-house"],
    correctAnswer: 2,
  },
  {
    id: 2,
    question: "What is a major advantage of choosing a destination wedding?",
    options: ["Guests receive free travel vouchers", "A curated, intimate experience in a scenic location", "No planning is required at all", "All vendors are automatically provided by the government"],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "When selecting a wedding venue, what is an important factor wedding planners consider?",
    options: ["The color of the venue’s roof", "Capacity, accessibility, and guest comfort", "Whether the venue has a pet turtle", "The number of streetlights near the venue"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "Which of the following is typically included in a full-service wedding package?",
    options: ["Arranging daily commute for office work", "Vendor coordination and event timeline management", "Repairing guests’ electronic devices", "Providing free gym memberships"],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "What is one reason couples opt for professional wedding planners?",
    options: ["Because planners choose the couple’s honeymoon destination without consent", "Because planners provide free jewelry", "To reduce stress by having experts handle logistics and execution", "To guarantee that the wedding happens in under one hour"],
    correctAnswer: 2,
  },
];

// --- BIG CONFETTI EXPLOSION COMPONENT ---
const ConfettiExplosion = () => {
  const particleCount = 100;
  const particles = Array.from({ length: particleCount });
  const colors = ["#FFD700", "#FF4500", "#00BFFF", "#32CD32", "#FF1493", "#9400D3"];

  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-[100] overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, scale: 0.5, opacity: 1 }}
          animate={{
            x: (Math.random() - 0.5) * 1500,
            y: (Math.random() - 0.5) * 1500,
            rotate: Math.random() * 720,
            opacity: [1, 1, 0],
            scale: [0, Math.random() * 2, 0],
          }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute w-4 h-4 rounded-full shadow-sm"
          style={{ backgroundColor: colors[i % colors.length] }}
        />
      ))}
    </div>
  );
};

// --- EMOJI ANIMATION COMPONENT ---
const FloatingEmoji = ({ type }: { type: "correct" | "wrong" }) => {
  const emojis = Array.from({ length: 20 });
  const icon = type === "correct" ? "🎈" : "😢";

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {emojis.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 1, 
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
            y: type === "correct" ? (typeof window !== 'undefined' ? window.innerHeight + 100 : 1000) : -100 
          }}
          animate={{ 
            y: type === "correct" ? -200 : (typeof window !== 'undefined' ? window.innerHeight + 200 : 1000), 
            rotate: Math.random() * 360 
          }}
          transition={{ 
            duration: Math.random() * 2 + 2,
            ease: "easeOut",
            delay: Math.random() * 0.5 
          }}
          className="absolute text-5xl"
        >
          {icon}
        </motion.div>
      ))}
    </div>
  );
};

export default function QuizApp() {
  const [gameState, setGameState] = useState<"start" | "quiz" | "result">("start");
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  
  const [feedbackEffect, setFeedbackEffect] = useState<"correct" | "wrong" | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === questions[currentQIndex].correctAnswer;

    if (isCorrect) {
      setScore((prev) => prev + 20);
      setFeedbackEffect("correct");
    } else {
      setFeedbackEffect("wrong");
    }

    setTimeout(() => {
      setFeedbackEffect(null); 
      if (currentQIndex < questions.length - 1) {
        setCurrentQIndex((prev) => prev + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        setGameState("result");
      }
    }, 2000); 
  };

  const restartQuiz = () => {
    setGameState("start");
    setCurrentQIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const progressPercentage = ((currentQIndex) / questions.length) * 100;

  if (!isMounted) return null;

  const isPass = score >= 60;
  const resultTitle = isPass ? "Awesome!" : "Oops!";
  const resultMessage = isPass ? "You have passed the test." : "You have failed the test.";
  const resultEmoji = isPass ? "🎉" : "😢";
  const titleColor = isPass ? "text-sky-950" : "text-red-800";

  return (
    <div className="relative min-h-screen font-sans text-slate-800 bg-white overflow-hidden">
      
      {feedbackEffect && <FloatingEmoji type={feedbackEffect} />}
      {gameState === "result" && isPass && <ConfettiExplosion />}

      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/quiz-bg.jpg')", 
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      />
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px] z-0" />

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        
        <AnimatePresence mode="wait">
          <motion.div 
            key={gameState}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
            className="w-full max-w-4xl bg-purple-100 rounded-[30px] shadow-2xl overflow-hidden min-h-[600px] flex flex-col border border-white/50 relative"
          >
            {/* --- START PAGE --- */}
            {gameState === "start" && (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-8 relative overflow-hidden">
                <motion.div animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute top-8 left-8 text-5xl opacity-90 drop-shadow-sm">❓</motion.div>
                <motion.div animate={{ y: [0, -10, 0], rotate: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }} className="absolute top-8 right-8 text-5xl opacity-90 drop-shadow-sm">💡</motion.div>
                <motion.div animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }} className="absolute bottom-8 left-8 text-5xl opacity-90 drop-shadow-sm">🧠</motion.div>
                <motion.div animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1.5 }} className="absolute bottom-8 right-8 text-5xl opacity-90 drop-shadow-sm">🏆</motion.div>
                <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.8 }} className="absolute top-1/2 left-4 -translate-y-1/2 text-4xl opacity-80">✅</motion.div>
                <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.2 }} className="absolute top-1/2 right-4 -translate-y-1/2 text-4xl opacity-80">📝</motion.div>

                <h1 className="text-6xl font-bold text-amber-400 font-serif tracking-tight drop-shadow-sm relative z-10">
                  Best of Luck!
                </h1>
                
                <motion.div 
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="w-64 h-64 relative z-10" 
                >
                  <img src="/lucky-symbol.png" alt="Do Your Best" className="w-full h-full object-contain drop-shadow-lg" />
                </motion.div>

                <div className="space-y-4 relative z-10">
                  <p className="text-slate-600 text-xl font-medium">Test your wedding planning knowledge</p>
                  <button
                    onClick={() => setGameState("quiz")}
                    className="px-12 py-4 bg-amber-400 hover:bg-amber-500 text-white rounded-full font-bold text-xl transition-all shadow-xl hover:shadow-amber-200 transform hover:-translate-y-1 hover:scale-105"
                  >
                    Start Quiz
                  </button>
                </div>
              </div>
            )}

            {/* --- QUIZ PAGE --- */}
            {gameState === "quiz" && (
              <div className="flex-1 flex flex-col p-8 md:p-12">
                <div className="text-center mb-8">
                  <h2 className="text-4xl font-serif font-bold text-sky-950 mb-3">Test Your Knowledge</h2>
                  <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">Question {currentQIndex + 1} / {questions.length}</p>
                </div>

                <div className="w-full bg-white h-3 rounded-full mb-8 overflow-hidden">
                  <motion.div 
                    className="bg-sky-500 h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div 
                    key={currentQIndex}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-cyan-200 p-8 rounded-2xl mb-6 shadow-md"
                  >
                    <div className="bg-white p-6 rounded-xl text-center shadow-sm">
                      <h3 className="text-xl md:text-2xl font-bold text-slate-800">
                        {questions[currentQIndex].id}. {questions[currentQIndex].question}
                      </h3>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="grid gap-4">
                  {questions[currentQIndex].options.map((option, index) => {
                    let buttonClass = "bg-pink-100 hover:bg-pink-200 text-slate-700 border-2 border-pink-200";
                    if (isAnswered) {
                      if (index === questions[currentQIndex].correctAnswer) buttonClass = "bg-green-500 text-white border-green-600";
                      else if (index === selectedOption) buttonClass = "bg-red-500 text-white border-red-600";
                      else buttonClass = "bg-slate-50/50 text-slate-400 border-slate-200";
                    }

                    return (
                      <motion.button
                        key={index}
                        whileHover={!isAnswered ? { scale: 1.02, x: 5 } : {}}
                        whileTap={!isAnswered ? { scale: 0.98 } : {}}
                        onClick={() => handleOptionClick(index)}
                        className={`w-full p-4 rounded-xl font-semibold text-lg transition-all ${buttonClass}`}
                        disabled={isAnswered}
                      >
                        {option}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* --- RESULT PAGE --- */}
            {gameState === "result" && (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-6">
                
                {/* BURSTING EMOJI + SHOCKWAVE */}
                <div className="relative">
                  {/* Shockwave Ring */}
                  {isPass && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0.8 }}
                      animate={{ scale: 2, opacity: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute inset-0 bg-amber-400 rounded-full blur-xl z-0"
                    />
                  )}
                  
                  {/* The Emoji Itself - FIXED: Removed spring with 3 keyframes */}
                  <motion.div 
                     initial={{ scale: 0 }}
                     animate={{ 
                      scale: [0, 1.5, 1], 
                      rotate: [0, 15, -15, 0] 
                    }}
                    transition={{ 
                      duration: 0.8,
                      ease: "backOut" // Replaced 'type: spring' with 'ease: backOut'
                    }}
                    className="relative z-10 text-9xl filter drop-shadow-xl"
                  >
                    {resultEmoji}
                  </motion.div>
                </div>
                
                <div className="space-y-2">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className={`text-5xl font-bold font-serif ${titleColor}`}
                  >
                    {resultTitle}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-xl text-slate-600"
                  >
                    {resultMessage}
                  </motion.p>
                </div>

                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                  className="bg-white p-10 rounded-3xl border border-sky-100 w-full max-w-sm shadow-xl"
                >
                  <div className="text-xs text-sky-400 font-bold uppercase tracking-widest mb-2">Final Score</div>
                  <div className="text-7xl font-black text-amber-400 drop-shadow-sm">{score}</div>
                </motion.div>

                <motion.button 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  onClick={restartQuiz} 
                  className="px-8 py-3 bg-slate-800 text-white rounded-full font-bold hover:bg-slate-900 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Take Quiz Again
                </motion.button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}