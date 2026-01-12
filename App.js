import { useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(12);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [number, setNumber] = useState(true);
  const [symbol, setSymbol] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let chars = "";
    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (number) chars += "0123456789";
    if (symbol) chars += "!@#$%^&*()_+";

    if (!chars) return;

    let pwd = "";
    for (let i = 0; i < length; i++) {
      pwd += chars[Math.floor(Math.random() * chars.length)];
    }
    setPassword(pwd);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    alert("Password Copied 💖");
  };

  return (
    <div className="container">
      <h2>🌸 Rose Password Generator</h2>

      <input className="result" value={password} readOnly />

      <div className="strength-bar">
        <div
          className={
            password.length < 8
              ? "weak"
              : password.length < 12
              ? "medium"
              : "strong"
          }
        ></div>
      </div>

      <label>
        Password Length:
        <input
          type="number"
          min="4"
          max="20"
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
      </label>

      <label>
        <input
          type="checkbox"
          checked={upper}
          onChange={() => setUpper(!upper)}
        />{" "}
        Uppercase
      </label>

      <label>
        <input
          type="checkbox"
          checked={lower}
          onChange={() => setLower(!lower)}
        />{" "}
        Lowercase
      </label>

      <label>
        <input
          type="checkbox"
          checked={number}
          onChange={() => setNumber(!number)}
        />{" "}
        Numbers
      </label>

      <label>
        <input
          type="checkbox"
          checked={symbol}
          onChange={() => setSymbol(!symbol)}
        />{" "}
        Symbols
      </label>

      <button onClick={generatePassword}>Generate</button>
      <button onClick={copyPassword}>Copy</button>
    </div>
  );
}

export default App;
