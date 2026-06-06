import React from 'react';
import { pathwaysData } from '../data';
import * as LucideIcons from 'lucide-react';
import { motion } from 'motion/react';

const colorMaps = [
  { bg: 'bg-indigo-200', text: 'text-indigo-600', iconBg: 'bg-indigo-500', glow: 'shadow-indigo-500/10' }, 
  { bg: 'bg-emerald-200', text: 'text-emerald-600', iconBg: 'bg-emerald-500', glow: 'shadow-emerald-500/10' }, 
  { bg: 'bg-amber-200', text: 'text-amber-600', iconBg: 'bg-amber-500', glow: 'shadow-amber-500/10' },       
  { bg: 'bg-rose-200', text: 'text-rose-600', iconBg: 'bg-rose-500', glow: 'shadow-rose-500/10' }             
];

export default function PathwaysOverview() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">升學地圖總覽</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          國中畢業後，前方的道路不再只有一條。了解不同的升學進路，選擇最適合自己的發展方向。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {pathwaysData.map((pathway, index) => {
          const Icon = (LucideIcons as any)[pathway.icon.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('')] || LucideIcons.Book;
          const colors = colorMaps[index % colorMaps.length];
          
          return (
            <motion.div
              key={pathway.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
              className={`glass-panel p-8 sm:p-10 rounded-[2.5rem] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group ${colors.glow}`}
            >
              {/* Decorative blurred background blob */}
              <div className={`absolute -top-12 -right-12 w-48 h-48 blur-3xl opacity-40 rounded-full transition-transform group-hover:scale-110 duration-700 ${colors.bg}`} />

              <div className="relative z-10">
                <div className="flex items-start gap-5">
                  <div className={`${colors.iconBg} text-white p-4 rounded-2xl shadow-lg ring-4 ring-white/50`}>
                    <Icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800">{pathway.title}</h3>
                    <p className={`text-sm font-bold mt-1.5 opacity-90 ${colors.text}`}>{pathway.subtitle}</p>
                  </div>
                </div>
                
                <div className="mt-8 space-y-6">
                  <p className="text-slate-600 leading-relaxed text-base font-medium">
                    {pathway.description}
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest opacity-80">主要特色</h4>
                    <ul className="space-y-2">
                      {pathway.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                          <LucideIcons.CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className={`mt-6 rounded-2xl p-5 border border-white/60 bg-white/50 backdrop-blur-sm`}>
                    <h4 className="text-sm font-bold flex items-center gap-2 mb-2 text-slate-800">
                      <LucideIcons.UserCheck size={18} className={colors.text} />
                      適合對象
                    </h4>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">{pathway.suitableFor}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
