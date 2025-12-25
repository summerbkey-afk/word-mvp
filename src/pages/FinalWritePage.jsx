import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* 统一对比用 */
function normalize(str) {
  return (str || "").trim().toLowerCase();
}

export default function FinalWritePage() {
  const navigate = useNavigate();

  /* ===== 只从 session 里拿今天的单词（最稳定） ===== */
  const todayWords =
    (window.session &&
      Array.isArray(window.session.wordsToday) &&
      window.session.wordsToday) ||
    [];

  /* ===== 兜底：没有数据 ===== */
  if (!todayWords || todayWords.length === 0) {
    return (
      <div style={styles.center}>
        <div style={styles.bigText}>没有找到今日单词</div>
        <button style={styles.btn} onClick={() => navigate("/")}>
          返回首页
        </button>
      </div>
    );
  }

  const [inputs, setInputs] = useState(todayWords.map(() => ""));
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState([]);

  const handleChange = (i, val) => {
    const copy = [...inputs];
    copy[i] = val;
    setInputs(copy);
  };

  const handleCheck = () => {
    const res = todayWords.map((item, i) => {
      const answer =
        item.term ||
        item.word ||
        item.english ||
        item["English Word"] ||
        "";
      return normalize(inputs[i]) === normalize(answer);
    });
    setResults(res);
    setChecked(true);
  };

  const allCorrect = checked && results.every(Boolean);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>一起复习一次吧</h1>

      <div style={{ width: "100%", maxWidth: 900 }}>
        {todayWords.map((item, i) => {
          const chinese =
            item.meaning ||
            item.chinese ||
            item["Chinese Meaning"] ||
            "（中文缺失）";

          return (
            <div key={i} style={styles.row}>
              <div style={styles.cn}>{chinese}</div>

              <input
                value={inputs[i]}
                onChange={(e) => handleChange(i, e.target.value)}
                style={{
                  ...styles.input,
                  border:
                    checked && !results[i]
                      ? "2px solid #ff4d4f"
                      : "2px solid #ccc",
                }}
                disabled={allCorrect}
              />

              {checked && (
                <div style={styles.icon}>
                  {results[i] ? "✅" : "❌"}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!allCorrect && (
        <button style={styles.btn} onClick={handleCheck}>
          提交检查
        </button>
      )}

      {allCorrect && (
        <>
          <div style={styles.success}>
            太棒了！全部复习正确！<br />
            Amazing! You got them all right!
          </div>
          <button style={styles.btn} onClick={() => navigate("/")}>
            返回首页 / Restart
          </button>
        </>
      )}
    </div>
  );
}

/* ===== 样式 ===== */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "inherit",
  },
  center: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 54,
    fontWeight: 800,
    marginBottom: 40,
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  cn: {
    minWidth: 220,
    textAlign: "right",
    fontSize: 32,
    marginRight: 24,
  },
  input: {
    width: 320,
    fontSize: 32,
    padding: "12px 16px",
    borderRadius: 8,
    textAlign: "center",
  },
  icon: {
    fontSize: 28,
    marginLeft: 16,
  },
  btn: {
    fontSize: 26,
    padding: "16px 36px",
    borderRadius: 10,
    fontWeight: 700,
    marginTop: 32,
    cursor: "pointer",
  },
  success: {
    fontSize: 30,
    lineHeight: 1.6,
    marginTop: 36,
    marginBottom: 24,
    textAlign: "center",
  },
  bigText: {
    fontSize: 36,
    fontWeight: 700,
    marginBottom: 24,
  },
};
