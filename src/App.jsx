import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [m1, setM1] = useState("");
  const [m2, setM2] = useState("");
  const [m3, setM3] = useState("");
  const [result, setResult] = useState(null);

  const calculateResult = () => {
    const total = Number(m1) + Number(m2) + Number(m3);
    const percentage = (total / 300) * 100;

    let grade = "F";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 75) grade = "A";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 50) grade = "C";

    setResult({ total, percentage, grade });
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🎓 Student Result Calculator</h1>

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Subject 1 Marks"
          value={m1}
          onChange={(e) => setM1(e.target.value)}
        />

        <input
          type="number"
          placeholder="Subject 2 Marks"
          value={m2}
          onChange={(e) => setM2(e.target.value)}
        />

        <input
          type="number"
          placeholder="Subject 3 Marks"
          value={m3}
          onChange={(e) => setM3(e.target.value)}
        />

        <button onClick={calculateResult}>Calculate</button>

        {result && (
          <div className="result">
            <h2>{name}</h2>
            <p>Total Marks: {result.total}/300</p>
            <p>Percentage: {result.percentage.toFixed(2)}%</p>
            <p>Grade: {result.grade}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;