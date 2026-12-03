// import { useState, useEffect, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import './TypingTest.css';

// const keyboardRows = [
//   ['Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'Delete'],
//   ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'],
//   ['Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'],
//   ['CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Enter'],
//   ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'],
//   ['ControlLeft', 'MetaLeft', 'AltLeft', 'Space', 'AltRight', 'MetaRight', 'ContextMenu', 'ControlRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'],
// ];

// const displayKey = (code) => {
//   const specials = {
//     Backquote: '`',
//     Minus: '-',
//     Equal: '=',
//     BracketLeft: '[',
//     BracketRight: ']',
//     Backslash: '\\',
//     Semicolon: ';',
//     Quote: "'",
//     Comma: ',',
//     Period: '.',
//     Slash: '/',
//     Space: '␣',
//     Tab: 'Tab',
//     CapsLock: 'Caps',
//     Enter: '↵',
//     ShiftLeft: 'Shift',
//     ShiftRight: 'Shift',
//     ControlLeft: 'Ctrl',
//     ControlRight: 'Ctrl',
//     AltLeft: 'Alt',
//     AltRight: 'Alt',
//     MetaLeft: 'Win',
//     MetaRight: 'Win',
//     ContextMenu: 'Menu',
//     ArrowLeft: '←',
//     ArrowRight: '→',
//     ArrowUp: '↑',
//     ArrowDown: '↓',
//     Backspace: '⌫',
//     Delete: 'Del',
//     Escape: 'Esc',
//   };
//   if (code.startsWith('Key')) return code.replace('Key', '');
//   if (code.startsWith('Digit')) return code.replace('Digit', '');
//   return specials[code] || code;
// };

// const flatKeyboardCodes = keyboardRows.flat();

// const TypingTest = () => {
//   const [lastKey, setLastKey] = useState('None');
//   const [keyCode, setKeyCode] = useState('-');
//   const [testedKeys, setTestedKeys] = useState(new Set());
//   const [pressedCode, setPressedCode] = useState(null);
//   const [report, setReport] = useState({
//     working: 0,
//     stuck: [],
//     untested: flatKeyboardCodes,
//     repeated: [],
//     lastRepeated: null,
//   });

//   const keyDownTimestamps = useRef({});

//   useEffect(() => {
//     const handleKeyDown = (event) => {
//       // Prevent default to avoid browser shortcuts interfering
//       event.preventDefault();

//       const { key, code, keyCode: kcode, repeat } = event;

//       setLastKey(key);
//       setKeyCode(`${code} (${kcode})`);
//       setPressedCode(code);

//       if (repeat) {
//         setReport((prev) => ({
//           ...prev,
//           repeated: Array.from(new Set([...prev.repeated, code])),
//           lastRepeated: code,
//         }));
//       }

//       if (!keyDownTimestamps.current[code]) {
//         keyDownTimestamps.current[code] = Date.now();
//       }

//       setTestedKeys((prev) => {
//         if (!prev.has(code)) {
//           const next = new Set(prev);
//           next.add(code);
//           return next;
//         }
//         return prev;
//       });
//     };

//     const handleKeyUp = (event) => {
//       setPressedCode(null);
//       delete keyDownTimestamps.current[event.code];

//       setReport((prev) => ({
//         ...prev,
//         stuck: prev.stuck.filter((code) => code !== event.code),
//         repeated: prev.repeated.filter((code) => code !== event.code),
//       }));
//     };

//     window.addEventListener('keydown', handleKeyDown);
//     window.addEventListener('keyup', handleKeyUp);

//     return () => {
//       window.removeEventListener('keydown', handleKeyDown);
//       window.removeEventListener('keyup', handleKeyUp);
//     };
//   }, []);

//   useEffect(() => {
//     const untested = flatKeyboardCodes.filter((code) => !testedKeys.has(code));
//     setReport((prev) => ({
//       ...prev,
//       working: testedKeys.size,
//       untested,
//     }));
//   }, [testedKeys]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = Date.now();
//       const stuck = Object.entries(keyDownTimestamps.current)
//         .filter(([_, downMs]) => now - downMs > 2000)
//         .map(([code]) => code);

