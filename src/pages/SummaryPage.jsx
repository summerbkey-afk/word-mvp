import React, { useMemo, useState } from "react";

function normalize(s) {
  return (s || "").trim().toLowerCase();
}

export default function SummaryPage({
  roundNumber,
  wrongWords,
  activeWordsLength,
  onRestart,
  onFullRestart,
  wordsToday = [],
  onSummaryWrongWords,
}) {
  // 以“本次Unit全部词”为准；如果没传，就兜底用 window.session.wordsToday
  const list = useMemo(() => {
    if (Array.isArray(wordsToday) && wordsToday.length > 0) return wordsToday;
    if (window.session && Array.isArray(window.session.wordsToday)) return window.session.wordsToday;
    return [];
  }, [wordsToday]);

  // 仍保留你原来的“轮次小结”统计（不影响）
  const correctCount = activeWordsLength - wrongWords.length;
  const wrongCount = wrongWords.length;

  const [inputs, setInputs] = useState(() => list.map(() => ""));
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState([]);

  const handleInput = (idx, val) => {
    const next = [...inputs];
    next[idx] = val;
    setInputs(next);
  };

  const handleCheck = () => {
    const res = list.map((item, i) => {
      const target = item.term || item.english || item.word || item.englishWord || item["English Word"] || "";
      if (!target) return false;
      return normalize(inputs[i]) === normalize(target);
    });
    setResults(res);
    setChecked(true);
  };

  const allCorrect = checked && results.length === list.length && results.every(Boolean);

  // 新增：收集本轮错词
  const getWrongList = () => {
    if (!checked) return [];
    return list.filter((item, i) => !results[i]);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 16px", textAlign: "center" }}>
      <div style={{ fontSize: 48, fontWeight: 900, marginBottom: 10 }}>Unit 总复习</div>
      <div style={{ fontSize: 20, color: "#666", marginBottom: 26 }}>
        第{roundNumber}轮小结：正确 {correctCount} / 错误 {wrongCount}
      </div>

      {list.length === 0 ? (
        <div style={{ fontSize: 28, fontWeight: 700, marginTop: 60 }}>
          没有找到本次 Unit 单词（wordsToday 为空）
        </div>
      ) : (
        <>
          <div style={{ maxWidth: 980, width: "100%" }}>
            {list.map((item, idx) => {
              const zh = item.meaning_zh || item.chinese || item.zh || item["Chinese Meaning"] || item["Chinese"] || "（中文缺失）";
              const missingTarget = !(item.term || item.english || item.word || item.englishWord || item["English Word"]);

              return (
                <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 22, flexWrap: "wrap" }}>
                  <div style={{ fontSize: 28, minWidth: 260, textAlign: "right" }}>{zh}</div>

                  <input
                    value={inputs[idx]}
                    onChange={(e) => handleInput(idx, e.target.value)}
                    disabled={allCorrect}
                    placeholder={missingTarget ? "（英文缺失）" : "写英文"}
                    style={{
                      fontSize: 28,
                      width: 340,
                      padding: "12px 14px",
                      borderRadius: 10,
                      border: (checked && (!results[idx] || missingTarget)) ? "2px solid #ff4136" : "2px solid #bbb",
                      background: (checked && (!results[idx] || missingTarget)) ? "#ffeaea" : "white",
                      textAlign: "center",
                    }}
                  />

                  {checked && (
                    <div style={{ fontSize: 28, minWidth: 36 }}>
                      {results[idx] && !missingTarget ? "✅" : "❌"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!allCorrect ? (
            <button
              onClick={handleCheck}
              style={{ fontSize: 26, padding: "14px 42px", borderRadius: 12, background: "#0078d4", color: "white", border: "none", fontWeight: 800, marginTop: 10, cursor: "pointer" }}
            >
              提交检查
            </button>
          ) : (
            <div style={{ fontSize: 28, fontWeight: 800, marginTop: 18, lineHeight: 1.6 }}>
              太棒了！本单元复习全对！<br />
              Amazing! You got this unit all correct!
            </div>
          )}

          {/* 你原来的“错词再练”流程仍保留 */}
          {/* 新增：用复习页实际错词进入下一轮 */}
          {checked && getWrongList().length > 0 && onSummaryWrongWords && (
            <button
              type="button"
              onClick={() => onSummaryWrongWords(getWrongList())}
              style={{ fontSize: 22, padding: "12px 22px", marginTop: 18, borderRadius: 10, fontWeight: 700 }}
            >
              开始第 {roundNumber + 1} 轮（只练错词）
            </button>
          )}

          <button
            type="button"
            onClick={onFullRestart}
            style={{ fontSize: 20, padding: "10px 18px", marginTop: 14, borderRadius: 10, fontWeight: 700 }}
          >
            换一个 Unit / 重新开始
          </button>
        </>
      )}
    </div>
  );
}
