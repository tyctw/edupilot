import React from 'react';
import { motion } from 'motion/react';
import { Check, Info, Lightbulb, Map, Target } from 'lucide-react';

export default function DecisionGuide() {
  const steps = [
    {
      icon: <Target className="text-pink-500" size={28} />,
      bg: 'bg-pink-50',
      title: '第一步：直視內心，了解自己',
      description: '選擇的第一步永遠是自己。不要只看成績，問問自己：「我做什麼事情時最投入？」、「我不排斥學習什麼？」。',
      tips: ['回顧國中三年最喜歡的科目或活動', '做網路上免費的性向測驗', '寫下自己的優缺點與專長']
    },
    {
      icon: <Map className="text-indigo-500" size={28} />,
      bg: 'bg-indigo-50',
      title: '第二步：蒐集情報，認識職群',
      description: '打破迷思！高中不一定比較好，高職也不見得輕鬆。實際了解各校系在學什麼，未來出路為何。',
      tips: ['參加各高中的校園參觀日或體驗營', '訪問就讀該科系的學長姐', '利用教育部相關網站查詢課程地圖']
    },
    {
      icon: <Lightbulb className="text-amber-500" size={28} />,
      bg: 'bg-amber-50',
      title: '第三步：親師溝通，凝聚共識',
      description: '家長可能是你最大的阻力，也可能是你最好的助力。將你的想法與收集到的資料整理好，與家人理性討論。',
      tips: ['不要只說「我想讀XX」，提出具體理由與未來規劃', '理解家長擔憂的考量點，並試著解答', '尋求學校輔導老師協助溝通']
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">決策指南：做好決定的三部曲</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          站在人生的十字路口感到迷惘是正常的。跟著以下三個步驟，一步步釐清思緒，做出不後悔的選擇。
        </p>
      </div>

      <div className="space-y-8 relative py-4">
        {/* Vertical line connecting steps */}
        <div className="absolute left-[39px] top-10 bottom-10 w-1 bg-white/60 hidden md:block rounded-full shadow-inner"></div>

        {steps.map((step, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2, type: "spring", stiffness: 80 }}
            className="flex flex-col md:flex-row gap-8 relative z-10"
          >
            <div className="flex items-center md:items-start gap-5 md:w-20 shrink-0 pt-1">
              <div className={`w-20 h-20 rounded-[1.5rem] glass-panel flex items-center justify-center shrink-0 border-4 border-white/60 shadow-lg`}>
                <div className={`${step.bg} w-14 h-14 rounded-xl flex items-center justify-center`}>
                  {step.icon}
                </div>
              </div>
              {/* Mobile title (hide on desktop) */}
              <h3 className="text-2xl font-bold text-slate-800 md:hidden">{step.title}</h3>
            </div>
            
            <div className="glass-panel p-8 md:p-10 rounded-[2.5rem] flex-1 hover:shadow-xl hover:shadow-indigo-500/5 transition-shadow duration-300">
              {/* Desktop title */}
              <h3 className="text-2xl font-bold text-slate-800 hidden md:block mb-4">{step.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed text-lg font-medium">
                {step.description}
              </p>
              
              <div className="bg-white/50 backdrop-blur-md rounded-2xl p-6 border border-white/60">
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-4 uppercase tracking-widest opacity-80">
                  <Info size={18} className="text-indigo-500" />
                  實踐小建議
                </h4>
                <ul className="space-y-3">
                  {step.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600 font-semibold">
                      <Check size={20} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel rounded-[2.5rem] p-10 text-center border overflow-hidden relative mt-12 bg-gradient-to-br from-indigo-50/80 to-purple-50/80 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
        <div className="absolute -top-12 -left-12 w-32 h-32 blur-3xl opacity-50 bg-purple-300 rounded-full" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 blur-3xl opacity-50 bg-indigo-300 rounded-full" />
        
        <h3 className="text-2xl font-black text-indigo-900 mb-4 inline-flex items-center gap-3">
           最後的叮嚀
        </h3>
        <p className="text-indigo-800 max-w-2xl mx-auto leading-relaxed text-lg font-medium">
          無論最後選擇哪一條路，都沒有所謂的「絕對正確」。生命是一段長跑，現在的選擇只是決定接下來幾年沿途的風景。保持好奇心與學習的熱忱，才是陪你走得長遠的關鍵。
          <br/><br/>
          <strong className="font-extrabold text-indigo-900 text-xl block mt-2">恭喜你完成會考，勇敢邁向下一段旅程吧！ 🚀</strong>
        </p>
      </div>
    </div>
  );
}
