/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  RotateCcw, 
  Share2, 
  AlertCircle, 
  Sparkles,
  Zap,
  ArrowRight,
  Heart,
  Skull,
  Ghost,
  MessageCircle,
  Lightbulb,
  List,
  X,
  Loader2
} from 'lucide-react';
import { QUESTIONS, TYPE_RESULTS, TypeResult } from './constants';

export default function App() {
  const [step, setStep] = useState<'landing' | 'quiz' | 'result' | 'types'>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState({
    AB: 0,
    KR: 0,
    PY: 0,
    MD: 0
  });
  const [history, setHistory] = useState<{ index: number; scores: typeof scores }[]>([]);
  const [result, setResult] = useState<TypeResult | null>(null);
  const [isViewingOnly, setIsViewingOnly] = useState(false);

  const handleStart = () => {
    setStep('quiz');
    setIsViewingOnly(false);
    setCurrentQuestionIndex(0);
    setScores({ AB: 0, KR: 0, PY: 0, MD: 0 });
    setHistory([]);
  };

  const handleAnswer = (value: number) => {
    const question = QUESTIONS[currentQuestionIndex];
    
    // Save current state to history before updating
    setHistory(prev => [...prev, { index: currentQuestionIndex, scores: { ...scores } }]);

    const newScores = {
      ...scores,
      [question.axis]: scores[question.axis as keyof typeof scores] + (value * question.weight)
    };
    setScores(newScores);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateResult(newScores);
    }
  };

  const handleBack = () => {
    if (history.length === 0) return;
    
    const lastState = history[history.length - 1];
    setCurrentQuestionIndex(lastState.index);
    setScores(lastState.scores);
    setHistory(prev => prev.slice(0, -1));
  };

  const calculateResult = (finalScores: typeof scores) => {
    const typeId = [
      finalScores.AB >= 0 ? 'A' : 'B',
      finalScores.KR >= 0 ? 'K' : 'R',
      finalScores.PY >= 0 ? 'P' : 'Y',
      finalScores.MD >= 0 ? 'M' : 'D'
    ].join('');
    
    const typeResult = TYPE_RESULTS[typeId];
    setResult(typeResult);
    setIsViewingOnly(false);
    setStep('result');
  };

  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen font-sans selection:bg-black selection:text-white overflow-x-hidden">
      {/* Header / Logo (Scrolls with page) - Only shown during quiz */}
      {step === 'quiz' && (
        <header className="absolute top-0 left-0 right-0 z-50 p-4 flex justify-center pointer-events-none">
          <motion.button
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            onClick={() => setStep('landing')}
            className="pointer-events-auto bg-black text-white px-6 py-2 font-black text-xl neo-shadow hover:translate-y-1 hover:shadow-none transition-all cursor-pointer"
          >
            正直性格診断
          </motion.button>
        </header>
      )}

      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative min-h-screen flex flex-col items-center justify-center p-6 bg-[#FFDE59]"
          >
            {/* Decorative Elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-10 left-10 text-black opacity-20"
            >
              <Sparkles size={120} />
            </motion.div>
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-20 right-10 text-black opacity-20"
            >
              <Zap size={100} />
            </motion.div>

            <div className="relative z-10 max-w-4xl w-full text-center">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-6 py-2 bg-black text-white font-bold text-lg neo-shadow mb-8 -rotate-2"
              >
                16 TYPES POKOTSU TEST
              </motion.div>
              
              <motion.h1 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 12 }}
                className="text-7xl md:text-9xl font-black mb-6 tracking-tighter leading-none text-black drop-shadow-[4px_4px_0px_#fff]"
              >
                正直性格<br />
                <span className="bg-[#FF5757] px-4 text-white neo-shadow inline-block rotate-1">診断</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-2xl md:text-3xl font-bold text-black/80 mb-12 max-w-2xl mx-auto leading-tight"
              >
                正直な診断結果です
              </motion.p>

              <motion.button
                whileHover={{ scale: 1.05, rotate: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStart}
                className="group relative px-16 py-8 bg-[#5CE1E6] text-black font-black text-3xl neo-border neo-shadow hover:bg-[#FFBD59] transition-colors duration-200"
              >
                診断をスタート！
                <ArrowRight className="inline-block ml-3 group-hover:translate-x-2 transition-transform" size={32} />
              </motion.button>

              <div className="mt-12">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep('types')}
                  className="px-8 py-4 bg-white text-black font-black text-xl neo-border neo-shadow hover:bg-zinc-100 transition-colors flex items-center gap-2 mx-auto"
                >
                  <List size={24} />
                  全16タイプを見る
                </motion.button>
              </div>
            </div>

            <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-12 overflow-hidden whitespace-nowrap opacity-30 pointer-events-none">
              <div className="flex animate-[marquee_20s_linear_infinite] gap-12 text-4xl font-black italic">
                <span>HONEST PERSONALITY TEST</span>
                <span>HONEST PERSONALITY TEST</span>
                <span>HONEST PERSONALITY TEST</span>
                <span>HONEST PERSONALITY TEST</span>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 20 }}
            className="min-h-screen bg-[#7ED957] p-6 flex flex-col items-center"
          >
            <div className="max-w-3xl w-full mt-12">
              <div className="bg-white neo-border neo-shadow p-8 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-2 bg-black" style={{ width: `${progress}%` }}></div>
                <div className="flex justify-between items-center mb-8">
                  <span className="font-black text-2xl">QUESTION {currentQuestionIndex + 1} / 40</span>
                  <div className="flex gap-2">
                    <div className={`w-4 h-4 rounded-full neo-border-sm ${currentQuestionIndex < 10 ? 'bg-[#FF5757]' : 'bg-white'}`}></div>
                    <div className={`w-4 h-4 rounded-full neo-border-sm ${currentQuestionIndex >= 10 && currentQuestionIndex < 20 ? 'bg-[#FFBD59]' : 'bg-white'}`}></div>
                    <div className={`w-4 h-4 rounded-full neo-border-sm ${currentQuestionIndex >= 20 && currentQuestionIndex < 30 ? 'bg-[#5CE1E6]' : 'bg-white'}`}></div>
                    <div className={`w-4 h-4 rounded-full neo-border-sm ${currentQuestionIndex >= 30 ? 'bg-[#CB6CE6]' : 'bg-white'}`}></div>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQuestionIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="min-h-[160px] flex items-center justify-center text-center"
                  >
                    <h2 className="text-3xl md:text-5xl font-black leading-tight text-black">
                      {QUESTIONS[currentQuestionIndex].text}
                    </h2>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { label: "めっちゃそう！", value: 2, color: "bg-[#FF5757]" },
                  { label: "まあ、そうかも", value: 1, color: "bg-[#FFBD59]" },
                  { label: "どっちでもない", value: 0, color: "bg-white" },
                  { label: "あんまり…", value: -1, color: "bg-[#5CE1E6]" },
                  { label: "全然ちがう！", value: -2, color: "bg-[#CB6CE6]" },
                ].map((opt, i) => (
                  <motion.button
                    key={opt.value}
                    initial={{ x: i % 2 === 0 ? -20 : 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(opt.value)}
                    className={`w-full p-6 text-2xl font-black text-left neo-border neo-shadow ${opt.color} hover:translate-x-2 transition-all flex justify-between items-center`}
                  >
                    {opt.label}
                    <ChevronRight size={32} />
                  </motion.button>
                ))}
              </div>

              {currentQuestionIndex > 0 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBack}
                  className="mt-8 w-full p-4 text-xl font-black text-center neo-border neo-shadow bg-zinc-200 hover:bg-zinc-300 transition-all flex justify-center items-center gap-2"
                >
                  <RotateCcw size={24} />
                  前の質問に戻る
                </motion.button>
              )}
            </div>
          </motion.div>
        )}

        {step === 'result' && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="min-h-screen bg-[#CB6CE6] p-6 flex flex-col items-center"
          >
            <div className="max-w-6xl w-full bg-white neo-border neo-shadow p-8 md:p-12 my-12 relative">
              {/* Confetti-like elements */}
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity }} className="absolute -top-10 -left-10 text-yellow-400"><Sparkles size={80} /></motion.div>
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -bottom-10 -right-10 text-red-500"><Heart size={80} /></motion.div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <motion.div
                    initial={{ rotate: -5 }}
                    animate={{ rotate: 0 }}
                    className="bg-black text-white px-6 py-2 inline-block font-black text-xl neo-shadow"
                  >
                    {isViewingOnly ? 'TYPE PROFILE' : 'DIAGNOSIS COMPLETE!'}
                  </motion.div>
                  
                  <div className="flex flex-col gap-1">
                    <span className="text-sm md:text-base font-black opacity-60 tracking-widest uppercase">{result.title}</span>
                    <h2 className="text-6xl md:text-8xl font-black leading-none tracking-tighter text-black">
                      {result.id}
                    </h2>
                  </div>
                  
                  <div className="bg-[#FFDE59] p-6 neo-border neo-shadow -rotate-1">
                    <h3 className="text-3xl font-black">{result.name}</h3>
                  </div>

                  <div className="prose prose-xl max-w-none font-bold text-black/80 leading-relaxed">
                    {result.description}
                  </div>

                  <div className="flex flex-wrap gap-4 pt-8">
                    <button 
                      onClick={() => setStep(isViewingOnly ? 'types' : 'landing')}
                      className="px-8 py-4 bg-[#5CE1E6] text-black font-black text-xl neo-border neo-shadow hover:bg-[#FFBD59] transition-colors flex items-center gap-2"
                    >
                      <RotateCcw size={24} />
                      {isViewingOnly ? '一覧に戻る' : 'もう一度やる'}
                    </button>
                    {!isViewingOnly && (
                      <button className="px-8 py-4 bg-black text-white font-black text-xl neo-border neo-shadow hover:bg-zinc-800 transition-colors flex items-center gap-2">
                        <Share2 size={24} />
                        結果をシェア
                      </button>
                    )}
                  </div>
                </div>

                <div className="relative">
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="sticky top-12"
                  >
                    <div className="relative aspect-square neo-border neo-shadow bg-zinc-100 overflow-hidden group flex items-center justify-center">
                      <img 
                        src={result.character} 
                        alt={result.name}
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors pointer-events-none"></div>
                    </div>
                    
                    <div className="mt-8 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#FF5757] p-4 neo-border neo-shadow-sm text-center font-black">
                          <Skull className="mx-auto mb-2" />
                          <div className="text-[10px] opacity-70 mb-1 uppercase">Worst Match</div>
                          <div className="text-xl">{result.worstMatch}</div>
                        </div>
                        <div className="bg-[#7ED957] p-4 neo-border neo-shadow-sm text-center font-black">
                          <Heart className="mx-auto mb-2" />
                          <div className="text-[10px] opacity-70 mb-1 uppercase">Best Match</div>
                          <div className="text-xl">{result.bestMatch}</div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="bg-white p-4 neo-border neo-shadow-sm border-l-[12px] border-[#7ED957]">
                          <div className="flex items-center gap-2 font-black text-sm mb-1">
                            <Heart size={16} className="text-[#7ED957]" />
                            BEST MATCH REASON
                          </div>
                          <p className="text-xs font-bold leading-relaxed">{result.bestMatchReason}</p>
                        </div>
                        <div className="bg-white p-4 neo-border neo-shadow-sm border-l-[12px] border-[#FF5757]">
                          <div className="flex items-center gap-2 font-black text-sm mb-1">
                            <Skull size={16} className="text-[#FF5757]" />
                            WORST MATCH REASON
                          </div>
                          <p className="text-xs font-bold leading-relaxed">{result.worstMatchReason}</p>
                        </div>
                      </div>
                    </div>

                    {/* Personality Axes Graphs */}
                    {!isViewingOnly && (
                      <div className="mt-8 space-y-6 p-6 bg-white neo-border neo-shadow-sm">
                        <h4 className="font-black text-xl mb-4 border-b-4 border-black pb-2 inline-block">PERSONALITY SPECTRUM</h4>
                        
                        {[
                          { 
                            key: 'AB', 
                            left: { label: 'A (APPEAL)', icon: <Sparkles size={14} />, color: 'bg-[#FF5757]' }, 
                            right: { label: 'B (BOCCHI)', icon: <Skull size={14} />, color: 'bg-[#5CE1E6]' } 
                          },
                          { 
                            key: 'KR', 
                            left: { label: 'K (KAN)', icon: <Zap size={14} />, color: 'bg-[#FFDE59]' }, 
                            right: { label: 'R (RIKUTSU)', icon: <Lightbulb size={14} />, color: 'bg-[#CB6CE6]' } 
                          },
                          { 
                            key: 'PY', 
                            left: { label: 'P (PURE)', icon: <Heart size={14} />, color: 'bg-[#7ED957]' }, 
                            right: { label: 'Y (YAMI)', icon: <Ghost size={14} />, color: 'bg-black' } 
                          },
                          { 
                            key: 'MD', 
                            left: { label: 'M (MAME)', icon: <MessageCircle size={14} />, color: 'bg-[#FFBD59]' }, 
                            right: { label: 'D (ZUBORA)', icon: <RotateCcw size={14} />, color: 'bg-zinc-400' } 
                          }
                        ].map((axis) => {
                          const score = scores[axis.key as keyof typeof scores];
                          const rightPercentage = Math.round(((20 - score) / 40) * 100);
                          const leftPercentage = 100 - rightPercentage;
                          
                          return (
                            <div key={axis.key} className="space-y-2">
                              <div className="flex justify-between items-end font-black text-xs">
                                <span className="flex items-center gap-1 opacity-70">{axis.left.icon} {axis.left.label}</span>
                                <span className="flex items-center gap-1 opacity-70">{axis.right.label} {axis.right.icon}</span>
                              </div>
                              <div className="h-8 w-full bg-zinc-100 neo-border overflow-hidden relative flex">
                                {/* Left Side Bar */}
                                <motion.div 
                                  initial={{ width: "50%" }}
                                  animate={{ width: `${leftPercentage}%` }}
                                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                                  className={`h-full ${axis.left.color} border-r-2 border-black/20`}
                                />
                                {/* Right Side Bar */}
                                <motion.div 
                                  initial={{ width: "50%" }}
                                  animate={{ width: `${rightPercentage}%` }}
                                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                                  className={`h-full ${axis.right.color}`}
                                />
                                {/* Center line */}
                                <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-white z-10"></div>
                              </div>
                              <div className="flex justify-between font-black text-[10px] italic">
                                <span className={leftPercentage > 50 ? 'text-black' : 'opacity-50'}>{leftPercentage}%</span>
                                <span className={rightPercentage > 50 ? 'text-black' : 'opacity-50'}>{rightPercentage}%</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            </div>

            {!isViewingOnly && (
              <div className="max-w-4xl w-full grid md:grid-cols-4 gap-6 mb-20">
                <div className="bg-white p-6 neo-border neo-shadow-sm flex flex-col items-center text-center">
                  <MessageCircle size={32} className="mb-2" />
                  <span className="font-black text-sm">COMMUNICATION</span>
                  <span className="text-2xl font-black">{result.id[0]}</span>
                </div>
                <div className="bg-white p-6 neo-border neo-shadow-sm flex flex-col items-center text-center">
                  <Lightbulb size={32} className="mb-2" />
                  <span className="font-black text-sm">THINKING</span>
                  <span className="text-2xl font-black">{result.id[1]}</span>
                </div>
                <div className="bg-white p-6 neo-border neo-shadow-sm flex flex-col items-center text-center">
                  <Ghost size={32} className="mb-2" />
                  <span className="font-black text-sm">NATURE</span>
                  <span className="text-2xl font-black">{result.id[2]}</span>
                </div>
                <div className="bg-white p-6 neo-border neo-shadow-sm flex flex-col items-center text-center">
                  <Zap size={32} className="mb-2" />
                  <span className="font-black text-sm">ACTION</span>
                  <span className="text-2xl font-black">{result.id[3]}</span>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {step === 'types' && (
          <motion.div
            key="types"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-[#CB6CE6] p-6 flex flex-col items-center"
          >
            <div className="max-w-6xl w-full">
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">16 TYPES</h2>
                <button 
                  onClick={() => setStep('landing')}
                  className="p-4 bg-black text-white neo-border neo-shadow hover:bg-zinc-800 transition-colors"
                >
                  <X size={32} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.values(TYPE_RESULTS).map((type) => (
                  <motion.div
                    key={type.id}
                    whileHover={{ y: -5, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setResult(type);
                      setIsViewingOnly(true);
                      setStep('result');
                    }}
                    className="bg-white neo-border neo-shadow p-6 flex flex-col cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-black text-white px-3 py-1 font-black text-sm">{type.id}</span>
                      <div className="w-4 h-4 rounded-full neo-border-sm" style={{ backgroundColor: type.color }}></div>
                    </div>
                    <h3 className="text-xl font-black mb-2 leading-tight group-hover:text-[#CB6CE6] transition-colors">{type.name}</h3>
                    <p className="text-xs font-bold opacity-60 mb-4">{type.title}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-16 text-center">
                <button 
                  onClick={() => setStep('landing')}
                  className="px-12 py-6 bg-[#FFDE59] text-black font-black text-2xl neo-border neo-shadow hover:bg-[#FFBD59] transition-colors"
                >
                  戻る
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
