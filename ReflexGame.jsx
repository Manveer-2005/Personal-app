import { useEffect, useRef, useState } from 'react';

export default function ReflexGame() {
  const [phase, setPhase] = useState('idle');
  const [result, setResult] = useState('Test your reflexes against the clock.');
  const timer = useRef(null);
  const start = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const press = () => {
    if (phase === 'idle') {
      setPhase('wait');
      setResult('Wait for it…');
      timer.current = setTimeout(() => {
        start.current = performance.now();
        setPhase('go');
        setResult('Now!');
      }, 1000 + Math.random() * 2000);
      return;
    }
    clearTimeout(timer.current);
    setResult(phase === 'go'
      ? `Your reaction time: ${Math.round(performance.now() - start.current)} ms`
      : 'Too early. Try again.');
    setPhase('idle');
  };

  return (
    <section>
      <h2>Reflex challenge</h2>
      <p aria-live="polite">{result}</p>
      <button type="button" onClick={press}>
        {phase === 'idle' ? 'Start' : phase === 'wait' ? 'Not yet' : 'Tap!'}
      </button>
    </section>
  );
}
