import React from 'react';
import { BookOpenText, GraduationCap, School, Check, Minus } from 'lucide-react';

interface AdmissionChannel {
  name: string;
  target: {
    general: boolean | string;
    vocational: boolean | string;
    comprehensive: boolean | string;
  };
  score: string[];
  portfolio: boolean;
}

const uniChannels: AdmissionChannel[] = [
  {
    name: '繁星推薦',
    target: { general: true, vocational: false, comprehensive: '學術學程' },
    score: ['學測'],
    portfolio: false,
  },
  {
    name: '申請入學',
    target: { general: true, vocational: true, comprehensive: true },
    score: ['學測'],
    portfolio: true,
  },
  {
    name: '分發入學',
    target: { general: true, vocational: true, comprehensive: true },
    score: ['學測', '分科測驗'],
    portfolio: false,
  },
];

const techChannels: AdmissionChannel[] = [
  {
    name: '四技申請入學',
    target: { general: true, vocational: false, comprehensive: true },
    score: ['學測'],
    portfolio: true,
  },
  {
    name: '甄選入學',
    target: { general: false, vocational: true, comprehensive: '專門學程' },
    score: ['統測'],
    portfolio: true,
  },
  {
    name: '聯合登記分發',
    target: { general: false, vocational: true, comprehensive: '專門學程' },
    score: ['統測'],
    portfolio: false,
  },
  {
    name: '科技繁星計畫',
    target: { general: false, vocational: true, comprehensive: '專門學程' },
    score: [],
    portfolio: false,
  },
  {
    name: '特殊選才',
    target: { general: true, vocational: true, comprehensive: true },
    score: [],
    portfolio: false,
  },
  {
    name: '技優保送',
    target: { general: true, vocational: true, comprehensive: true },
    score: [],
    portfolio: false,
  },
  {
    name: '技優甄審',
    target: { general: true, vocational: true, comprehensive: true },
    score: [],
    portfolio: true,
  },
];

const RenderCheck = ({ value }: { value: boolean | string }) => {
  if (value === true) return <Check className="text-emerald-500 w-5 h-5 mx-auto" strokeWidth={3} />;
  if (value === false) return <Minus className="text-slate-300 w-5 h-5 mx-auto" strokeWidth={3} />;
  return <span className="text-sm font-bold text-indigo-600 block text-center leading-tight">{value}</span>;
};

const AdmissionTable = ({ title, data, icon: Icon, color }: { title: string, data: AdmissionChannel[], icon: any, color: string }) => (
  <div className="bg-white border border-white/60 rounded-[2rem] p-6 md:p-10 shadow-xl shadow-indigo-500/5 mb-10 overflow-hidden">
    <div className={`flex items-center gap-4 mb-8 pb-4 border-b-2`} style={{ borderColor: `${color}40` }}>
      <div className={`p-3 rounded-2xl`} style={{ backgroundColor: `${color}15`, color: color }}>
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-3xl font-black text-slate-800">{title}</h3>
    </div>
    
    <div className="hidden lg:block overflow-x-auto pb-4">
      <table className="w-full min-w-[800px] border-collapse">
        <thead>
          <tr className="border-b-2 border-slate-100">
            <th className="py-4 px-4 text-left font-bold text-slate-500 w-[20%]">招生管道</th>
            <th className="py-4 px-4 text-center font-bold text-slate-500 w-[15%]">高中生</th>
            <th className="py-4 px-4 text-center font-bold text-slate-500 w-[15%]">高職生</th>
            <th className="py-4 px-4 text-center font-bold text-slate-500 w-[15%]">綜高生</th>
            <th className="py-4 px-4 text-left font-bold text-slate-500 w-[20%]">採計成績</th>
            <th className="py-4 px-4 text-center font-bold text-slate-500 w-[15%]">學習歷程檔案</th>
          </tr>
        </thead>
        <tbody>
          {data.map((channel, idx) => (
            <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
              <td className="py-5 px-4 font-black text-slate-800 text-lg">{channel.name}</td>
              <td className="py-5 px-4"><RenderCheck value={channel.target.general} /></td>
              <td className="py-5 px-4"><RenderCheck value={channel.target.vocational} /></td>
              <td className="py-5 px-4"><RenderCheck value={channel.target.comprehensive} /></td>
              <td className="py-5 px-4">
                {channel.score.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {channel.score.map(s => (
                      <span key={s} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-sm font-bold border border-slate-200">{s}</span>
                    ))}
                  </div>
                ) : (
                  <span className="text-slate-400 font-medium text-sm">—</span>
                )}
              </td>
              <td className="py-5 px-4 text-center">
                <RenderCheck value={channel.portfolio} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile Card View */}
    <div className="lg:hidden space-y-4">
      {data.map((channel, idx) => (
        <div key={idx} className="border border-slate-100 rounded-2xl p-5 bg-slate-50/50 shadow-sm">
          <h4 className="font-black text-xl text-slate-800 mb-4">{channel.name}</h4>
          
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">高中生</span>
              <RenderCheck value={channel.target.general} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">高職生</span>
              <RenderCheck value={channel.target.vocational} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">綜高生</span>
              <RenderCheck value={channel.target.comprehensive} />
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-500">採計成績</span>
              <div className="flex flex-wrap gap-1">
                {channel.score.length > 0 ? channel.score.map(s => (
                  <span key={s} className="bg-white text-slate-600 px-2 py-1 rounded text-xs font-bold border border-slate-200">{s}</span>
                )) : <span className="text-slate-400 text-sm">—</span>}
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-500">學習歷程檔案</span>
              <RenderCheck value={channel.portfolio} />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function FurtherEducation() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-5xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight">
          高中職未來升學進路
        </h2>
        <p className="text-slate-600 max-w-3xl mx-auto text-lg font-medium leading-relaxed">
          高中職學生透過多元的入學管道，升學至大學及四技二專（科技大學/技術學院）。以「考招分離」及「多元入學」為原則，讓學生可以依其志向、興趣、能力，選擇最適合自己的校系就讀！
        </p>
      </div>

      <div className="glass-panel p-6 md:p-12 rounded-[2.5rem] relative mt-4 shadow-xl z-0">
        <AdmissionTable title="大學入學管道" data={uniChannels} icon={GraduationCap} color="#6366f1" />
        <AdmissionTable title="四技二專入學管道" data={techChannels} icon={School} color="#f59e0b" />
        
        <div className="mt-8 bg-blue-50 p-6 md:p-8 rounded-[2rem] flex flex-col md:flex-row gap-5 text-blue-900 border border-blue-100 items-start">
          <BookOpenText className="w-8 h-8 shrink-0 md:mt-1 text-blue-600" />
          <div className="font-medium text-base md:text-lg leading-relaxed space-y-2">
            <p className="font-bold text-blue-800">💡 小知識與提醒：</p>
            <p>以上表格以<span className="bg-blue-200/50 px-2 py-0.5 rounded">應屆畢業生</span>為主，非應屆畢業生詳見各入學管道規範。</p>
            <p className="text-blue-700/80 text-sm md:text-base mt-2">本頁面對象為 108 學年起入學，於 111 學年後考試之學生。109 及 110 學年度入學考試及管道方案，請見各相關網站。</p>
          </div>
        </div>
      </div>
    </div>
  );
}
