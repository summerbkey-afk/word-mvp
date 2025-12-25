import React, { useState } from "react";

function normalize(s) {
  return (s || "").trim().toLowerCase();
}

export default function ReviewPage({ wordsToday = [], onRestart }) {
  const [inputs, setInputs] = useState(() => wordsToday.map(() => ""));
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState([]);

  const handleInput = (idx, val) => {
    const arr = [...inputs];
    arr[idx] = val;
    setInputs(arr);
  };

  const handleCheck = () => {
    const res = wordsToday.map((w, i) => {
      // Fallbacks for English word
      const target =
        w["English Word"] ||
        w["term"] ||
        w["word"] ||
        w["headword"] ||
        w["english"] ||
        w["en"] ||
        w.term ||
        "";
      return normalize(inputs[i]) === normalize(target);
    });
    setResults(res);
    setChecked(true);
  };

  const allCorrect = checked && results.every(Boolean);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>
      <div style={{ fontSize: 54, fontWeight: 800, marginBottom: 40, textAlign: "center" }}>一起复习一次吧</div>
      <div style={{ maxWidth: 900, width: "100%", margin: "0 auto" }}>
        {wordsToday.map((w, idx) => {
          // Fallbacks for Chinese meaning
          const meaning =
            w["Chinese Meaning"] ||
            w["meaning_zh"] ||
            w["meaning"] ||
            w["translation"] ||
            w["zh"] ||
            w["cn"] ||
            w.meaning_zh ||
            w.meaning ||
            w.translation ||
            w.zh ||
            w.cn ||
            "";
          return (
            <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32 }}>
              <div style={{ fontSize: 32, minWidth: 180, textAlign: "right", marginRight: 24 }}>{meaning}</div>
              <input
                style={{ fontSize: 32, width: 320, padding: "12px 16px", borderRadius: 8, border: "2px solid #bbb", textAlign: "center" }}
                value={inputs[idx]}
                onChange={e => handleInput(idx, e.target.value)}
                disabled={checked}
                autoFocus={idx === 0}
              />
              {checked && (
                <span style={{ fontSize: 32, marginLeft: 18 }}>
                  {results[idx] ? "✅" : "❌"}
                </span>
              )}
            </div>
          );
        })}
      </div>
      {!checked && (
        <button
          style={{ fontSize: 28, padding: "16px 36px", borderRadius: 10, background: "#0078d4", color: "white", border: "none", fontWeight: 700, marginTop: 24, cursor: "pointer" }}
          onClick={handleCheck}
        >
          提交检查
        </button>
      )}
      {allCorrect && (
        <div style={{ fontSize: 30, lineHeight: 1.6, marginTop: 36, marginBottom: 36, textAlign: "center" }}>
          太棒了！全部复习正确！<br />Amazing! You got all review words correct!
        </div>
      )}
      {allCorrect && (
        <button
          style={{ fontSize: 24, padding: "16px 28px", borderRadius: 8, fontWeight: 700 }}
          onClick={onRestart}
        >
          返回首页 / Restart
        </button>
      )}
    </div>
  );
}
