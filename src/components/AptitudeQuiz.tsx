import React, { useState } from 'react';
import { quizQuestions } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react';

export default function AptitudeQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ general: 0, vocational: 0, comprehensive: 0, fiveYear: 0 });
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (points: { general: number, vocational: number, comprehensive: number, fiveYear: number }) => {
    setScores(prev => ({
      general: prev.general + points.general,
      vocational: prev.vocational + points.vocational,
      comprehensive: prev.comprehensive + points.comprehensive,
      fiveYear: prev.fiveYear + points.fiveYear,
    }));

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const getResult = () => {
    const maxScore = Math.max(scores.general, scores.vocational, scores.comprehensive, scores.fiveYear);
    
    let result = '';
    let description = '';
    let colorClass = '';

    if (maxScore === scores.general) {
      result = '普通型高中 (高中)';
      description = '您的性格與學習傾向非常適合以學術探究為主的普通高中。您喜歡吸收知識、理解背後的原理，也能適應紙筆測驗。未來適合朝一般大學各領域學系發展。';
      colorClass = 'bg-indigo-50 border-indigo-200 text-indigo-900';
    } else if (maxScore === scores.vocational) {
      result = '技術型高中 (高職)';
      description = '您是一位實踐家！喜歡動手操作、重視解決實際問題，非常適合高職的學習環境。透過專業科目的實習、取得技術證照，未來不論是升科大或直接就業都極具競爭力。';
      colorClass = 'bg-emerald-50 border-emerald-200 text-emerald-900';
    } else if (maxScore === scores.fiveYear) {
      result = '五專 (五年制專科學校)';
      description = '您似乎已經對未來的方向有點頭緒，且比起頻繁的升學考試，您更傾向在穩定的環境中學得一技之長。五專強調實務應用，畢業後即擁有副學士學位，是快速銜接職場的好選擇。';
      colorClass = 'bg-rose-50 border-rose-200 text-rose-900';
    } else {
      result = '綜合型高中 (綜高) 或 仍需探索';
      description = '您的興趣較為廣泛，或者對於未來的方向還處於摸索階段。綜合高中提供了一年的緩衝期，讓您在接觸各種課程後，高二再決定要走學術(高中)還是專門(高職)路線，是個保有彈性的好選擇。';
      colorClass = 'bg-amber-50 border-amber-200 text-amber-900';
    }

    return { result, description, colorClass };
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({ general: 0, vocational: 0, comprehensive: 0, fiveYear: 0 });
    setIsFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">3分鐘適性小測驗</h2>
        <p className="text-slate-600 text-lg">
          不確定自己適合哪一條路嗎？透過幾個簡單的問題，初步了解你的學習傾向與適合的升學進路。
          <br className="hidden sm:block"/>
          <span className="text-sm font-bold text-indigo-600 mt-2 inline-block">✨ 測驗結果僅供參考，最重要的還是你內心的熱忱呦！</span>
        </p>
      </div>

      <div className="glass-panel rounded-[2.5rem] p-8 md:p-12 min-h-[450px] flex flex-col relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200/30 blur-3xl rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-200/30 blur-3xl rounded-full -z-10" />
        
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="flex-1 flex flex-col z-10"
            >
              <div className="mb-10">
                <div className="flex justify-between text-sm font-bold text-slate-400 mb-4 tracking-widest uppercase">
                  <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
                  <span className="text-indigo-500">{Math.round(((currentQuestion) / quizQuestions.length) * 100)}% 完成</span>
                </div>
                <div className="w-full bg-white/50 backdrop-blur-sm rounded-full h-3 border border-white/60 overflow-hidden shadow-inner">
                  <motion.div 
                    initial={{ width: `${((currentQuestion) / quizQuestions.length) * 100}%` }}
                    animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                    className="bg-indigo-500 h-full rounded-full"
                  />
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 leading-snug mb-10 text-center">
                {quizQuestions[currentQuestion].text}
              </h3>

              <div className="space-y-4 mt-auto max-w-2xl mx-auto w-full">
                {quizQuestions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.points)}
                    className="w-full text-left p-5 md:p-6 rounded-2xl bg-white/60 border border-white/80 hover:bg-white hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-0.5 transition-all duration-300 group flex items-center justify-between"
                  >
                    <span className="text-slate-700 group-hover:text-indigo-900 font-semibold text-lg">{option.text}</span>
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      <ArrowRight size={20} className="text-indigo-600" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-8 z-10 py-4"
            >
              <div className="bg-emerald-500 text-white p-5 rounded-[2rem] mb-2 shadow-lg shadow-emerald-500/20 ring-4 ring-white/50 animate-bounce">
                <CheckCircle2 size={48} />
              </div>
              
              <h3 className="text-xl font-bold text-slate-500 tracking-widest uppercase">測驗結果分析：您可能比較適合</h3>
              
              <div className={`p-8 md:p-10 rounded-[2rem] border bg-white/70 backdrop-blur-md shadow-xl w-full max-w-2xl ${getResult().colorClass}`}>
                <h2 className="text-4xl font-black mb-6">{getResult().result}</h2>
                <p className="text-lg leading-relaxed font-medium opacity-90">{getResult().description}</p>
              </div>

              <button
                onClick={resetQuiz}
                className="mt-8 flex items-center gap-3 px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-full font-bold hover:bg-slate-50 hover:shadow-md transition-all group"
              >
                <RotateCcw size={20} className="group-hover:-rotate-180 transition-transform duration-500" />
                重新檢測
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
