import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Copy2Page({ word, studentNameZh, studentNameEn, wordsToday }) {
  const navigate = useNavigate();
  const [copy1, setCopy1] = useState("");
  const [copy2, setCopy2] = useState("");
  const [copy3, setCopy3] = useState("");
  const [touched1, setTouched1] = useState(false);
  const [touched2, setTouched2] = useState(false);
  const [touched3, setTouched3] = useState(false);

  useEffect(() => {
    if (!studentNameZh || !studentNameEn || !wordsToday || !Array.isArray(wordsToday) || wordsToday.length === 0 || !word) {
      navigate("/", { replace: true });
    }
  }, [studentNameZh, studentNameEn, wordsToday, word, navigate]);

  if (!studentNameZh || !studentNameEn || !wordsToday || !Array.isArray(wordsToday) || wordsToday.length === 0 || !word) return null;

  const normalize = (s) => (s || "").trim().toLowerCase();

  // Fallbacks for Chinese meaning
  const meaning_zh =
    word["Chinese Meaning"] ||
    word["中文"] ||
    word["meaning"] ||
    word["chinese"] ||
    word["释义"] ||
    word["词义"] ||
    word["意思"] ||
    word["mean"] ||
    word["definition"] ||
    word["解释"] ||
    word["desc"] ||
    word["desc1"] ||
    word["desc2"] ||
    word["desc3"] ||
    word["desc4"] ||
    word["desc5"] ||
    word["desc6"] ||
    word["desc7"] ||
    word["desc8"] ||
    word["desc9"] ||
    word["desc10"] ||
    word["meaning_zh"] ||
    "";
  // Fallbacks for English word
  const term =
    word["English Word"] ||
    word["word"] ||
    word["英文"] ||
    word["term"] ||
    word["en"] ||
    word["target"] ||
    word["词"] ||
    word["单词"] ||
    word["词语"] ||
    word["短语"] ||
    word["phrase"] ||
    word["expression"] ||
    word["vocab"] ||
    word["vocabulary"] ||
    word["entry"] ||
    word["item"] ||
    word["name"] ||
    word["title"] ||
    word["desc_en"] ||
    word["desc1_en"] ||
    word["desc2_en"] ||
    word["desc3_en"] ||
    word["desc4_en"] ||
    word["desc5_en"] ||
    word["desc6_en"] ||
    word["desc7_en"] ||
    word["desc8_en"] ||
    word["desc9_en"] ||
    word["desc10_en"] ||
    word["term"] ||
    "";

  const isCorrect1 = normalize(copy1) === normalize(term);
  const isCorrect2 = normalize(copy2) === normalize(term);
  const isCorrect3 = normalize(copy3) === normalize(term);
  const canProceed = isCorrect1 && isCorrect2 && isCorrect3;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", fontFamily: "inherit" }}>
      <div style={{ fontSize: 40, fontWeight: 700, marginBottom: 4, textAlign: "center" }}>{term}</div>
      <div style={{ fontSize: 22, color: '#888', marginBottom: 24, textAlign: 'center' }}>
        中文：{meaning_zh ? meaning_zh : '（缺失）'}
      </div>
      <div style={{ width: 320, maxWidth: "90vw", marginBottom: 24 }}>
        <label style={{ fontSize: 22, fontWeight: 500 }}>第1次抄写</label>
        <input
          style={{ width: "100%", fontSize: 28, padding: 12, marginTop: 8, borderRadius: 8, border: "2px solid #bbb", textAlign: "center" }}
          value={copy1}
          onChange={e => { setCopy1(e.target.value); setTouched1(true); }}
          onBlur={() => setTouched1(true)}
          autoFocus
        />
        {touched1 && copy1 && (
          <div style={{ fontSize: 20, marginTop: 6, color: isCorrect1 ? "#2ecc40" : "#ff4136" }}>
            {isCorrect1 ? "✅ 正确" : "❌ 再检查一下"}
          </div>
        )}
      </div>
      <div style={{ width: 320, maxWidth: "90vw", marginBottom: 24 }}>
        <label style={{ fontSize: 22, fontWeight: 500 }}>第2次抄写</label>
        <input
          style={{ width: "100%", fontSize: 28, padding: 12, marginTop: 8, borderRadius: 8, border: "2px solid #bbb", textAlign: "center" }}
          value={copy2}
          onChange={e => { setCopy2(e.target.value); setTouched2(true); }}
          onBlur={() => setTouched2(true)}
        />
        {touched2 && copy2 && (
          <div style={{ fontSize: 20, marginTop: 6, color: isCorrect2 ? "#2ecc40" : "#ff4136" }}>
            {isCorrect2 ? "✅ 正确" : "❌ 再检查一下"}
          </div>
        )}
      </div>
      <div style={{ width: 320, maxWidth: "90vw", marginBottom: 32 }}>
        <label style={{ fontSize: 22, fontWeight: 500 }}>第3次抄写</label>
        <input
          style={{ width: "100%", fontSize: 28, padding: 12, marginTop: 8, borderRadius: 8, border: "2px solid #bbb", textAlign: "center" }}
          value={copy3}
          onChange={e => { setCopy3(e.target.value); setTouched3(true); }}
          onBlur={() => setTouched3(true)}
        />
        {touched3 && copy3 && (
          <div style={{ fontSize: 20, marginTop: 6, color: isCorrect3 ? "#2ecc40" : "#ff4136" }}>
            {isCorrect3 ? "✅ 正确" : "❌ 再检查一下"}
          </div>
        )}
      </div>
      <button
        style={{ fontSize: 26, padding: "12px 40px", borderRadius: 10, background: canProceed ? "#0078d4" : "#ccc", color: "white", border: "none", fontWeight: 700, cursor: canProceed ? "pointer" : "not-allowed", marginTop: 12 }}
        disabled={!canProceed}
        onClick={() => navigate("/spell")}
      >
        进入拼写测试
      </button>
    </div>
  );
}
