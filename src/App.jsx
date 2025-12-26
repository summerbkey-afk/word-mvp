import { useState, useEffect, useRef } from 'react'
import { useNavigate, Routes, Route, Navigate } from 'react-router-dom'
import LearnPage from './pages/LearnPage'
import SpellPage from './pages/SpellPage'
import SummaryPage from './pages/SummaryPage'
import Copy2Page from './pages/Copy2Page'
import SetupPage from './pages/SetupPage'
import FinalWritePage from "./pages/FinalWritePage.jsx";
import { parseCSV } from './lib/csv'

function App() {
  // 新增：处理SummaryPage传回的错词
  const handleSummaryWrong = (wrongList) => {
    setWrongWords(wrongList);
    setActiveWords(wrongList);
    setIdx(0);
    setRoundNumber(prev => prev + 1);
    // 进入下一轮学习
    navigate('/learn');
  };
  // DEV 快捷测试
  const devGoSummary = () => {
    navigate('/summary');
  };
  const devMakeWrongAndGoSummary = () => {
    const wrong = activeWords.slice(0, 3);
    setWrongWords(wrong);
    navigate('/summary');
  };
  const devStartRound2 = () => {
    setActiveWords(wrongWords);
    setIdx(0);
    setWrongWords([]);
    setRoundNumber(r => r + 1);
    navigate('/learn');
  };
  const roundWrongRef = useRef([]);
  const [baseWords, setBaseWords] = useState([]);
  const [activeWords, setActiveWords] = useState([]);
  const [idx, setIdx] = useState(0);
  const [wrongWords, setWrongWords] = useState([]);
  const [roundNumber, setRoundNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // 自动识别 /public/data/ 下所有 csv 文件
    const files = ["words.csv", "Think1.csv"];
    const base = import.meta.env.BASE_URL || '/';
    Promise.all(files.map(file =>
      fetch(`${base}data/${file}`)
        .then(res => res.ok ? res.text() : null)
        .then(text => {
          if (!text) return [];
          const rows = parseCSV(text);
          console.log('CSV rows:', rows, file, text.slice(0, 200));
          if (!rows.length) return [];
          // 字段名全部小写+trim，兼容不同教材表头
          const normalizeKey = k => (k || '').toLowerCase().replace(/\s+/g, ' ').trim();
          const bookName = file.toLowerCase().includes("think1") ? "THINK 1" : "THINK STARTER";
          return rows.map(row => {
            // 构造一个小写key的row
            const normRow = {};
            Object.keys(row).forEach(k => {
              normRow[normalizeKey(k)] = row[k];
            });
            const term = normRow["english word"] || normRow["term"] || normRow["word"] || normRow["headword"] || normRow["english"] || normRow["en"] || "";
            const meaning_zh = normRow["chinese meaning"] || normRow["meaning_zh"] || normRow["meaning"] || normRow["translation"] || normRow["zh"] || normRow["cn"] || "";
            const sentence_en = normRow["example sentence"] || normRow["sentence_en"] || normRow["example_en"] || "";
            const unit = normRow["unit"] || "";
            const book = normRow["book"] || normRow["教材"] || normRow["book"] || normRow["教材名"] || bookName;
            return { term, meaning_zh, sentence_en, unit, book };
          }).filter(row => row.term);
        })
    )).then(allWords => {
      const merged = allWords.flat();
      if (!merged.length) {
        setError('No valid words found in any CSV');
        setLoading(false);
        return;
      }
      setBaseWords(merged);
      setActiveWords(merged);
      setLoading(false);
    }).catch(err => {
      setError('Failed to load CSV');
      setLoading(false);
    });
  }, []);

  const handleSpellSubmit = (userInput) => {
    const current = activeWords[idx];
    const isCorrect = userInput === current.term.toLowerCase();
    if (!isCorrect) {
      if (!roundWrongRef.current.some(x => x.term === current.term)) {
        roundWrongRef.current.push(current);
      }
    }
    const next = idx + 1;
    if (next >= activeWords.length) {
      setWrongWords(roundWrongRef.current);
      roundWrongRef.current = [];
      navigate('/summary');
    } else {
      setIdx(next);
      navigate('/learn');
    }
  };

  const handleRestart = () => {
    setActiveWords(wrongWords);
    setWrongWords([]);
    setIdx(0);
    setRoundNumber(prev => prev + 1);
    navigate('/learn');
  };

  const handleFullRestart = () => {
    setActiveWords(baseWords);
    setWrongWords([]);
    setIdx(0);
    setRoundNumber(1);
    navigate('/learn');
  };


  const [studentNameZh, setStudentNameZh] = useState("");
  const [studentNameEn, setStudentNameEn] = useState("");
  const [selectedBook, setSelectedBook] = useState("");

  const handleStart = (nameZh, nameEn, book, unit) => {
    setStudentNameZh(nameZh);
    setStudentNameEn(nameEn);
    setSelectedBook(book);

    const pickedBook = (book || "").trim();
    const pickedUnit = (unit || "").trim();
    const todayList = baseWords.filter(w => ((w.book || "THINK STARTER") === pickedBook) && ((w.unit || "").trim() === pickedUnit));

    setActiveWords(todayList);
    setIdx(0);
    setWrongWords([]);
    setRoundNumber(1);

    // 给 Summary/FinalWrite 兜底用（可选，但建议保留）
    window.session = window.session || {};
    window.session.wordsToday = todayList;
    window.session.selectedUnit = pickedUnit;
    window.session.selectedBook = pickedBook;
    window.session.studentNameZh = nameZh;
    window.session.studentNameEn = nameEn;

    navigate('/learn');
  };


  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', marginTop: 40 }}>{error}</div>;

  const currentWord = activeWords[idx];

  return (
    <Routes>
      <Route path="/" element={<SetupPage baseWords={baseWords} onStart={handleStart} selectedBook={selectedBook} setSelectedBook={setSelectedBook} />} />
      <Route path="/learn" element={<LearnPage word={currentWord} studentNameZh={studentNameZh} studentNameEn={studentNameEn} wordsToday={activeWords} />} />
      <Route path="/copy2" element={<Copy2Page word={currentWord} studentNameZh={studentNameZh} studentNameEn={studentNameEn} wordsToday={activeWords} />} />
      <Route path="/spell" element={<SpellPage word={currentWord} studentNameZh={studentNameZh} studentNameEn={studentNameEn} wordsToday={activeWords} onSubmit={handleSpellSubmit} />} />
      <Route
        path="/summary"
        element={
          <SummaryPage
            roundNumber={roundNumber}
            wrongWords={wrongWords}
            activeWordsLength={activeWords.length}
            onRestart={handleRestart}
            onFullRestart={handleFullRestart}
            wordsToday={activeWords}
            studentNameZh={studentNameZh}
            studentNameEn={studentNameEn}
            onSummaryWrongWords={handleSummaryWrong}
          />
        }
      />
      <Route path="/final-write" element={<FinalWritePage activeWords={activeWords} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App
