import React from "react";
import Hello from "./Hello.tsx";
import Hi from "./Hi.tsx";
import "./App.css";
import Counter from "./Counter.tsx";

function App() {
  const style = {
    backgroundColor: "black",
    color: "deeppink",
    fontSize: 30,
    padding: "1rem",
  };

  // 로직
  const name = "김사과";
  const students = ["김사과", "반하나", "오렌지", "이메론"];
  // UI
  return (
    <>
      {/* JSX에서 주석을 다는 방법 */}
      <Hello />
      <div style={style}>{name}</div>
      <div className="box"></div>
      <ul>
        {students.map((student) => (
          <li>{student}</li>
        ))}
      </ul>
      <img
        style={{ width: "150px", height: "200px" }}
        src="https://cdn.tvj.co.kr/news/photo/202412/105152_245001_4723.jpg"
        alt="제이"
      />
      <Hi />
      <Hi name="김사과" />
      <Hi name="김사과" color="deeppink" />
      <Counter />
    </>
  );
}

export default App;
