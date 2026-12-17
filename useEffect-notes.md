# React `useEffect`: Revision Notes

## 1. What is it?

`useEffect` runs code **after** React renders, usually to work with something outside React: timers, API calls, event listeners, subscriptions.

```jsx
useEffect(() => {
  // effect: start something

  return () => {
    // cleanup: stop it (optional)
  };
}, [dependencies]);
```

## 2. Dependency array

| Code | When the effect runs |
|---|---|
| `useEffect(fn)` | After every render |
| `useEffect(fn, [])` | Once, on mount |
| `useEffect(fn, [a, b])` | On mount, and when `a` or `b` changes |

## 3. Cleanup

The cleanup runs:
- **before** the effect runs again
- when the component is **removed** (unmounted)

## 4. Example: timer

```jsx
import { useState, useEffect } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return; // paused: don't start a timer

    const id = setInterval(() => setSeconds((s) => s + 1), 1000);

    return () => clearInterval(id); // stop this timer
  }, [running]);

  return (
    <div>
      <h2>{seconds}s</h2>
      <button onClick={() => setRunning(!running)}>
        {running ? "Pause" : "Resume"}
      </button>
    </div>
  );
}
```

### Flow

| Action | `running` | What happens | Screen |
|---|---|---|---|
| Page loads | `true` | Timer starts | 0s, 1s, 2s... |
| Click Pause at 5s | `false` | Cleanup stops the timer, effect returns early | Stays 5s |
| Click Resume | `true` | New timer starts | 6s, 7s... |

## 5. Remember

- `clearInterval` **stops** the timer. It does not reset it.
- `setSeconds(0)` **resets** the count.
- `setSeconds(s => s + 1)` always uses the latest value.
- Changing `seconds` re-renders the component, but doesn't re-run this effect.
- In development, Strict Mode runs an extra setup and cleanup on mount.

## 6. Common mistakes

- Forgetting cleanup, which leaves multiple timers or listeners running.
- Leaving out a dependency, so the effect uses old values.
- Updating a state that is also a dependency without a condition, which can cause an infinite loop.
- Using an effect for a value you can calculate during render.

## 7. Quick self-test

1. When does `useEffect(fn, [])` run?
2. What are the two times cleanup runs?
3. Why does the screen stay at 5s after Pause?

**Answers:** (1) On mount. (2) Before the next effect run and on unmount. (3) The timer was stopped and no new one was started.
