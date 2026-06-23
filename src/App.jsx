import { useState } from "react";

function App() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const checkArmstrong = () => {
    let n = Number(num);
    let temp = n;
    let digits = num.length;
    let sum = 0;

    while (temp > 0) {
      let digit = temp % 10;
      sum += Math.pow(digit, digits);
      temp = Math.floor(temp / 10);
    }

    if (sum === n) {
      setResult("Armstrong Number");
    } else {
      setResult("Not Armstrong Number");
    }
  };

  return (
    <div>
      <h1>Armstrong Number Checker</h1>

      <input
        type="number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
      />

      <button onClick={checkArmstrong}>
        Check
      </button>

      <h2>{result}</h2>
    </div>
  );
}

export default App;