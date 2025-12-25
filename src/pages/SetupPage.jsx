import React, { useMemo, useState, useEffect } from 'react';
export default function SetupPage({ baseWords, onStart, selectedBook, setSelectedBook }) {
  // 教材列表
  const bookList = useMemo(() => {
    const books = Array.from(new Set(baseWords.map(w => (w.book || "THINK STARTER").trim())));
    return books;
  }, [baseWords]);

  // 当前教材下的Unit列表
  const unitList = useMemo(() => {
    const units = Array.from(new Set(baseWords.filter(w => (w.book || "THINK STARTER") === (selectedBook || bookList[0])).map(w => (w.unit || "").trim()).filter(Boolean)));
    return units.sort((a, b) => {
      const na = parseInt((a.match(/\d+/) || [0])[0], 10);
      const nb = parseInt((b.match(/\d+/) || [0])[0], 10);
      return na - nb;
    });
  }, [baseWords, selectedBook, bookList]);

  const [studentNameZh, setStudentNameZh] = useState("");
  const [studentNameEn, setStudentNameEn] = useState("");
  const [selectedUnit, setSelectedUnit] = useState(unitList[0] || "");
  const [completedUnits, setCompletedUnits] = useState([]);

  // 查询本地存储的已完成单元（区分教材）
  useEffect(() => {
    if (studentNameZh.trim() && studentNameEn.trim() && selectedBook) {
      const key = `word-mvp-progress-${studentNameZh.trim()}-${studentNameEn.trim()}-${selectedBook}`;
      const data = localStorage.getItem(key);
      if (data) {
        try {
          const arr = JSON.parse(data);
          if (Array.isArray(arr)) setCompletedUnits(arr);
          else setCompletedUnits([]);
        } catch {
          setCompletedUnits([]);
        }
      } else {
        setCompletedUnits([]);
      }
    } else {
      setCompletedUnits([]);
    }
  }, [studentNameZh, studentNameEn, selectedBook]);

  // 教材切换时自动切换Unit
  useEffect(() => {
    setSelectedUnit(unitList[0] || "");
  }, [selectedBook, unitList]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", fontFamily: "inherit" }}>
      <div style={{ fontSize: 44, fontWeight: 800, marginBottom: 28 }}>开始今日背词</div>

      <div style={{ width: 360, maxWidth: "90vw", marginBottom: 18 }}>
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>选择教材</div>
        <select
          style={{ width: "100%", fontSize: 26, padding: 12, borderRadius: 10, border: "2px solid #bbb", textAlign: "center" }}
          value={selectedBook || bookList[0]}
          onChange={e => setSelectedBook(e.target.value)}
        >
          {bookList.map(b => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div style={{ width: 360, maxWidth: "90vw", marginBottom: 18 }}>
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>学生中文姓名</div>
        <input
          style={{ width: "100%", fontSize: 28, padding: 12, borderRadius: 10, border: "2px solid #bbb", textAlign: "center" }}
          value={studentNameZh}
          onChange={(e) => setStudentNameZh(e.target.value)}
          placeholder="请输入中文姓名"
          autoFocus
        />
      </div>

      <div style={{ width: 360, maxWidth: "90vw", marginBottom: 18 }}>
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>学生英文姓名</div>
        <input
          style={{ width: "100%", fontSize: 28, padding: 12, borderRadius: 10, border: "2px solid #bbb", textAlign: "center" }}
          value={studentNameEn}
          onChange={(e) => setStudentNameEn(e.target.value)}
          placeholder="Please enter English name"
        />
      </div>

      <div style={{ width: 360, maxWidth: "90vw", marginBottom: 34 }}>
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>选择 Unit</div>
        <select
          style={{ width: "100%", fontSize: 26, padding: 12, borderRadius: 10, border: "2px solid #bbb", textAlign: "center" }}
          value={selectedUnit}
          onChange={(e) => setSelectedUnit(e.target.value)}
        >
          {unitList.map(u => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </div>

      {completedUnits.length > 0 && (
        <div style={{ width: 360, maxWidth: "90vw", marginBottom: 18, color: '#0078d4', fontSize: 20, textAlign: 'center' }}>
          已完成单元：{completedUnits.join(', ')}
        </div>
      )}

      <button
        style={{
          fontSize: 28,
          padding: "14px 52px",
          borderRadius: 12,
          background: (studentNameZh.trim() && studentNameEn.trim() && selectedUnit && (selectedBook || bookList[0])) ? "#0078d4" : "#ccc",
          color: "white",
          border: "none",
          fontWeight: 800,
          cursor: (studentNameZh.trim() && studentNameEn.trim() && selectedUnit && (selectedBook || bookList[0])) ? "pointer" : "not-allowed",
        }}
        disabled={!studentNameZh.trim() || !studentNameEn.trim() || !selectedUnit || !(selectedBook || bookList[0])}
        onClick={() => onStart(studentNameZh.trim(), studentNameEn.trim(), selectedBook || bookList[0], selectedUnit)}
      >
        开始学习
      </button>
    </div>
  );
}
