import { useState, useEffect } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;

    // 1. Effect: start a timer
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);

    // 2. Cleanup: stop it before the effect re-runs or on unmount
    return () => clearInterval(id);
  }, [running]); // 3. Dependencies: re-run only when `running` changes

  return (
    <div>
      <h2>{seconds}s</h2>
      <button onClick={() => setRunning(!running)}>
        {running ? "Pause" : "Resume"}
      </button>
    </div>
  );
}