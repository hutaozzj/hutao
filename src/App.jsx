import { useState, useEffect } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("餐饮");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem("records");
    return saved ? JSON.parse(saved) : [];
  });
  const [month, setMonth] = useState("");

  const monthRecords = records.filter((r) => r.date.startsWith(month));
  const total = monthRecords.reduce((sum, r) => sum + Number(r.amount), 0);

  useEffect(() => {
    localStorage.setItem("records", JSON.stringify(records));
  }, [records]);

  function handleSave() {
    if (amount === "" || date === "") return;
    setRecords([...records, { amount, category, date }]);
    setAmount("");
  }

  function handleDelete(index) {
    setRecords(records.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>胡桃的记账本</h1>
      <p>记一笔：</p>

      <input
        placeholder="输入金额"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>餐饮</option>
        <option>交通</option>
        <option>购物</option>
        <option>其他</option>
      </select>

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

      <button onClick={handleSave}>保存</button>

      <input
        type="month"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      />
      <p>当月总支出：{total} 元</p>

      <ul>
        {monthRecords.map((r, i) => (
          <li key={i}>
            {r.date} - {r.amount} 元 - {r.category}
            <button onClick={() => handleDelete(records.indexOf(r))}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;