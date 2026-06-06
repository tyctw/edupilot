import React, { useState } from 'react';
import { Menu, X, Clock, Target, LineChart, Compass } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-[60] bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
          <a href="https://tyctw.github.io/spare/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
            <div className="bg-indigo-600 text-white p-2 rounded-xl group-hover:scale-110 transition-transform shadow-md shadow-indigo-600/20">
              <Compass size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-slate-800 text-lg md:text-xl tracking-tight leading-none group-hover:text-indigo-700 transition-colors">TW會考落點分析</span>
              <span className="text-slate-500 font-bold text-xs mt-1 leading-none">會考後升學指南</span>
            </div>
          </a>

          <button 
            onClick={() => setIsOpen(true)} 
            className="p-2.5 bg-white border border-slate-200 shadow-sm rounded-xl hover:bg-slate-50 transition-all hover:scale-105 active:scale-95 group flex items-center gap-2"
          >
            <span className="text-sm font-bold text-slate-600 hidden md:block group-hover:text-indigo-600 transition-colors">實用工具</span>
            <Menu size={20} className="text-slate-700 group-hover:text-indigo-600 transition-colors" />
          </button>
        </div>
      </header>
    
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[65] transition-opacity" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      {/* Slide Out Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white/95 backdrop-blur-xl z-[70] transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-2xl border-l border-white ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
            <h2 className="text-xl font-black text-slate-800">實用工具</h2>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-2 -mr-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X size={20} className="text-slate-500" strokeWidth={3} />
            </button>
          </div>
          
          <div className="flex flex-col gap-4">
            <a 
              href="https://tyctw.github.io/clock/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-4 p-4 rounded-[1.5rem] bg-white border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group"
            >
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Clock size={22} />
              </div>
              <span className="font-bold text-slate-700 group-hover:text-indigo-700 text-lg">會考倒數</span>
            </a>
            
            <a 
              href="https://tyctw.github.io/spare/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-4 p-4 rounded-[1.5rem] bg-white border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/50 hover:shadow-lg hover:shadow-emerald-500/10 transition-all group"
            >
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Target size={22} />
              </div>
              <span className="font-bold text-slate-700 group-hover:text-emerald-700 text-lg">會考落點分析</span>
            </a>
            
            <a 
              href="https://tyctw.github.io/shared/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-4 p-4 rounded-[1.5rem] bg-white border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50 hover:shadow-lg hover:shadow-amber-500/10 transition-all group"
            >
              <div className="p-3 bg-amber-100 text-amber-600 rounded-xl group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <LineChart size={22} />
              </div>
              <span className="font-bold text-slate-700 group-hover:text-amber-700 text-lg">會考錄取分享</span>
            </a>
          </div>

          <div className="mt-auto pt-8 pb-4 text-center">
            <p className="text-xs font-bold text-slate-400">本站為</p>
            <a href="https://tyctw.github.io/spare/" target="_blank" rel="noopener noreferrer" className="inline-block mt-1 text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-80 transition-opacity">
              TW會考落點分析
            </a>
            <p className="text-xs font-medium text-slate-400 mt-1">所屬網站專案</p>
          </div>
        </div>
      </div>
    </>
  );
}
