import { useMemo, useState } from "react";

function StartPage({ baseWords = [], onStart }) {
  // 判断数据里有没有 Unit 字段（兼容 unit / Unit / "Unit"）
  const hasUnit = useMemo(() => {
    if (!Array.isArray(baseWords) || baseWords.length === 0) return false;
    return baseWords.some(
      (w) =>
        (typeof w?.unit === "string" && w.unit.trim()) ||
        (typeof w?.Unit === "string" && w.Unit.trim()) ||
        (typeof w?.["Unit"] === "string" && w["Unit"].trim())
    );
  }, [baseWords]);

  // 下拉选项：优先用 Unit；没有 Unit 才用 book_name
  const options = useMemo(() => {
    if (!Array.isArray(baseWords) || baseWords.length === 0) return [];

    if (hasUnit) {
      const units = baseWords
        .map((w) => (w.unit ?? w.Unit ?? w["Unit"] ?? "").toString().trim())
        .filter(Boolean);

      // 去重 + 排序（Unit 1, Unit 2...）
      const uniq = Array.from(new Set(units));
      uniq.sort((a, b) => {
        const na = parseInt((a.match(/\d+/) || [])[0] || "0", 10);
        const nb = parseInt((b.match(/\d+/) || [])[0] || "0", 10);
        if (na !== nb) return na - nb;
        return a.localeCompare(b);
      });

      return ["all", ...uniq];
    }

    const books = baseWords
      .map((w) => (w.book_name ?? "").toString().trim())
      .filter(Boolean);
    return ["all", ...Array.from(new Set(books))];
  }, [baseWords, hasUnit]);

  const [selectedGroup, setSelectedGroup] = useState("all");
  const [selectedCount, setSelectedCount] = useState(10);

  // 当 options 变化时，保证 selectedGroup 合法
  if (options.length > 0 && !options.includes(selectedGroup)) {
    setSelectedGroup("all");
  }

  if (!Array.isArray(baseWords) || baseWords.length === 0) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        Loading...
      </div>
    );
  }

  const handleCountChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (Number.isFinite(value) && value >= 1) {
      setSelectedCount(value);
    }
  };

  const handleStart = () => {
    // 关键：不改 App 的 onStart 形参名也能用——把“第1个参数”当成筛选值
    // 如果你 App 里原来是 onStart(book, count)，现在 book 实际上就是 unit（或 all）
    onStart(selectedGroup, selectedCount);
  };

  const labelTitle = hasUnit ? "选择 Unit" : "选择教材";
  const allLabel = hasUnit ? "默认（全部 Unit）" : "默认（全部单词）";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 24,
      }}
    >
      <h1 style={{ fontSize: 56, margin: "0 0 24px", fontWeight: 900 }}>今日任务</h1>

      <div style={{ marginBottom: 28 }}>
        <h3 style={{ fontSize: 28, margin: "0 0 12px" }}>{labelTitle}</h3>
        <select
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
          style={{ fontSize: 24, padding: "10px 14px", borderRadius: 8 }}
        >
          <option value="all">{allLabel}</option>
          {options
            .filter((x) => x !== "all")
            .map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
        </select>
      </div>

      <div style={{ marginBottom: 28 }}>
        <h3 style={{ fontSize: 28, margin: "0 0 12px" }}>今日背诵数量</h3>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <select
            value={selectedCount}
            onChange={(e) => setSelectedCount(parseInt(e.target.value, 10))}
            style={{ fontSize: 24, padding: "10px 14px", borderRadius: 8 }}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={30}>30</option>
          </select>

          <input
            type="number"
            min="1"
            value={selectedCount}
            onChange={handleCountChange}
            style={{ fontSize: 24, padding: "10px 14px", borderRadius: 8, width: 140 }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleStart}
        style={{
          fontSize: 28,
          padding: "14px 34px",
          borderRadius: 10,
          fontWeight: 800,
          cursor: "pointer",
        }}
      >
        开始今日任务
      </button>
    </div>
  );
}

export default StartPage;
