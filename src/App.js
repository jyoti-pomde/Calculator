import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (val) => setInput(input + val);
  const clear = () => setInput("");
  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const buttons = [
    "AC", "⌫", "+/-", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "%", "0", ".", "="
  ];

  return (
    <div className="app">
      <div className="screen">
        {input || "0"}
      </div>

      <div className="pad">
        {buttons.map((btn, i) => (
          <button
            key={i}
            className={
              btn === "="
                ? "equal"
                : ["÷", "×", "-", "+"].includes(btn)
                ? "operator"
                : ["AC", "⌫", "+/-", "%"].includes(btn)
                ? "top"
                : ""
            }
            onClick={() => {
              if (btn === "AC") clear();
              else if (btn === "=") calculate();
              else if (btn === "⌫") setInput(input.slice(0, -1));
              else if (btn === "×") handleClick("*");
              else if (btn === "÷") handleClick("/");
              else handleClick(btn);
            }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;