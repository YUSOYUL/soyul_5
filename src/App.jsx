import { useEffect, useMemo, useState } from "react";

const krw = (n) => n.toLocaleString("ko-KR");

// 아이콘(SVG)
const Pencil = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" stroke="#6aa964" />
    <path d="M14.06 6.19l1.77-1.77a1.5 1.5 0 0 1 2.12 0l1.63 1.63a1.5 1.5 0 0 1 0 2.12l-1.77 1.77-3.75-3.75z" stroke="#6aa964" />
  </svg>
);
const Trash = ({ stroke = "#c2574b" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" stroke={stroke} strokeWidth="1.6"/>
  </svg>
);

export default function App() {
  // 목록은 로컬스토리지에 저장/복원
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem("expenses");
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(items));
  }, [items]);

  const total = useMemo(() => items.reduce((s, it) => s + it.amount, 0), [items]);

  const onSubmit = (e) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!title.trim()) return alert("지출 항목을 입력하세요.");
    if (!Number.isFinite(amt) || amt <= 0) return alert("비용은 숫자여야 합니다.");

    if (editingId) {
      setItems((prev) =>
        prev.map((it) => it.id === editingId ? { ...it, title: title.trim(), amount: amt } : it)
      );
      setEditingId(null);
    } else {
      setItems((prev) => [...prev, { id: crypto.randomUUID(), title: title.trim(), amount: amt }]);
    }
    setTitle(""); setAmount("");
  };

  const onEdit = (id) => {
    const it = items.find((x) => x.id === id);
    if (!it) return;
    setTitle(it.title);
    setAmount(String(it.amount));
    setEditingId(id);
  };
  const onDelete = (id) => setItems((prev) => prev.filter((x) => x.id !== id));
  const onClear  = () => confirm("목록을 모두 삭제할까요?") && setItems([]);

  return (
    <div className="page">
      <h1 className="title">예산 계산기</h1>

      <div className="card card--flat">
        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label>지출 항목</label>
            <input
              type="text" placeholder="예: 밥먹기"
              value={title} onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="field">
            <label>비용</label>
            <input
              type="number" placeholder="예: 1200"
              value={amount} onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* 과제 스타일: 버튼 문구를 '수정'으로 고정 */}
          <button className="btn btn--green submit" type="submit">수정 ▶</button>
        </form>

        <ul className="list">
          {items.map((it) => (
            <li key={it.id} className="row">
              <div className="name">{it.title}</div>
              <div className="amount">{krw(it.amount)}</div>
              <div className="actions">
                <button className="icon-btn" title="수정" onClick={() => onEdit(it.id)}><Pencil /></button>
                <button className="icon-btn" title="삭제" onClick={() => onDelete(it.id)}><Trash /></button>
              </div>
            </li>
          ))}
        </ul>

        <div className="toolbar">
          {/* 버튼 안 아이콘은 흰색 */}
          <button className="btn btn--ghost" onClick={onClear}>
            목록 지우기 &nbsp;<Trash stroke="#fff" />
          </button>
        </div>

        {/* 총지출: 카드 바깥 오른쪽에 보이도록 absolute */}
        <div className="total">총지출:{krw(total)}원</div>
      </div>
    </div>
  );
}
