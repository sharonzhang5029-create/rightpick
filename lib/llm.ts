// lib/llm.ts
export async function generateEvaluationComment(scores: {
  professional: number;
  communication: number;
  attitude: number;
  initiative: number;
  culturalAdaptation: number;
}) {
  const prompt = `你是一位專業的實習表現評估專家。
請根據以下分數（滿分10分）給出專業、具體的中文評語和改進建議。

分數：
- 專業技能：${scores.professional}
- 溝通與語言能力：${scores.communication}
- 工作態度與責任感：${scores.attitude}
- 主動性與學習成長：${scores.initiative}
- 文化適應力：${scores.culturalAdaptation}

請用以下格式回覆：
【綜合評語】：（一段專業評語）
【改進建議】：
1. ...
2. ...`;

  // ==================== 使用 Grok API ====================
  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROK_API_KEY}`,
    },
    body: JSON.stringify({
      model: "grok-2-1212",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 600,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Grok API Error:", data);
    return "評估失敗，請檢查 API Key 是否正確。";
  }

  return data.choices?.[0]?.message?.content || "無法生成評語，請稍後再試。";
}