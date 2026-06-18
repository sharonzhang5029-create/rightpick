'use client';

import { useState } from 'react';
import { generateEvaluationComment } from '@/lib/llm';

export default function CertificationForm() {
  const [scores, setScores] = useState({
    professional: 7,
    communication: 6,
    attitude: 8,
    initiative: 7,
    culturalAdaptation: 6,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const updateScore = (key: string, value: number) => {
    setScores(prev => ({ ...prev, [key]: value }));
  };

  const handleEvaluate = async () => {
    setIsLoading(true);
    try {
      const comment = await generateEvaluationComment(scores);
      setResult({
        finalScore: "8.1", // 這裡之後可以改成動態計算
        level: "良好 (B+)",
        comment: comment,
      });
    } catch (error) {
      alert("評估失敗，請檢查 API Key 或網路連線");
      console.error(error);
    }
    setIsLoading(false);
  };

  const resetForm = () => {
    setResult(null);
    setScores({
      professional: 7,
      communication: 6,
      attitude: 8,
      initiative: 7,
      culturalAdaptation: 6,
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl border shadow-sm">
      <h2 className="text-2xl font-semibold mb-6 text-center">
        AI 實習表現評估與證書生成
      </h2>

      {!result ? (
        <div className="space-y-6">
          {Object.keys(scores).map((key) => {
            const labels: any = {
              professional: '專業技能',
              communication: '溝通與語言能力',
              attitude: '工作態度與責任感',
              initiative: '主動性與學習成長',
              culturalAdaptation: '文化適應力',
            };

            return (
              <div key={key}>
                <div className="flex justify-between mb-2 text-sm font-medium">
                  <span>{labels[key]}</span>
                  <span className="font-mono text-[#e11d48]">
                    {scores[key as keyof typeof scores]}/10
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={scores[key as keyof typeof scores]}
                  onChange={(e) => updateScore(key, parseFloat(e.target.value))}
                  className="w-full accent-[#e11d48]"
                />
              </div>
            );
          })}

          <button
            onClick={handleEvaluate}
            disabled={isLoading}
            className="w-full h-12 mt-6 bg-[#e11d48] hover:bg-[#be123c] text-white font-semibold rounded-xl transition-colors"
          >
            {isLoading ? "AI 評估中，請稍候..." : "開始 AI 綜合評估並生成證書"}
          </button>
        </div>
      ) : (
        <div>
          <div className="text-center mb-8">
            <div className="text-6xl font-bold text-[#e11d48]">{result.finalScore}</div>
            <div className="text-2xl font-semibold mt-2">{result.level}</div>
          </div>

          <div className="bg-slate-50 border rounded-xl p-6 mb-6">
            <div className="font-semibold mb-3 text-lg">AI 評語</div>
            <div className="text-slate-700 whitespace-pre-line leading-relaxed">
              {result.comment}
            </div>
          </div>

          <button
            onClick={resetForm}
            className="w-full py-3 border border-slate-300 hover:bg-slate-50 rounded-xl font-medium transition-colors"
          >
            重新評估
          </button>
        </div>
      )}
    </div>
  );
}