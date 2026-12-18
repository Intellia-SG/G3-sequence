import { useState, useEffect, useRef } from 'react';
import { narrate, sounds, celebrate, cheer } from '../utils/audio';
import {
  simulateStation1Intro,
  simulateStation2Intro,
  simulateStation3Intro,
  simulateStation4Intro,
  simulateStation5Intro
} from '../utils/narration';

const STATIONS = [
  { id: 0, title: 'Train Station', icon: '🚂' },
  { id: 1, title: 'Apple Market', icon: '🍎' },
  { id: 2, title: 'House Numbers', icon: '🏠' },
  { id: 3, title: 'Sticker Book', icon: '⭐' },
  { id: 4, title: 'Staircase', icon: '👟' },
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Station 1: John's Train Station (+5 min)
function Station1({ audioEnabled, onNext }) {
  const missingIdx = 3;
  const seq = [5, 10, 15, 20, 25];
  const [options] = useState(() => shuffle([18, 20, 22, 24]));
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState('');
  const [wrongOpt, setWrongOpt] = useState(null);
  const narRef = useRef(null);

  useEffect(() => {
    if (audioEnabled) {
      narRef.current = narrate(simulateStation1Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [audioEnabled]);

  const handleSelect = (opt) => {
    if (done) return;
    if (opt === 20) {
      sounds.correct();
      setDone(true);
      setHint('');
      setWrongOpt(null);
      narRef.current?.cancel();
      if (audioEnabled) {
        narRef.current = narrate([
          celebrate("Amazing! You got it right!"),
          cheer("You completed the number line!")
        ], true);
      }
    } else {
      sounds.wrong();
      setWrongOpt(opt);
      setHint(`Not ${opt} min! Each train arrives 5 minutes later. What is 15 + 5?`);
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="sim-scene-banner">
        <img src="/scenes/train_station.jpg" alt="John at the train station" className="sim-scene-img" />
        <div className="sim-scene-badge">🚂 John&apos;s Train Station · +5 min</div>
      </div>

      <div className="station-header">
        <h2>Train Arrival Schedule</h2>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>
        Trains arrive every <strong>5 minutes</strong>. Which arrival time is missing on Train #4?
      </p>

      <div className="number-line-wrap">
        <div className="number-line">
          <div className="number-line-track"></div>
          {seq.map((num, i) => (
            <div key={i} className="number-node">
              {i > 0 && <div className="jump-arrow">+5 min</div>}
              <div className={`number-node-circle ${i === missingIdx ? (done ? 'correct' : 'missing') : 'known'}`}>
                {i === missingIdx && !done ? '?' : `${num}`}
              </div>
              <div className="number-node-label">Train {i + 1}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="options-grid" style={{ marginTop: 16 }}>
        {options.map(opt => (
          <button
            key={opt}
            className={`option-btn ${done && opt === 20 ? 'correct' : wrongOpt === opt ? 'wrong' : ''}`}
            onClick={() => handleSelect(opt)}
            disabled={done}
          >
            {opt} min
          </button>
        ))}
      </div>

      {hint && !done && <div className="sim-hint-box">💡 {hint}</div>}
      {done && (
        <div className="sim-success-box">
          🎉 Spot on! 15 + 5 = 20 minutes. Train #4 arrives at 20 min!
        </div>
      )}

      {done && (
        <button className="btn btn-primary" onClick={onNext} style={{ marginTop: 24, animation: 'fadeSlideUp 0.5s ease' }}>
          Next Station ➔
        </button>
      )}
    </div>
  );
}

// Station 2: Sarah's Apple Market (+100 cents)
function Station2({ audioEnabled, onNext }) {
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState('');
  const [wrongIdx, setWrongIdx] = useState(null);
  const narRef = useRef(null);

  const stalls = [
    {
      name: 'Stall A — Sunny Apples',
      items: [
        { apples: 1, price: 100 },
        { apples: 2, price: 200 },
        { apples: 3, price: 300 },
        { apples: 4, price: 400 },
      ],
      isCorrect: true,
    },
    {
      name: 'Stall B — Mixed Prices',
      items: [
        { apples: 1, price: 100 },
        { apples: 2, price: 150 },
        { apples: 3, price: 300 },
        { apples: 4, price: 400 },
      ],
      isCorrect: false,
    }
  ];

  useEffect(() => {
    if (audioEnabled) {
      narRef.current = narrate(simulateStation2Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [audioEnabled]);

  const handleSelect = (stall, idx) => {
    if (done) return;
    if (stall.isCorrect) {
      sounds.correct();
      setDone(true);
      setHint('');
      setWrongIdx(null);
      narRef.current?.cancel();
      if (audioEnabled) {
        narRef.current = narrate([celebrate("Yes! That is a correct pattern.")], true);
      }
    } else {
      sounds.wrong();
      setWrongIdx(idx);
      setHint("Look closely at Stall B: 100¢ to 150¢ is +50¢, then 150¢ to 300¢ is +150¢. The jump is NOT the same!");
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="sim-scene-banner">
        <img src="/scenes/apple_market.jpg" alt="Sarah at the apple market" className="sim-scene-img" />
        <div className="sim-scene-badge">🍎 Sarah&apos;s Apple Market · +100¢</div>
      </div>

      <div className="station-header">
        <h2>Pick the True Pattern Stall</h2>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
        Sarah wants apples that go up by the <strong>exact same amount (+100¢)</strong> per basket. Tap the correct market stall!
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 620, margin: '0 auto' }}>
        {stalls.map((stall, idx) => {
          const isSelectedCorrect = done && stall.isCorrect;
          const isSelectedWrong = wrongIdx === idx && !done;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(stall, idx)}
              disabled={done}
              className="glass-card"
              style={{
                padding: '18px 20px',
                cursor: done ? 'default' : 'pointer',
                textAlign: 'left',
                width: '100%',
                color: 'white',
                border: isSelectedCorrect
                  ? '2px solid var(--green)'
                  : isSelectedWrong
                  ? '2px solid var(--red)'
                  : '1px solid rgba(255,255,255,0.2)',
                background: isSelectedCorrect
                  ? 'rgba(76, 175, 80, 0.16)'
                  : isSelectedWrong
                  ? 'rgba(239, 83, 80, 0.14)'
                  : 'rgba(255,255,255,0.06)',
                transition: 'var(--transition)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: isSelectedCorrect ? 'var(--green-light)' : 'var(--gold-light)' }}>
                  {stall.name}
                </span>
                {isSelectedCorrect && <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--green-light)' }}>✓ +100¢ every basket!</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {stall.items.map((item, k) => (
                  <div
                    key={k}
                    style={{
                      padding: '10px 6px',
                      borderRadius: '12px',
                      background: 'rgba(10, 10, 46, 0.55)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '1rem', marginBottom: 4 }}>{'🍎'.repeat(item.apples)}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700 }}>{item.price}¢</div>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {hint && !done && <div className="sim-hint-box">💡 {hint}</div>}
      {done && (
        <div className="sim-success-box">
          🎉 Great eye! Stall A adds +100¢ every single time: 100¢ → 200¢ → 300¢ → 400¢!
        </div>
      )}

      {done && (
        <button className="btn btn-primary" onClick={onNext} style={{ marginTop: 24, animation: 'fadeSlideUp 0.5s ease' }}>
          Next Station ➔
        </button>
      )}
    </div>
  );
}

// Station 3: Luca's House Numbers (+1000)
function Station3({ audioEnabled, onNext }) {
  const [val, setVal] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);
  const [hint, setHint] = useState('');
  const narRef = useRef(null);

  const houses = [2000, 3000, 4000];
  const missing = 5000;

  useEffect(() => {
    if (audioEnabled) {
      narRef.current = narrate(simulateStation3Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [audioEnabled]);

  const check = () => {
    const parsed = parseInt(val, 10);
    if (parsed === missing) {
      sounds.correct();
      setDone(true);
      setError(false);
      setHint('');
      narRef.current?.cancel();
      if (audioEnabled) {
        narRef.current = narrate([celebrate("Amazing! You got it right!")], true);
      }
    } else {
      sounds.wrong();
      setError(true);
      setHint(
        !val.trim()
          ? 'Type a number first! Add 1000 to 4000.'
          : 'Count by thousands: 2000 → 3000 → 4000 → ? Add 1000 to 4000!'
      );
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="sim-scene-banner">
        <img src="/scenes/house_street.jpg" alt="Luca on house number street" className="sim-scene-img" />
        <div className="sim-scene-badge">🏠 Luca&apos;s Street · +1,000</div>
      </div>

      <div className="station-header">
        <h2>Fix the Missing Mailbox</h2>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
        Luca walks past houses numbered <strong>2000, 3000, 4000</strong>. What number belongs on the 4th mailbox?
      </p>

      <div className="number-grid">
        {houses.map((num, i) => (
          <div key={i} className="grid-cell known" style={{ width: 92, height: 86, flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: '1.1rem' }}>🏡</span>
            <span>{num}</span>
          </div>
        ))}
        <div className={`grid-cell ${done ? 'correct' : 'missing'}`} style={{ width: 92, height: 86, flexDirection: 'column', gap: 4 }}>
          <span style={{ fontSize: '1.1rem' }}>📬</span>
          <span>{done ? 5000 : '?'}</span>
        </div>
      </div>

      {!done && (
        <div className="answer-input-row">
          <input
            type="number"
            className={`answer-input ${error ? 'wrong' : ''}`}
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') check();
            }}
            placeholder="5000?"
            autoFocus
            style={{ width: 150 }}
          />
          <button className="btn btn-primary" onClick={check} style={{ padding: '16px 24px', minWidth: 120 }}>
            Check
          </button>
        </div>
      )}

      {hint && !done && <div className="sim-hint-box">💡 {hint}</div>}
      {done && (
        <div className="sim-success-box">
          🎉 Awesome! 4,000 + 1,000 = 5,000! Luca&apos;s street is fixed!
        </div>
      )}

      {done && (
        <button className="btn btn-primary" onClick={onNext} style={{ marginTop: 24, animation: 'fadeSlideUp 0.5s ease' }}>
          Next Station ➔
        </button>
      )}
    </div>
  );
}

// Station 4: Aisha's Sticker Book (-10 each day, Descending)
function Station4({ audioEnabled, onNext }) {
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState('');
  const narRef = useRef(null);

  const days = [
    { day: 'Day 1', count: 50, packs: 5 },
    { day: 'Day 2', count: 40, packs: 4 },
    { day: 'Day 3', count: 30, packs: 3 },
    { day: 'Day 4', count: 20, packs: 2 },
    { day: 'Day 5', count: 10, packs: 1 },
  ];

  useEffect(() => {
    if (audioEnabled) {
      narRef.current = narrate(simulateStation4Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [audioEnabled]);

  const handleSelect = (isAscending) => {
    if (done) return;
    if (!isAscending) {
      sounds.correct();
      setDone(true);
      setHint('');
      narRef.current?.cancel();
      if (audioEnabled) {
        narRef.current = narrate([celebrate("Correct! The numbers are getting smaller.")], true);
      }
    } else {
      sounds.wrong();
      setHint("Look at Aisha's stickers: 50 → 40 → 30 → 20 → 10. She gives away 10 each day, so the numbers are getting smaller!");
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="sim-scene-banner">
        <img src="/scenes/sticker_sharing.jpg" alt="Aisha sharing star stickers" className="sim-scene-img" />
        <div className="sim-scene-badge">⭐ Aisha&apos;s Sticker Book · -10/day</div>
      </div>

      <div className="station-header">
        <h2>Up or Down?</h2>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Aisha starts with 50 star stickers and gives away 10 each day. Is this pattern <strong>ascending</strong> or <strong>descending</strong>?
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(95px, 1fr))', gap: 10, margin: '20px 0' }}>
        {days.map((d, i) => (
          <div
            key={i}
            style={{
              padding: '12px 8px',
              borderRadius: '14px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
            }}
          >
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>{d.day}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--gold)', margin: '4px 0' }}>
              {d.count}
            </div>
            <div style={{ fontSize: '0.8rem', letterSpacing: 1 }}>{'⭐'.repeat(d.packs)}</div>
          </div>
        ))}
      </div>

      <div className="options-grid" style={{ marginTop: 20 }}>
        <button
          className={`option-btn ${hint && !done ? 'wrong' : ''}`}
          onClick={() => handleSelect(true)}
          disabled={done}
        >
          📈 Ascending (Up)
        </button>
        <button
          className={`option-btn ${done ? 'correct' : ''}`}
          onClick={() => handleSelect(false)}
          disabled={done}
        >
          📉 Descending (Down)
        </button>
      </div>

      {hint && !done && <div className="sim-hint-box">💡 {hint}</div>}
      {done && (
        <div className="sim-success-box">
          🎉 Correct! Subtracting 10 each day makes a descending pattern: 50 → 40 → 30 → 20 → 10!
        </div>
      )}

      {done && (
        <button className="btn btn-primary" onClick={onNext} style={{ marginTop: 24, animation: 'fadeSlideUp 0.5s ease' }}>
          Next Station ➔
        </button>
      )}
    </div>
  );
}

// Station 5: Mike's Staircase (+2 steps)
function Station5({ audioEnabled, onNext }) {
  const [seq, setSeq] = useState([2]);
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState('');
  const narRef = useRef(null);

  const targetSeq = [2, 4, 6, 8, 10];
  const [options] = useState(() => shuffle([4, 5, 6, 8, 9, 10]));

  useEffect(() => {
    if (audioEnabled) {
      narRef.current = narrate(simulateStation5Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [audioEnabled]);

  const handleSelect = (num) => {
    if (done) return;
    const nextExpected = targetSeq[seq.length];
    if (num === nextExpected) {
      sounds.correct();
      setHint('');
      const newSeq = [...seq, num];
      setSeq(newSeq);

      if (newSeq.length === targetSeq.length) {
        setDone(true);
        narRef.current?.cancel();
        if (audioEnabled) {
          narRef.current = narrate([
            celebrate("You built a perfect pattern!"),
            cheer("You are ready to play!")
          ], true);
        }
      }
    } else {
      sounds.wrong();
      const prev = seq[seq.length - 1];
      setHint(`Not ${num}! Mike is on step ${prev}. Add +2 to climb to the next step: ${prev} + 2 = ${nextExpected}!`);
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="sim-scene-banner">
        <img src="/scenes/climbing_stairs.jpg" alt="Mike climbing colorful stairs" className="sim-scene-img" />
        <div className="sim-scene-badge">👟 Mike&apos;s Staircase · +2 steps</div>
      </div>

      <div className="station-header">
        <h2>Build the Staircase!</h2>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Rule: <strong>+2</strong>. Tap the next step numbers in order to help Mike climb to the top!
      </p>

      {/* Ascending visual staircase */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 10, height: 150, margin: '16px 0 24px', padding: '0 8px' }}>
        {targetSeq.map((_, i) => {
          const filled = i < seq.length;
          const isCurrent = i === seq.length - 1;
          const stepHeight = 46 + i * 22;
          return (
            <div
              key={i}
              style={{
                flex: '1 1 0',
                maxWidth: 96,
                height: stepHeight,
                borderRadius: '12px 12px 6px 6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 700,
                border: filled
                  ? done
                    ? '2px solid var(--green)'
                    : '2px solid var(--purple-light)'
                  : i === seq.length
                  ? '2px dashed var(--gold)'
                  : '2px solid rgba(255,255,255,0.15)',
                background: filled
                  ? done
                    ? 'rgba(76, 175, 80, 0.2)'
                    : 'var(--bg-card-solid)'
                  : 'rgba(255, 193, 7, 0.08)',
                color: filled ? (done ? 'var(--green-light)' : 'white') : 'var(--gold)',
                transition: 'var(--transition)',
              }}
            >
              {isCurrent && <span style={{ fontSize: '0.9rem', lineHeight: 1 }}>👟</span>}
              <span>{filled ? seq[i] : '?'}</span>
            </div>
          );
        })}
      </div>

      {!done && (
        <div className="options-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {options.map(opt => {
            const used = seq.includes(opt);
            return (
              <button
                key={opt}
                className="option-btn"
                onClick={() => handleSelect(opt)}
                disabled={used}
                style={{ opacity: used ? 0.3 : 1 }}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {hint && !done && <div className="sim-hint-box">💡 {hint}</div>}
      {done && (
        <div className="sim-success-box">
          🎉 Mike reached the top! 2 → 4 → 6 → 8 → 10 (+2 every step)!
        </div>
      )}

      {done && (
        <button className="btn btn-green" onClick={onNext} style={{ marginTop: 24, animation: 'fadeSlideUp 0.5s ease' }}>
          Finish Simulation ✨
        </button>
      )}
    </div>
  );
}

export default function SimulatePhase({ onComplete, audioEnabled }) {
  const [station, setStation] = useState(0);
  const [completedStations, setCompletedStations] = useState([]);

  const nextStation = () => {
    setCompletedStations(prev => (prev.includes(station) ? prev : [...prev, station]));
    if (station < 4) {
      setStation(station + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="simulate-screen">
      <div className="station-tabs">
        {STATIONS.map((st, i) => {
          const isCompleted = completedStations.includes(i);
          const isActive = i === station;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setStation(i)}
              className={`station-tab ${isActive ? 'active' : isCompleted ? 'completed' : ''}`}
            >
              <span>{st.icon}</span>
              <span>{st.title}</span>
            </button>
          );
        })}
      </div>

      <div className="sim-card glass-card">
        {station === 0 && <Station1 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 1 && <Station2 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 2 && <Station3 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 3 && <Station4 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 4 && <Station5 audioEnabled={audioEnabled} onNext={nextStation} />}
      </div>
    </div>
  );
}
