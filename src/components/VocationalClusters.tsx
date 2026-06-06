import React, { useState } from 'react';
import { clustersData } from '../data';
import { Cluster } from '../types';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ExpandedCluster = ({ cluster, onClose }: { cluster: Cluster, onClose: () => void }) => {
  const [detailTab, setDetailTab] = useState<'traits'|'departments'|'future'>('traits');

  const IconName = cluster.icon.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('');
  const Icon = (LucideIcons as any)[IconName] || LucideIcons.BookOpen;

  return (
    <div className="glass-panel p-6 md:p-10 rounded-[2.5rem] relative mt-4 shadow-xl z-0 border border-white/80">
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-slate-400 hover:text-slate-800 bg-white/60 hover:bg-white backdrop-blur-md rounded-full p-2.5 transition-all shadow-sm border border-white z-10"
      >
        <LucideIcons.X size={20} className="stroke-[3]" />
      </button>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Sidebar Info */}
        <div className="w-full lg:w-1/3 shrink-0 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
          <div className="bg-indigo-500 text-white p-5 rounded-[2rem] shadow-lg shadow-indigo-500/20 ring-4 ring-white/50">
            <Icon size={48} />
          </div>
          <h3 className="text-3xl font-black text-slate-800 tracking-tight">{cluster.name}</h3>
          <p className="text-slate-600 leading-relaxed font-medium text-lg">{cluster.description}</p>
        </div>

        {/* Right Content Area */}
        <div className="w-full lg:w-2/3 space-y-6">
          {/* Internal Detail Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200/60 pb-4">
            {[
              { id: 'traits', label: '核心特質', icon: <LucideIcons.Sparkles size={16} /> },
              { id: 'departments', label: '領域科別', icon: <LucideIcons.BookOpen size={16} /> },
              { id: 'future', label: '未來發展', icon: <LucideIcons.Rocket size={16} /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setDetailTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                  detailTab === tab.id 
                    ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20' 
                    : 'bg-white/50 text-slate-600 hover:bg-white hover:text-indigo-600 border border-white'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Dynamic Content */}
          <div className="min-h-[280px]">
            <AnimatePresence mode="wait">
              {detailTab === 'traits' && (
                <motion.div key="traits" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                  <div className="bg-white/60 p-5 rounded-2xl border border-white/80">
                    <h4 className="text-sm font-bold text-indigo-700 flex items-center gap-2 mb-3"><LucideIcons.Brain size={18} /> 性向與興趣</h4>
                    <ul className="space-y-2">
                      {cluster.aptitudeTraits.map((t, i) => <li key={i} className="flex items-start gap-2 text-slate-700 font-medium"><span className="text-indigo-400 mt-0.5">•</span> {t}</li>)}
                    </ul>
                  </div>
                  <div className="bg-white/60 p-5 rounded-2xl border border-white/80">
                    <h4 className="text-sm font-bold text-emerald-700 flex items-center gap-2 mb-3"><LucideIcons.Lightbulb size={18} /> 生活經驗</h4>
                    <ul className="space-y-2">
                      {cluster.experienceTraits.map((t, i) => <li key={i} className="flex items-start gap-2 text-slate-700 font-medium"><span className="text-emerald-400 mt-0.5">•</span> {t}</li>)}
                    </ul>
                  </div>
                  <div className="bg-slate-50/80 p-5 rounded-2xl border border-white">
                    <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2 mb-2"><LucideIcons.GraduationCap size={18} /> 學習表現</h4>
                    <p className="text-slate-600 font-medium leading-relaxed">{cluster.academicTraits}</p>
                    <p className="text-slate-500 text-sm mt-2 font-medium">✨ 相關學科：{cluster.relatedSubjects}</p>
                  </div>
                </motion.div>
              )}

              {detailTab === 'departments' && (
                <motion.div key="departments" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cluster.departments.map(dept => (
                       <span key={dept} className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-sm font-bold">
                         {dept}
                       </span>
                    ))}
                  </div>
                  <h4 className="text-sm font-bold text-slate-600 mt-6 mb-4 border-b pb-2">主要代表科系學習目標</h4>
                  <div className="space-y-3">
                    {cluster.subDepartments.map(subDept => (
                      <div key={subDept.name} className="bg-white/60 p-4 rounded-2xl border border-white/50 hover:shadow-md transition-shadow">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <h5 className="font-black text-slate-800 text-lg">{subDept.name}</h5>
                          <div className="flex flex-wrap gap-1.5">
                            {subDept.certs.map((cert, j) => (
                              <span key={j} className="bg-amber-100/50 text-amber-800 text-[11px] font-bold px-2 py-0.5 rounded-full border border-amber-200">
                                {cert}
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-600 text-sm font-medium">{subDept.learningGoal}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {detailTab === 'future' && (
                <motion.div key="future" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                  <div className="bg-gradient-to-br from-indigo-50 to-blue-50/50 p-6 rounded-[2rem] border border-indigo-100">
                    <h4 className="text-base font-bold text-indigo-900 flex items-center gap-2 mb-3">
                       <LucideIcons.Briefcase size={20} className="text-indigo-500" /> 就業發展領域
                    </h4>
                    <p className="text-slate-700 font-semibold leading-relaxed text-lg">
                      {cluster.industries}
                    </p>
                  </div>
                  
                  <div className="bg-white/60 p-6 rounded-[2rem] border border-white/80 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5"><LucideIcons.GraduationCap size={100} /></div>
                    <h4 className="text-base font-bold text-slate-800 flex items-center gap-2 mb-3 relative z-10">
                       <LucideIcons.Library size={20} className="text-slate-500" /> 進修升學選擇
                    </h4>
                    <p className="text-slate-600 font-medium leading-relaxed relative z-10">
                      畢業後可升讀科技大學相關系所：
                      <br/>
                      <span className="text-indigo-700 font-bold mt-2 block">{cluster.furtherEducation}</span>
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function VocationalClusters() {
  const [selectedCluster, setSelectedCluster] = useState<string | null>(null);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">高職十五群科大解密</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
          技術型高中（高職）共分為15個群科，各自涵蓋不同的專業領域。點擊下方卡片，深入了解各群的學習目標、所需特質與未來出路。
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 relative z-10">
        {clustersData.map((cluster, index) => {
          const IconName = cluster.icon.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('');
          const Icon = (LucideIcons as any)[IconName] || LucideIcons.BookOpen;
          const isSelected = selectedCluster === cluster.id;
          
          return (
            <motion.button
              key={cluster.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedCluster(isSelected ? null : cluster.id)}
              className={`flex flex-col items-center justify-center p-5 rounded-[2rem] border border-white/60 backdrop-blur-md transition-all duration-300 ${
                isSelected 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/30 scale-105 z-20' 
                  : 'bg-white/60 text-slate-700 hover:bg-white hover:shadow-lg hover:-translate-y-1'
              }`}
            >
              <Icon size={32} className={`mb-3 ${isSelected ? 'text-white' : 'text-indigo-500'}`} />
              <span className="text-sm font-bold text-center tracking-wide">{cluster.name}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {selectedCluster && (
          <motion.div
            key={selectedCluster}
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            className="overflow-hidden"
          >
            {(() => {
              const cluster = clustersData.find(c => c.id === selectedCluster);
              if (!cluster) return null;
              return <ExpandedCluster cluster={cluster} onClose={() => setSelectedCluster(null)} />;
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
