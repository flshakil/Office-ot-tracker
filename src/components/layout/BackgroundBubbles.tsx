import type React from 'react';
export default function BackgroundBubbles() {
  const spans = [
    { left: '5%', width: '38px', height: '38px', '--d': '12s', '--dl': '-2s' },
    { left: '14%', width: '64px', height: '64px', '--d': '17s', '--dl': '-8s' },
    { left: '25%', width: '24px', height: '24px', '--d': '10s', '--dl': '-4s' },
    { left: '38%', width: '52px', height: '52px', '--d': '15s', '--dl': '-11s' },
    { left: '50%', width: '28px', height: '28px', '--d': '11s', '--dl': '-1s' },
    { left: '62%', width: '68px', height: '68px', '--d': '18s', '--dl': '-6s' },
    { left: '74%', width: '34px', height: '34px', '--d': '13s', '--dl': '-9s' },
    { left: '85%', width: '50px', height: '50px', '--d': '16s', '--dl': '-3s' },
    { left: '20%', width: '20px', height: '20px', '--d': '9.5s', '--dl': '-5s' },
    { left: '69%', width: '22px', height: '22px', '--d': '10.5s', '--dl': '-7s' },
    { left: '92%', width: '30px', height: '30px', '--d': '14s', '--dl': '-12s' },
  ];
  return (
    <div className="bg-bbl np" aria-hidden="true">
      {spans.map((s, i) => (
        <span key={i} style={s as React.CSSProperties} />
      ))}
    </div>
  );
}
