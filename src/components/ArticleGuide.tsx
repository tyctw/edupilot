import React from 'react';
import { GraduationCap, AlertCircle, TrendingUp, Sparkles, BookOpen, Wrench, GitMerge, Award, Target } from 'lucide-react';

export default function ArticleGuide() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 border border-orange-200 text-orange-700 font-bold text-xs uppercase tracking-widest shadow-sm">
          <Sparkles size={14} /> 最新發布指南
        </div>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight leading-[1.15]">
          會考落幕的十字路口：<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">高中、高職、五專到底怎麼選？</span>
        </h2>
        <div className="flex items-center justify-center gap-4 mt-6 text-slate-500 font-medium text-sm md:text-base">
          <span className="flex items-center gap-1.5"><BookOpen size={16} /> 閱讀時間：約 5 分鐘</span>
        </div>
      </div>

      <article className="glass-panel rounded-[2.5rem] p-8 md:p-14 text-slate-700 leading-loose space-y-16 relative overflow-hidden shadow-2xl shadow-indigo-500/5">
        {/* 背景光暈裝飾 */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-200/20 blur-3xl rounded-full -z-10 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-rose-200/20 blur-3xl rounded-full -z-10 -translate-x-1/3 translate-y-1/3" />

        <section className="space-y-8 max-w-3xl mx-auto relative z-10">
          <div className="bg-gradient-to-r from-indigo-50 to-white p-8 rounded-3xl border-l-4 border-indigo-500 shadow-sm">
            <p className="text-2xl font-bold text-indigo-900 leading-relaxed">
              恭喜各位國三生，終於撐過了漫長而煎熬的國中教育會考！ 🎉
            </p>
          </div>
          <p className="text-lg font-medium text-slate-600 leading-loose px-2">
            放下課本、對完答案，無論成績是否完全符合預期，你都已經完成了一個重要的里程碑。然而，短暫的放鬆之後，馬上要面對的就是人生中第一個重大選擇：「我到底要讀什麼學校？」這篇文章將帶你深度剖析各項升學管道，破除常見迷思，並帶領你梳理內心的聲音。
          </p>
        </section>

        <section className="space-y-10 max-w-3xl mx-auto relative z-10">
          <div className="flex items-center gap-4 border-b-2 border-indigo-100/50 pb-6">
            <div className="bg-indigo-100 text-indigo-600 p-3 rounded-2xl shadow-inner">
              <GraduationCap className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-slate-800">一、四大升學管道深度解析</h3>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-white/80 p-8 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 group flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800">普通型高中</h4>
              </div>
              <p className="text-base font-medium text-slate-600 leading-relaxed flex-1">高中三年的學習科目與國中非常相似，包含國英數物化史地等，但深度和廣度大幅增加。目標非常明確，即是為了「大學學測與分科測驗」做準備。適合不排斥學科研讀、未來想進一般大學深造的學生。</p>
            </div>
            
            <div className="bg-white/80 p-8 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all duration-300 group flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Wrench className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800">技術型高中</h4>
              </div>
              <p className="text-base font-medium text-slate-600 leading-relaxed flex-1">高職將課程分為十五大「專業群科」。除共同科目外，很大比例時間在實習工場動手操作。優勢在於提早探索職業興趣，畢業後可直接就業或考取科技大學，適合重視實作想擁有一技之長的學生。</p>
            </div>

            <div className="bg-white/80 p-8 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1 transition-all duration-300 group flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-amber-100 text-amber-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <GitMerge className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800">綜合型高中</h4>
              </div>
              <p className="text-base font-medium text-slate-600 leading-relaxed flex-1">若不知道自己適合讀書還是動手做，綜高提供了一年的絕佳緩衝期。高一同時接觸學科及職業試探課程；高二再依興趣選擇「學術學程」（偏高中）或「專門學程」（偏高職）。</p>
            </div>

            <div className="bg-white/80 p-8 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:shadow-rose-500/10 hover:-translate-y-1 transition-all duration-300 group flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-rose-100 text-rose-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800">五專</h4>
              </div>
              <p className="text-base font-medium text-slate-600 leading-relaxed flex-1">結合高職三年與二專兩年，中途不需再經歷大型升學考試。重視專業技術與考照（如護理、餐廚、外語等），畢業取得「副學士」學位。適合目標明確、不想再被無止盡測驗綑綁的學生。</p>
            </div>
          </div>
        </section>

        <section className="space-y-10 max-w-3xl mx-auto relative z-10">
          <div className="flex items-center gap-4 border-b-2 border-indigo-100/50 pb-6">
            <div className="bg-rose-100 text-rose-600 p-3 rounded-2xl shadow-inner">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-slate-800">二、破除迷思：選高中一定比較好？</h3>
          </div>
          
          <p className="text-xl font-bold text-slate-700 px-2 leading-relaxed">
            許多家長與學生常有一種迷思：「成績好就該讀高中，成績不好才去讀高職或五專。」這是一個需要被修正的觀念。
          </p>
          
          <div className="bg-gradient-to-br from-indigo-50/80 to-purple-50/80 p-10 rounded-[2rem] border border-indigo-100/50 relative overflow-hidden shadow-inner">
            <div className="absolute right-0 top-0 text-indigo-900/5 font-black text-9xl -translate-y-8 translate-x-8">!</div>
            <p className="text-2xl font-black text-indigo-900 mb-6 relative z-10">
              高中與高職不是「上下階層」，<br className="hidden sm:block"/>而是「左右平行」的兩條軌道。
            </p>
            <ul className="space-y-5 text-lg font-medium text-indigo-900/80 relative z-10">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2.5 shrink-0" />
                <p>一個擁有極佳動手實作能力、熱愛組裝機器的天才，如果被硬塞進高中每天背誦文史，只會抹煞他的天賦。</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2.5 shrink-0" />
                <p>一個熱愛文學及理論基礎的學生若盲目選擇了高職的汽車科或餐飲科，也會感到無所適從。</p>
              </li>
            </ul>
          </div>
          
          <p className="text-lg font-medium text-slate-600 px-2 leading-loose">
            升學從來不是「分數決定去處」，而是「性向決定方向」。選擇能讓你發光發熱的舞台，才是最有價值的投資。沒有一條路是絕對完美的，只有相對適合自己的路。
          </p>
        </section>

        <section className="space-y-10 max-w-3xl mx-auto relative z-10">
           <div className="flex items-center gap-4 border-b-2 border-indigo-100/50 pb-6">
            <div className="bg-amber-100 text-amber-600 p-3 rounded-2xl shadow-inner">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-slate-800">三、給考生的實用決策建議</h3>
          </div>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-start bg-white/50 p-6 rounded-3xl border border-white/60">
              <div className="bg-indigo-500 text-white w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-black shadow-lg shadow-indigo-500/30 text-xl">1</div>
              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">傾聽內心的聲音：我不排斥做什麼？</h4>
                <p className="text-base text-slate-600 font-medium leading-relaxed">尋找興趣有時很難，不妨反問自己：「我不排斥做什麼事？」即使需要付出極大努力、甚至遇到挫折，你還是願意繼續探索的事情，通常就是你的性向所在。</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start bg-white/50 p-6 rounded-3xl border border-white/60">
              <div className="bg-emerald-500 text-white w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-black shadow-lg shadow-emerald-500/30 text-xl">2</div>
              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">親自踏查：別只在網路上看</h4>
                <p className="text-base text-slate-600 font-medium leading-relaxed">強烈建議參加各校舉辦的「校園體驗營」或招生說明會。實際走到學校裡，看看他們的實習工場、社團活動與校園氛圍，往往能獲得比招生物件更真實的感受。</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start bg-white/50 p-6 rounded-3xl border border-white/60">
              <div className="bg-amber-500 text-white w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-black shadow-lg shadow-amber-500/30 text-xl">3</div>
              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">親師生溝通：以理性化解衝突</h4>
                <p className="text-base text-slate-600 font-medium leading-relaxed">請準備好你蒐集到的「客觀資料」與家人討論，而不是僅用情緒反駁。同時，家長也應嘗試放下過去的名校光環，看見孩子真正的能力亮點與熱忱所在。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 p-10 md:p-14 rounded-[3rem] text-center shadow-2xl relative overflow-hidden group max-w-4xl mx-auto mt-8">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          
          <div className="relative z-10">
            <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform duration-500">
              <Sparkles className="text-yellow-300 w-10 h-10" />
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-wide">結語：勇敢選擇，為自己負責</h3>
            <p className="text-lg md:text-xl text-indigo-50/90 font-medium leading-relaxed max-w-2xl mx-auto">
              未來的路不會是一條直線，不論你選擇高中、高職還是五專，那都只是通往羅馬的眾多條道路之一。最重要的是你在這段路上，是否能保持持續學習的動力與熱忱。
              <br/><br/>
              <span className="text-white font-bold">深呼吸，與家人坐下來好好聊聊，大膽做出決定後，就勇敢地向前走吧！🚀</span>
            </p>
            
            <div className="mt-10">
              <a href="https://tyctw.github.io/spare/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-white text-indigo-700 px-8 py-4 rounded-full font-black text-lg hover:bg-slate-50 hover:scale-105 transition-all shadow-xl shadow-indigo-900/20 group ring-4 ring-indigo-400">
                <Target size={24} className="group-hover:rotate-12 transition-transform text-indigo-500" />
                立即使用我們會考落點分析
              </a>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
