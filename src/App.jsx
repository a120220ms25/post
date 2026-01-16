import React, { useState, useEffect } from 'react';

const LexingtonExample = {
  title: "Lexington Candy Shop",
  content: "Lexington Candy Shop is a classic New York City luncheonette that has been serving customers since 1925. Located on the Upper East Side, it's famous for its vintage atmosphere, old-fashioned soda fountain, and legendary burgers. It's a place where time seems to stand still, offering a nostalgic glimpse into mid-century Manhattan dining.",
  results: {
    seo: {
      titles: [
        "紐約必吃！Lexington Candy Shop：走進 1925 年的復古蘇打噴泉時光",
        "上東區傳奇美食：Lexington Candy Shop 經典漢堡與奶昔完整食記",
        "穿越時空的美味！Lexington Candy Shop 紐約最老牌午餐店推薦"
      ],
      keywords: ["紐約美食", "上東區餐廳", "Lexington Candy Shop", "紐約復古餐廳", "紐約旅遊", "經典漢堡", "蘇打噴泉"]
    },
    affiliate: [
      {
        timing: "提到店內復古裝潢與拍照氛圍時",
        text: "去這種復古餐廳拍照，手機電量真的掉超快！我這次帶了這顆輕便的行動電源，插著就能拍，完全不用擔心斷電，推薦給愛拍照的朋友：[連結]"
      },
      {
        timing: "描述在紐約街頭漫步尋找這家店時",
        text: "紐約上東區真的很好逛，但走久了腳還是會痠。這次穿了這雙支撐力超好的走路鞋，走一整天都沒問題，真心覺得出國必備：[連結]"
      },
      {
        timing: "分享點餐心得與漢堡美味時",
        text: "如果你也跟我一樣是漢堡控，這家的經典口味絕對不能錯過！對了，如果你想在家也做出類似的風味，這款美式漢堡醬料組超道地：[連結]"
      }
    ],
    faq: [
      {
        q: "Lexington Candy Shop 有低消嗎？",
        a: "是的，店內通常有基本的低消限制，建議點一份主餐或經典的蘇打飲品來體驗喔！"
      },
      {
        q: "這家店可以預約嗎？",
        a: "Lexington Candy Shop 目前不提供預約服務，採現場候位，建議避開尖峰用餐時段以減少等待時間。"
      },
      {
        q: "推薦必點的餐點有哪些？",
        a: "除了經典漢堡，他們的<b>手工攪拌奶昔</b>和<b>古法可樂</b>是絕對不能錯過的招牌！"
      }
    ]
  }
};

function App() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('seo');

  const handleAnalyze = () => {
    setIsLoading(true);
    setResults(null);

    // 模擬分析過程
    setTimeout(() => {
      setIsLoading(false);
      setResults(LexingtonExample.results);
    }, 2000);
  };

  const loadExample = () => {
    setInput(LexingtonExample.content);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            SEO 優化助手
          </h1>
          <p className="text-slate-600 text-lg">
            貼上文章內容，一鍵生成吸睛標題、聯盟行銷建議與 FAQ。
          </p>
        </header>

        {/* Input Section */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 mb-8 border border-slate-100">
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              文章網址或內容
            </label>
            <textarea
              className="w-full h-40 p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none bg-slate-50"
              placeholder="請貼上文章內容或網址..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <button
              onClick={handleAnalyze}
              disabled={isLoading || !input}
              className={`flex-1 py-4 px-8 rounded-2xl font-bold text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 ${isLoading || !input ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-200'
                }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  分析中...
                </>
              ) : (
                '開始分析並生成優化建議'
              )}
            </button>
            <button
              onClick={loadExample}
              className="py-4 px-8 rounded-2xl font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-all"
            >
              載入範例 (Lexington Candy Shop)
            </button>
          </div>
        </div>

        {/* Results Section */}
        {results && (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Tabs Header */}
            <div className="flex border-b border-slate-100 bg-slate-50/50">
              {[
                { id: 'seo', label: 'SEO 標題與關鍵字' },
                { id: 'affiliate', label: '聯盟行銷植入建議' },
                { id: 'faq', label: '互動 FAQ 產生器' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-4 px-2 text-sm md:text-base font-bold transition-all ${activeTab === tab.id
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-6 md:p-8">
              {activeTab === 'seo' && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <span className="w-2 h-6 bg-blue-500 rounded-full"></span>
                      建議標題
                    </h3>
                    <div className="space-y-3">
                      {results.seo.titles.map((title, i) => (
                        <div key={i} className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-blue-900 font-medium hover:bg-blue-100 transition-colors cursor-pointer group flex justify-between items-center">
                          <span>{title}</span>
                          <span className="text-xs bg-blue-200 text-blue-700 px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">複製</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                      關鍵字標籤
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {results.seo.keywords.map((kw, i) => (
                        <span key={i} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-semibold border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 transition-all cursor-default">
                          # {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'affiliate' && (
                <div className="space-y-6">
                  {results.affiliate.map((item, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
                        <svg className="w-12 h-12 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 15.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM16.343 14.243a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414-1.414l-.707-.707z"></path></svg>
                      </div>
                      <div className="mb-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
                          痛點時機：{item.timing}
                        </span>
                      </div>
                      <p className="text-slate-800 leading-relaxed italic">
                        「{item.text}」
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'faq' && (
                <div className="space-y-4">
                  {results.faq.map((item, i) => (
                    <div key={i} className="border border-slate-100 rounded-2xl overflow-hidden">
                      <div className="p-4 bg-slate-50 font-bold text-slate-800 flex items-start gap-3">
                        <span className="text-blue-600">Q.</span>
                        {item.q}
                      </div>
                      <div className="p-4 text-slate-600 border-t border-slate-100 flex items-start gap-3">
                        <span className="text-emerald-600 font-bold">A.</span>
                        <div dangerouslySetInnerHTML={{ __html: item.a }} />
                      </div>
                    </div>
                  ))}
                  <div className="mt-8 p-4 bg-slate-900 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-slate-400">HTML 程式碼 (可直接貼上)</span>
                      <button className="text-xs text-blue-400 hover:text-blue-300">複製全部</button>
                    </div>
                    <pre className="text-[10px] md:text-xs text-slate-300 overflow-x-auto font-mono p-2">
                      {`<div class="faq-section">
${results.faq.map(item => `  <div class="faq-item">
    <h3>${item.q}</h3>
    <p>${item.a}</p>
  </div>`).join('\n')}
</div>`}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
