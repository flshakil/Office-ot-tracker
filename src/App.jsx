import { useEffect } from 'react';
import { initApp } from './appCore';

const BUBBLES = [
  { left: '4%', width: 32, height: 32, d: '13s', dl: '-2s' },
  { left: '14%', width: 52, height: 52, d: '17s', dl: '-8s' },
  { left: '26%', width: 22, height: 22, d: '11s', dl: '-5s' },
  { left: '38%', width: 42, height: 42, d: '15s', dl: '-10s' },
  { left: '52%', width: 62, height: 62, d: '19s', dl: '-4s' },
  { left: '66%', width: 28, height: 28, d: '12s', dl: '-9s' },
  { left: '78%', width: 48, height: 48, d: '16s', dl: '-6s' },
  { left: '88%', width: 34, height: 34, d: '14s', dl: '-11s' },
  { left: '94%', width: 20, height: 20, d: '10.5s', dl: '-3s' }
];

export default function App() {
  useEffect(() => {
    const cleanup = initApp();
    return cleanup;
  }, []);

  return (
    <>
      <div className="bg-bbl np" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            style={{
              left: b.left,
              width: `${b.width}px`,
              height: `${b.height}px`,
              '--d': b.d,
              '--dl': b.dl
            }}
          />
        ))}
      </div>
      <div id="tzbar" className="tz-wrap np"></div>
      <main id="app"></main>
      <nav id="nav" className="np"></nav>
      <div id="toast"></div>
      <div id="lock" className="np"></div>
      <div id="onb" className="np"></div>
      <div id="dua" className="np"></div>
      <div id="calc" className="np"></div>
      <div id="calsheet" className="np"></div>
      <div id="cfbox" className="np"></div>
      <div id="logbox" className="np"></div>
      <div id="nmzbox" className="np"></div>
      <div id="bdgbox" className="np"></div>
      <div id="qrbox" className="np"></div>
      <div id="idbox" className="np"></div>
      <div id="masnoonbox" className="np"></div>
      <div id="bldbox" className="np"></div>
      <div id="psbox"></div>
    </>
  );
}
