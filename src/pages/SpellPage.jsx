import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function SpellPage({ onSubmit, word, studentNameZh, studentNameEn, wordsToday }) {
  const [input, setInput] = useState('');
  const navigate = useNavigate();

  // Guard: if not initialized or word missing, redirect to setup
  useEffect(() => {
    if (!studentNameZh || !studentNameEn || !wordsToday || !Array.isArray(wordsToday) || wordsToday.length === 0 || !word) {
      navigate("/", { replace: true });
    }
  }, [studentNameZh, studentNameEn, wordsToday, word, navigate]);
  if (!studentNameZh || !studentNameEn || !wordsToday || !Array.isArray(wordsToday) || wordsToday.length === 0 || !word) return null;

  const handleSubmit = () => {
    onSubmit(input.trim().toLowerCase());
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <div style={{ fontSize: 32, marginBottom: 24 }}>拼写单词</div>
      {(() => {
        const meaning =
          word?.meaning_zh ||
          word?.meaningZh ||
          word?.zh ||
          word?.meaning ||
          word?.translation_zh ||
          word?.translation ||
          '';
        return meaning && meaning.trim() ? (
          <div style={{ fontSize: 27, marginBottom: 10 }}>中文：{meaning}</div>
        ) : null;
      })()}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          fontSize: 28,
          width: 320,
          padding: '8px 12px',
          marginBottom: 16,
          textAlign: 'center',
        }}
      />
      <button
        type="button"
        onClick={handleSubmit}
        style={{
          fontSize: 24,
          padding: '12px 28px',
        }}
      >
        提交
      </button>
    </div>
  );
}

export default SpellPage;