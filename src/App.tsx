import React, { useState } from 'react';
import { Compass, Lightbulb, Map, MousePointerClick, BookOpenText, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { TabType } from './types';
import PathwaysOverview from './components/PathwaysOverview';
import VocationalClusters from './components/VocationalClusters';
import AptitudeQuiz from './components/AptitudeQuiz';
import DecisionGuide from './components/DecisionGuide';
import ArticleGuide from './components/ArticleGuide';
import FurtherEducation from './components/FurtherEducation';
import Header from './components/Header';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('article');

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'article', label: '完整指南', icon: <BookOpenText size={16} /> },
    { id: 'map', label: '升學地圖', icon: <Map size={16} /> },
    { id: 'further_education', label: '升學進路', icon: <GraduationCap size={16} /> },
    { id: 'clusters', label: '職群探索', icon: <Compass size={16} /> },
    { id: 'quiz', label: '適性小測驗', icon: <MousePointerClick size={16} /> },
    { id: 'guide', label: '決策指南', icon: <Lightbulb size={16} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans relative selection:bg-indigo-100">
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10 md:mb-14"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 shadow-sm text-indigo-600 font-bold mb-6 text-sm hover:shadow-md transition-shadow cursor-default"
          >
            <Compass size={18} className="text-indigo-500" /> 探索未來
          </motion.div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-800 tracking-tight mb-6 leading-tight">
            會考後<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">升學指南</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            為剛結束國中教育會考的你，點亮未來的每一種可能。<br className="hidden md:block" />探索不同道路，找到最適合自己的舞台。
          </p>
        </motion.div>

        {/* Sticky Tabs Navigation */}
        <div className="sticky top-20 md:top-24 z-40 flex justify-center mb-12 md:mb-16 pointer-events-none">
          <div className="bg-white/70 backdrop-blur-xl border border-white/80 rounded-full p-2 flex items-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] max-w-full overflow-x-auto no-scrollbar pointer-events-auto ring-1 ring-slate-900/5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-6 py-3 text-sm font-bold transition-colors duration-300 whitespace-nowrap outline-none ${
                  activeTab === tab.id
                    ? 'text-indigo-700'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50/50 rounded-full'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-100"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.icon}
                  {tab.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12 md:mb-20"
        >
          {activeTab === 'article' && <ArticleGuide />}
          {activeTab === 'map' && <PathwaysOverview />}
          {activeTab === 'further_education' && <FurtherEducation />}
          {activeTab === 'clusters' && <VocationalClusters />}
          {activeTab === 'quiz' && <AptitudeQuiz />}
          {activeTab === 'guide' && <DecisionGuide />}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-8 mt-auto text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-slate-500 text-sm font-medium mb-2">✨ 專為國中畢業生設計，祝各位鵬程萬里，勇敢追夢。</p>
          <p className="text-slate-400 text-xs font-medium">由 <a href="https://tyctw.github.io/spare/" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:text-indigo-600 font-bold transition-colors">TW會考落點分析</a> 團隊所屬維護</p>
        </div>
      </footer>
    </div>
  );
}
