import { useState } from "react";
import "./Counter.css";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount((prev) => prev + 1);
  }

  function decrement() {
    setCount(prev => Math.max(0, prev - 1));
  }

  function reset() {
    setCount(0);
  }

  return (
    <>
    <h1 className="title">Counter App</h1>
    <main className="counter-app">
      {/* <h1>Counter</h1> */}

      <output className="count" aria-live="polite">
        {count}
      </output>

      <div className="controls">
        <button className="decrement" onClick={decrement} disabled={count === 0}>
          −
        </button>

        <button className="reset" onClick={reset}>
          Reset
        </button>

        <button className="increment" onClick={increment}>
          +
        </button>
      </div>
    </main>
    </>
    
  );
}

export default App;
