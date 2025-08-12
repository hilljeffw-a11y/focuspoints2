
import React, { useState, useEffect } from 'react';

export default function App() {
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [points, setPoints] = useState(() => parseInt(localStorage.getItem('points')) || 0);
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem('history')) || []);

  useEffect(() => {
    let timer;
    if (running && time > 0) {
      timer = setInterval(() => setTime(t => t - 1), 1000);
    } else if (time === 0) {
      setPoints(prev => {
        const newPoints = prev + 10;
        localStorage.setItem('points', newPoints);
        return newPoints;
      });
      const session = { date: new Date().toLocaleString(), duration: 25 };
      setHistory(prev => {
        const newHist = [...prev, session];
        localStorage.setItem('history', JSON.stringify(newHist));
        return newHist;
      });
      setTime(25 * 60);
      setRunning(false);
    }
    return () => clearInterval(timer);
  }, [running, time]);

  return (
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', background: '#e6f2f0', minHeight: '100vh', padding: '2rem' }}>
      <h1 style={{ color: '#2c7a7b' }}>FocusPoints</h1>
      <h2>{String(Math.floor(time / 60)).padStart(2, '0')}:{String(time % 60).padStart(2, '0')}</h2>
      <button onClick={() => setRunning(r => !r)} style={{ margin: '0.5rem', padding: '0.5rem 1rem' }}>
        {running ? 'Pause' : 'Start'}
      </button>
      <button onClick={() => setTime(25 * 60)} style={{ margin: '0.5rem', padding: '0.5rem 1rem' }}>Reset</button>
      <h3>Points: {points}</h3>
      <h4>Session History</h4>
      <ul>
        {history.map((s, i) => <li key={i}>{s.date} - {s.duration} min</li>)}
      </ul>
      <h4>Leaderboard (demo)</h4>
      <ol>
        <li>You - {points} pts</li>
        <li>Alice - 150 pts</li>
        <li>Bob - 120 pts</li>
      </ol>
      <h4>Rewards</h4>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div><img src="/rewards/cafe.png" alt="Cafe" style={{ width: '80px' }} /><p>10% off at Local Cafe</p></div>
        <div><img src="/rewards/bookstore.png" alt="Bookstore" style={{ width: '80px' }} /><p>Free bookmark at Bookstore</p></div>
      </div>
    </div>
  );
}