//       if (stuck.length > 0) {
//         setReport((prev) => ({
//           ...prev,
//           stuck: Array.from(new Set([...prev.stuck, ...stuck])),
//         }));
//       }
//     }, 500);

//     return () => clearInterval(interval);
//   }, []);

//   const testedBadges = Array.from(testedKeys).map((code) => (
//     <span key={code} className="tested-badge">
//       {displayKey(code)}
//     </span>
//   ));

//   return (
//     <div className="typingtest-container">
//       <div className="tt-header-card">
//         <h1>Keyboard Analyzer & Tester</h1>
//         <p>
//           Press each key—your keyboard will light up, and a live report will be generated. Try all keys for a complete check!
//         </p>
//       </div>

//       <div className="tt-stats">
//         <div className="tt-stat">
//           <span className="stat-label">Last Key</span>
//           <span className="stat-value">{lastKey}</span>
//         </div>
//         <div className="tt-stat">
//           <span className="stat-label">Key Code</span>
//           <span className="stat-value">{keyCode}</span>
//         </div>
//         <div className="tt-stat">
//           <span className="stat-label">Tested</span>
//           <span className="stat-value">{testedKeys.size}</span>
//         </div>
//         <Link to="/" className="tt-home-link">
//           ← Home
//         </Link>
//       </div>

//       <div className="tt-tested-box">
//         <span className="tested-label">Tested Keys</span>
//         <div className="tested-badges">{testedBadges.length === 0 ? <span className="tt-muted">None yet</span> : testedBadges}</div>
//       </div>

//       <div className="tt-keyboard">
//         {keyboardRows.map((row, idx) => (
//           <div key={idx} className="kb-row">
//             {row.map((code) => (
//               <div
//                 key={code}
//                 className={`kb-key${pressedCode === code ? ' pressed' : ''}${testedKeys.has(code) ? ' tested' : ''}${
//                   report.stuck.includes(code) ? ' stuck' : ''
//                 }`}
//                 title={code}
//               >
//                 {displayKey(code)}
//                 {report.stuck.includes(code) && <span className="stuck-label">Stuck!</span>}
//               </div>
//             ))}
//           </div>
//         ))}
//       </div>

//       <div className="tt-report-box">
//         <h3>Keyboard Report</h3>
//         <ul>
//           <li>
//             <b>Working keys:</b> {report.working} / {flatKeyboardCodes.length}
//           </li>
//           <li>
//             <b>Untested keys:</b>{' '}
//             {report.untested.length > 0 ? report.untested.map(displayKey).join(', ') : <span>All keys tested!</span>}
//           </li>
//           <li>
//             <b>Repeated (held) keys:</b>{' '}
//             {report.repeated.length === 0 ? 'None' : report.repeated.map(displayKey).join(', ')}
//           </li>
//           <li>
//             <b>Stuck (held &gt;2s):</b>{' '}
//             {report.stuck.length === 0 ? 'None' : report.stuck.map(displayKey).join(', ')}
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default TypingTest;

import React, { useState, useEffect, useRef } from 'react';
import './TypingTest.css';

