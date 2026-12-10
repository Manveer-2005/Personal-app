import { useEffect, useRef, useState } from 'react';

const getRank = (ms) => {
  if (ms < 190) return 'Pro CODM Reflexes!';
  if (ms < 240) return 'Sharp & Fast';
  if (ms < 300) return 'Solid Reaction';
  return 'Warming Up';
};

export default function ReflexGame() {
  const [phase, setPhase] = useState('idle'); // idle | wait | go
  const [result, setResult] = useState('Test your gaming reflexes against the clock.');
  const [lastMs, setLastMs] = useState(null);
  const [bestMs, setBestMs] = useState(() => {
    try {
      const saved = localStorage.getItem('reflex_best');
      return saved ? Number(saved) : null;
    } catch {
      return null;
    }
  });

  const timer = useRef(null);
  const start = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const press = () => {
    if (phase === 'idle') {
      setPhase('wait');
      setResult('Hold steady… wait for gold!');
      timer.current = setTimeout(() => {
        start.current = performance.now();
        setPhase('go');
        setResult('TAP NOW!');
      }, 1000 + Math.random() * 2000);
      return;
    }

    clearTimeout(timer.current);

    if (phase === 'go') {
      const elapsed = Math.round(performance.now() - start.current);
      setLastMs(elapsed);
      setResult(`${elapsed} ms — ${getRank(elapsed)}`);
      if (!bestMs || elapsed < bestMs) {
        setBestMs(elapsed);
        try {
          localStorage.setItem('reflex_best', String(elapsed));
        } catch {
          /* ignore storage block */
        }
      }
    } else {
      setLastMs(null);
      setResult('Too early! Wait until the button lights up.');
    }
    setPhase('idle');
  };

  return (
    <section className={`reflex-box reflex-${phase}`} aria-label="Reflex challenge mini-game">
      <div className="reflex-header">
        <div>
          <span className="eyebrow">Interactive Mini-Game</span>
          <h2>Reflex Challenge</h2>
        </div>
        {bestMs !== null && (
          <span className="best-pill" title="Your fastest reaction time">
            Best: {bestMs} ms
          </span>
        )}
      </div>

      <p className="reflex-status" aria-live="polite">
        {result}
      </p>

      <div className="reflex-actions">
        <button type="button" className={`reflex-btn btn-${phase}`} onClick={press}>
          {phase === 'idle' ? (lastMs ? 'Play Again' : 'Start Test') : phase === 'wait' ? 'Wait…' : 'TAP NOW!'}
        </button>
        {bestMs !== null && phase === 'idle' && (
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setBestMs(null);
              setLastMs(null);
              setResult('Best score cleared. Ready when you are!');
              try {
                localStorage.removeItem('reflex_best');
              } catch {
                /* ignore */
              }
            }}
          >
            Reset Best
          </button>
        )}
      </div>
    </section>
  );
}
