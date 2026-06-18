'use client';

import { useState } from 'react';
import CertificationForm from '@/components/CertificationForm';

export default function PlatformDemo() {
  const [activeTab, setActiveTab] = useState<'certification' | 'matching'>('certification');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [registerType, setRegisterType] = useState<'intern' | 'company'>('intern');
  const [isRegistered, setIsRegistered] = useState(false);

  // ==================== 智能匹配引擎 ====================
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [matchResults, setMatchResults] = useState<any[]>([]);
  const [isMatching, setIsMatching] = useState(false);

  const skillsList = ['數據分析', '社區外展', 'ESG 項目', '教學培訓', '研究報告', '多語言溝通'];

  const marketOpportunities = [
    { company: "The Nature Conservancy (TNC)", role: "Pak Nai 海洋生態實習", requiredSkills: ['社區外展', 'ESG 項目', '數據分析'], baseScore: 72 },
    { company: "Towngas", role: "ESG 及碳管理實習", requiredSkills: ['ESG 項目', '數據分析', '研究報告'], baseScore: 68 },
    { company: "RightPick Technology", role: "少數族裔 AI 平台產品實習", requiredSkills: ['數據分析', '多語言溝通', '社區外展'], baseScore: 65 },
    { company: "香港青年協會", role: "社區青年發展實習", requiredSkills: ['社區外展', '教學培訓', '多語言溝通'], baseScore: 60 },
    { company: "綠色力量", role: "環境教育及外展實習", requiredSkills: ['社區外展', 'ESG 項目', '教學培訓'], baseScore: 58 },
    { company: "香港紅十字會", role: "多元文化社區服務實習", requiredSkills: ['社區外展', '多語言溝通', '教學培訓'], baseScore: 55 },
    { company: "香港城市大學", role: "可持續發展研究助理", requiredSkills: ['數據分析', '研究報告', 'ESG 項目'], baseScore: 62 },
    { company: "ImpactHK", role: "社會企業社區項目實習", requiredSkills: ['社區外展', '多語言溝通'], baseScore: 57 },
  ];

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const runMatching = () => {
    if (selectedSkills.length === 0) {
      alert("請至少選擇一項技能！");
      return;
    }
    setIsMatching(true);
    setTimeout(() => {
      const results = marketOpportunities.map(job => {
        const matched = job.requiredSkills.filter(skill => selectedSkills.includes(skill));
        const matchCount = matched.length;
        const totalRequired = job.requiredSkills.length;
        const matchRate = matchCount / totalRequired;
        let score = job.baseScore + (matchRate * 28) + (Math.random() * 4 - 2);
        score = Math.min(Math.max(Math.round(score), 50), 98);
        let reason = matchCount === totalRequired 
          ? `完全匹配所需技能：${job.requiredSkills.join('、')}` 
          : matchCount >= 2 
            ? `高度匹配技能：${matched.join('、')}，符合度良好` 
            : "基礎條件符合，建議補充相關技能經驗";
        return { company: job.company, role: job.role, match: score, reason };
      });
      setMatchResults(results.sort((a, b) => b.match - a.match).slice(0, 5));
      setIsMatching(false);
    }, 800);
  };

  // ==================== 註冊功能 ====================
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistered(true);
    setTimeout(() => {
      setShowRegisterModal(false);
      setIsRegistered(false);
      alert("註冊成功！感謝您的註冊，我們會盡快與您聯繫。");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-x-3">
            <img src="/rightpick-logo.png" alt="RightPick Logo" className="h-9 w-auto" />
            <span className="font-semibold text-xl tracking-tight" style={{ color: '#acd6ec' }}>
              少數族裔實習評分證書招聘平台
            </span>
          </div>

          {/* 立即註冊按鈕 - 可點擊 */}
          <button 
            onClick={() => setShowRegisterModal(true)}
            className="px-5 py-2 bg-[#e11d48] hover:bg-[#f7b2b2] text-white text-sm font-medium rounded-xl transition-colors"
          >
            立即註冊
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div 
        className="border-b text-white py-16"
        style={{ background: 'linear-gradient(to right, #f58282, #45acdc)' }}
      >
        <div className="max-w-5xl mx-auto px-8 text-center">
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            少數族裔實習評分證書招聘平台
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            幫助香港少數族裔獲得實習機會、累積經驗並獲得專業能力證書
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-8 pt-8">
        <div className="flex gap-x-2 border-b mb-8">
          <button onClick={() => setActiveTab('certification')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-all ${activeTab === 'certification' ? 'border-[#e11d48] text-[#e11d48]' : 'border-transparent text-slate-500'}`}>
            AI 實習評估與證書
          </button>
          <button onClick={() => setActiveTab('matching')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-all ${activeTab === 'matching' ? 'border-[#e11d48] text-[#e11d48]' : 'border-transparent text-slate-500'}`}>
            智能實習匹配引擎
          </button>
        </div>

        {activeTab === 'certification' && (
          <div className="max-w-3xl mx-auto">
            <CertificationForm />
          </div>
        )}

        {activeTab === 'matching' && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">請選擇你的技能（可多選）</label>
                <div className="flex flex-wrap gap-2">
                  {skillsList.map(skill => (
                    <div key={skill} onClick={() => toggleSkill(skill)}
                      className={`px-4 py-1.5 text-sm rounded-full cursor-pointer border transition-all ${selectedSkills.includes(skill) ? 'bg-[#e11d48] text-white border-[#e11d48]' : 'border-slate-300'}`}>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={runMatching} disabled={isMatching}
                className="w-full h-12 bg-[#e11d48] hover:bg-[#f7b2b2] text-white font-semibold rounded-xl transition-colors">
                {isMatching ? '分析中...' : '開始智能匹配'}
              </button>
            </div>

            <div className="lg:col-span-3">
              {matchResults.length > 0 ? (
                <div className="space-y-4">
                  {matchResults.map((r, i) => (
                    <div key={i} className="bg-white border border-emerald-200 rounded-2xl p-5">
                      <div className="flex justify-between">
                        <div><div className="font-bold">{r.company}</div><div className="text-emerald-700">{r.role}</div></div>
                        <div className="text-emerald-600 font-bold text-2xl">{r.match}%</div>
                      </div>
                      <div className="mt-3 text-sm text-slate-600">{r.reason}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center border border-dashed rounded-2xl text-slate-400 p-8 text-center">
                  選擇技能後點擊「開始智能匹配」
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ==================== 註冊彈窗 ==================== */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md mx-4 p-8">
            {!isRegistered ? (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center">立即註冊</h2>

                <div className="flex gap-4 mb-6">
                  <button onClick={() => setRegisterType('intern')}
                    className={`flex-1 py-2 rounded-xl ${registerType === 'intern' ? 'bg-[#e11d48] text-white' : 'border'}`}>
                    我是實習生
                  </button>
                  <button onClick={() => setRegisterType('company')}
                    className={`flex-1 py-2 rounded-xl ${registerType === 'company' ? 'bg-[#e11d48] text-white' : 'border'}`}>
                    我是公司
                  </button>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                  <input type="text" placeholder={registerType === 'intern' ? "姓名" : "聯絡人"} className="w-full border p-3 rounded-xl" required />
                  <input type="email" placeholder="電子郵件" className="w-full border p-3 rounded-xl" required />
                  <input type="tel" placeholder="手機號碼" className="w-full border p-3 rounded-xl" required />

                  {registerType === 'company' && (
                    <input type="text" placeholder="公司名稱" className="w-full border p-3 rounded-xl" required />
                  )}

                  <button type="submit" className="w-full py-3 bg-[#e11d48] hover:bg-[#f7b2b2] text-white font-semibold rounded-xl mt-4">
                    提交註冊
                  </button>
                </form>

                <button onClick={() => setShowRegisterModal(false)} className="mt-4 w-full text-sm text-slate-500">
                  取消
                </button>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="text-green-600 text-5xl mb-4">✓</div>
                <h3 className="text-xl font-semibold">註冊成功！</h3>
                <p className="text-slate-600 mt-2">我們會盡快與您聯繫。</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}