// Keyboard layout to display keys visually
const keyboardRows = [
  ['Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'Delete'],
  ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'],
  ['Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'],
  ['CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Enter'],
  ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'],
  ['ControlLeft', 'MetaLeft', 'AltLeft', 'Space', 'AltRight', 'MetaRight', 'ContextMenu', 'ControlRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'],
];

// Helper for key display (simplified for readability)
const displayKey = (code) => {
  const specials = {
    Backquote: '`',
    Minus: '-',
    Equal: '=',
    BracketLeft: '[',
    BracketRight: ']',
    Backslash: '\\',
    Semicolon: ';',
    Quote: "'",
    Comma: ',',
    Period: '.',
    Slash: '/',
    Space: '␣',
    Tab: 'Tab',
    CapsLock: 'Caps',
    Enter: '↵',
    ShiftLeft: 'Shift',
    ShiftRight: 'Shift',
    ControlLeft: 'Ctrl',
    ControlRight: 'Ctrl',
    AltLeft: 'Alt',
    AltRight: 'Alt',
    MetaLeft: 'Win',
    MetaRight: 'Win',
    ContextMenu: 'Menu',
    ArrowLeft: '←',
    ArrowRight: '→',
    ArrowUp: '↑',
    ArrowDown: '↓',
    Backspace: '⌫',
    Delete: 'Del',
    Escape: 'Esc',
  };
  if (code.startsWith('Key')) return code.replace('Key', '');
  if (code.startsWith('Digit')) return code.replace('Digit', '');
  return specials[code] || code;
};

const flatKeyboardCodes = keyboardRows.flat();

const AdvancedTypingTestPage = () => {
  // --- States ---
  const [lastKey, setLastKey] = useState('None');
  const [lastCode, setLastCode] = useState('-');
  const [pressedCode, setPressedCode] = useState(null);
  const [testedKeys, setTestedKeys] = useState(new Set());
  const [repeatedKeys, setRepeatedKeys] = useState(new Set());
  const [stuckKeys, setStuckKeys] = useState(new Set());

  // Typing speed/accuracy demo states
  const [charCount, setCharCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [startTime, setStartTime] = useState(null);

  // Info panel & theme toggle states
  const [showInfo, setShowInfo] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Ref for keydown timestamps to detect stuck keys (>2 sec)
  const keyDownTimestamps = useRef({});

  // --- Effects ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      e.preventDefault();

      const { key, code, repeat } = e;

      setLastKey(key);
      setLastCode(code);
      setPressedCode(code);

      // Start timer on first key press
      if (!startTime) setStartTime(Date.now());

      // Add to tested keys if new
      setTestedKeys((prev) => {
        if (!prev.has(code)) {
          const next = new Set(prev);
          next.add(code);
          return next;
        }
        return prev;
      });

      // Detect repeats
      if (repeat) {
        setRepeatedKeys((prev) => {
          if (!prev.has(code)) {
            const next = new Set(prev);
            next.add(code);
            return next;
          }
          return prev;
        });
      }

      // Timestamp security to detect stuck keys
      if (!keyDownTimestamps.current[code]) {
        keyDownTimestamps.current[code] = Date.now();
      }

      // Simple error simulator: random error increase on some keys ('Space' here)
      if (key === ' ') {
        // Randomly count as error 7% of times just for demo
        if (Math.random() < 0.07) {
          setErrorCount((c) => c + 1);
        }
      }

      // Count chars typed except control keys
      if (
        !code.startsWith('Shift') &&
        !code.startsWith('Control') &&
        !code.startsWith('Alt') &&
        !code.startsWith('Meta') &&
        key.length === 1
      ) {
        setCharCount((c) => c + 1);
      }
    };

    const handleKeyUp = (e) => {
      setPressedCode(null);
      delete keyDownTimestamps.current[e.code];

      // Remove from stuck keys immediately when released
      setStuckKeys((prev) => {
        if (prev.has(e.code)) {
          const next = new Set(prev);
          next.delete(e.code);
          return next;
        }
        return prev;
      });

      // Remove from repeated keys on keyup as well
      setRepeatedKeys((prev) => {
        if (prev.has(e.code)) {
          const next = new Set(prev);
          next.delete(e.code);
          return next;
        }
        return prev;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [startTime]);

  // Detect stuck keys every 300ms (held longer than 2 sec)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const stuck = [];
      Object.entries(keyDownTimestamps.current).forEach(([code, ts]) => {
        if (now - ts > 2000) stuck.push(code);
      });
      if (stuck.length > 0) {
        setStuckKeys((prev) => {
          const next = new Set(prev);
          stuck.forEach((code) => next.add(code));
          return next;
        });
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // Calculate WPM and accuracy
  const elapsedMinutes = startTime ? (Date.now() - startTime) / 60000 : 0;
  const wpm = elapsedMinutes > 0 ? Math.round(charCount / 5 / elapsedMinutes) : 0;
  const accuracy = charCount + errorCount > 0 ? Math.max(0, Math.round(((charCount / (charCount + errorCount)) * 100))) : 100;

  // Dark mode toggle
  const toggleDarkMode = () => setDarkMode((prev) => !prev);
  const toggleInfo = () => setShowInfo((prev) => !prev);

  return (
    <div className={`advanced-page-container${darkMode ? ' darkmode' : ''}`}>
      <header className="page-header">
        <h1>Advanced Keyboard Analyzer & Tester</h1>
        <p>Press keys to test your keyboard functionality and monitor typing stats in real-time.</p>

        <div className="header-controls">
          <button onClick={toggleInfo} className="btn-info-toggle" aria-expanded={showInfo} aria-controls="info-panel">
            {showInfo ? 'Hide Info ▲' : 'Show Info ▼'}
          </button>
          <button onClick={toggleDarkMode} className="btn-theme-toggle" title="Toggle Dark Mode">
            {darkMode ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </header>

      <main className="main-content">
        {/* Typing Stats */}
        <section className="typing-stats">
          <div>
            <span className="stat-label">Last Key:</span> <span className="stat-value">{lastKey}</span>
          </div>
          <div>
            <span className="stat-label">Key Code:</span> <span className="stat-value">{lastCode}</span>
          </div>
          <div>
            <span className="stat-label">Tested Keys:</span> <span className="stat-value">{testedKeys.size} / {flatKeyboardCodes.length}</span>
          </div>
          <div>
            <span className="stat-label">Repeated Keys:</span> <span className="stat-value">{[...repeatedKeys].map(displayKey).join(', ') || 'None'}</span>
          </div>
          <div>
            <span className="stat-label">Stuck Keys:</span> <span className="stat-value">{[...stuckKeys].map(displayKey).join(', ') || 'None'}</span>
          </div>
          <div>
            <span className="stat-label">WPM:</span> <span className="stat-value">{wpm}</span>
          </div>
          <div>
            <span className="stat-label">Accuracy:</span> <span className="stat-value">{accuracy}%</span>
          </div>
        </section>

        {/* Keyboard */}
        <section className="keyboard-section">
          {keyboardRows.map((row, idx) => (
            <div key={idx} className="kb-row">
              {row.map((code) => {
                const isPressed = pressedCode === code;
                const isTested = testedKeys.has(code);
                const isStuck = stuckKeys.has(code);
                const isRepeated = repeatedKeys.has(code);

                let keyClasses = 'kb-key';
                if (isPressed) keyClasses += ' pressed';
                else if (isStuck) keyClasses += ' stuck';
                else if (isRepeated) keyClasses += ' repeated';
                else if (isTested) keyClasses += ' tested';

                return (
                  <div key={code} className={keyClasses} title={code + (isStuck ? ' (Stuck)' : '')}>
                    {displayKey(code)}
                    {isStuck && <span className="stuck-label">Stuck!</span>}
                    {isRepeated && <span className="repeated-label">Repeat</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </section>
      </main>

      {/* Info Panel */}
      <section id="info-panel" className={`info-panel${showInfo ? ' expanded' : 'collapsed'}`} aria-hidden={!showInfo}>
        <h2>How to Use</h2>
        <ul>
          <li>Press keys on your physical keyboard to see live detection and testing.</li>
          <li>Keys pressed show up visually on the keyboard and report.</li>
          <li>Keys held longer than 2 seconds are flagged as stuck.</li>
          <li>Repeated keys due to key hold are tracked and displayed.</li>
          <li>Typing stats including WPM and accuracy simulate basic evaluation.</li>
          <li>Switch the light/dark theme for comfort.</li>
          <li>Use the info toggle button to hide or show these instructions.</li>
        </ul>
      </section>

      <footer className="page-footer">
        <p>Advanced Keyboard Tester &copy; 2025 by YourName</p>
      </footer>
    </div>
  );
};

export default AdvancedTypingTestPage;
