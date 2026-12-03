import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./TypingGames.css";

const gamesList = [
  { id: "fallingWords", name: "Shoot Words" },
  { id: "wordScramble", name: "Word Scramble" },
  { id: "zombie", name: "Fend Zombies" },
  { id: "bubble", name: "Pop Bubbles" },
];

// Common word list for games
const wordList = [
  "apple", "banana", "cherry", "dragon", "elephant", "forest", "grape", "house", "island",
  "jungle", "king", "lion", "monkey", "night", "ocean", "panda", "queen", "river", "sun", "tree",
];

// Utility to scramble word letters
function getScrambledWord(word) {
  const arr = word.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join("");
}

const TypingGames = () => {
  const [activeGame, setActiveGame] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [message, setMessage] = useState("");
  const [input, setInput] = useState("");
  const [fallingWords, setFallingWords] = useState([]);
  const [zombies, setZombies] = useState([]);
  const [bubbles, setBubbles] = useState([]);
  const [scrambledWord, setScrambledWord] = useState("");
  const [scrambleAnswer, setScrambleAnswer] = useState("");
  const timerRef = useRef(null);
  const animationFrameRef = useRef(null);
  const inputRef = useRef(null);

  // Clear/reset all game states
  const clearAllGames = () => {
    setFallingWords([]);
    setZombies([]);
    setBubbles([]);
    setScore(0);
    setTimeLeft(30);
    setMessage("");
    setInput("");
    setScrambledWord("");
    setScrambleAnswer("");
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  };

  const backToMenu = () => {
    clearAllGames();
    setActiveGame(null);
  };

  // --- FALLING WORDS GAME ---
  useEffect(() => {
    if (activeGame !== "fallingWords") return;

    clearAllGames();

    const addWordInterval = setInterval(() => {
      setFallingWords((words) => [
        ...words,
        {
          id: Math.random().toString(36).substr(2, 9),
          text: wordList[Math.floor(Math.random() * wordList.length)],
          x: Math.random() * 80 + 10,
          y: 0,
          speed: Math.random() * 0.5 + 0.5,
        },
      ]);
    }, 1800);

    setScore(0);
    setTimeLeft(30);
    setMessage("");

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          clearInterval(addWordInterval);
          timerRef.current = null;
          setMessage(`Game Over! Final Score: ${score}`);
          setFallingWords([]);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    const moveWords = () => {
      setFallingWords((words) => {
        let newWords = words
          .map((w) => ({ ...w, y: w.y + w.speed }))
          .filter((w) => w.y < 100);

        if (newWords.length < words.length) {
          setMessage("You missed a word!");
        }
        return newWords;
      });
      animationFrameRef.current = requestAnimationFrame(moveWords);
    };
    moveWords();

    return () => {
      clearInterval(addWordInterval);
      clearInterval(timerRef.current);
      cancelAnimationFrame(animationFrameRef.current);
      timerRef.current = null;
      animationFrameRef.current = null;
    };
  }, [activeGame]);

  const onFallingInputChange = (e) => {
    const val = e.target.value.trim().toLowerCase();
    setInput(val);
    const matched = fallingWords.find((w) => w.text === val);
    if (matched) {
      setFallingWords((words) => words.filter((w) => w.id !== matched.id));
      setScore((s) => s + matched.text.length * 10);
      setMessage("Great shot!");
      setInput("");
      e.target.value = "";
    }
  };

  // --- WORD SCRAMBLE GAME ---
  useEffect(() => {
    if (activeGame !== "wordScramble") return;

    clearAllGames();

    const newWord = wordList[Math.floor(Math.random() * wordList.length)];
    setScrambleAnswer(newWord);
    setScrambledWord(getScrambledWord(newWord));
    setScore(0);
    setTimeLeft(30);
    setMessage("Unscramble the word!");

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setMessage(`Time's up! Your score: ${score}`);
          setScrambledWord("");
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [activeGame]);

  const onScrambleInputChange = (e) => {
    const val = e.target.value.trim().toLowerCase();
    setInput(val);
    if (val === scrambleAnswer) {
      setScore((s) => s + 20);
      setMessage("Correct! Next word...");
      const newWord = wordList[Math.floor(Math.random() * wordList.length)];
      setScrambleAnswer(newWord);
      setScrambledWord(getScrambledWord(newWord));
      setInput("");
      e.target.value = "";
    }
  };

  // --- ZOMBIE GAME ---
  useEffect(() => {
    if (activeGame !== "zombie") return;

    clearAllGames();

    const addZombieInterval = setInterval(() => {
      setZombies((z) => [
        ...z,
        {
          id: Math.random().toString(36).substr(2, 9),
          word: wordList[Math.floor(Math.random() * wordList.length)],
          health: 10,
          position: Math.random() * 80 + 10,
        },
      ]);
    }, 2500);

    setScore(0);
    setTimeLeft(30);
    setMessage("");

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          clearInterval(addZombieInterval);
          timerRef.current = null;
          setZombies([]);
          setMessage(`Battle Over! Final Score: ${score}`);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
      clearInterval(addZombieInterval);
      timerRef.current = null;
    };
  }, [activeGame]);

  const onZombieInputChange = (e) => {
    const val = e.target.value.trim().toLowerCase();
    setInput(val);
    const hitZombieIndex = zombies.findIndex((z) => z.word === val);
    if (hitZombieIndex >= 0) {
      setZombies((z) => {
        const newZombies = [...z];
        newZombies[hitZombieIndex].health -= 5;
        if (newZombies[hitZombieIndex].health <= 0) {
          newZombies.splice(hitZombieIndex, 1);
          setScore((s) => s + 15);
          setMessage("Zombie eliminated!");
        } else {
          setMessage("Zombie hit!");
        }
        return newZombies;
      });
      setInput("");
      e.target.value = "";
    }
  };

  // --- BUBBLE GAME ---
  useEffect(() => {
    if (activeGame !== "bubble") return;

    clearAllGames();

    setBubbles(
      Array(10)
        .fill(0)
        .map(() => ({
          id: Math.random().toString(36).substring(2, 9),
          letter: String.fromCharCode(65 + Math.floor(Math.random() * 26)),
          x: Math.random() * 90,
          y: Math.random() * 90,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          popped: false,
        }))
    );

    setScore(0);
    setTimeLeft(30);
    setMessage("");

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setMessage(`Game Over! Your Score: ${score}`);
          setBubbles([]);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [activeGame]);

  // Animate bubbles
  useEffect(() => {
    if (activeGame !== "bubble") return;
    let animationId;

    const animate = () => {
      setBubbles((bubs) =>
        bubs.map((b) => {
          if (b.popped) return b;
          let newX = b.x + b.speedX;
          let newY = b.y + b.speedY;
          if (newX < 0 || newX > 90) b.speedX = -b.speedX;
          if (newY < 0 || newY > 90) b.speedY = -b.speedY;
          return {
            ...b,
            x: Math.min(90, Math.max(0, newX)),
            y: Math.min(90, Math.max(0, newY)),
          };
        })
      );
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [activeGame]);

  const onBubbleInputChange = (e) => {
    const val = e.target.value.trim().toUpperCase();
    setInput(val);
    const poppedIndex = bubbles.findIndex((b) => !b.popped && b.letter === val);
    if (poppedIndex >= 0) {
      setBubbles((bubs) => {
        const newBubs = [...bubs];
        newBubs[poppedIndex].popped = true;
        return newBubs;
      });
      setScore((s) => s + 5);
      setMessage("Bubble popped!");
      setInput("");
      e.target.value = "";
    }
  };

  // Autofocus input on game change
  useEffect(() => {
    if (activeGame && inputRef.current) {
      setTimeout(() => inputRef.current && inputRef.current.focus(), 120);
    }
  }, [activeGame]);

  return (
    <div className="typing-games-container">
      {!activeGame ? (
        <>
          <h1 className="games-title">Typing Games Collection</h1>
          <div className="menu-container" role="list">
            {gamesList.map((game) => (
              <button key={game.id} onClick={() => setActiveGame(game.id)} className="menu-button" role="listitem">
                {game.name}
              </button>
            ))}
            <Link to="/" className="menu-button back-home">
              Back to Home
            </Link>
          </div>
        </>
      ) : (
        <div className="game-container" aria-live="polite">
          <button className="back-button" onClick={backToMenu} aria-label="Back to Games Menu">
            ⬅ Games Menu
          </button>
          <h2 className="game-title">{gamesList.find((g) => g.id === activeGame)?.name}</h2>

          {/* Falling Words */}
          {activeGame === "fallingWords" && (
            <>
              <div className="falling-game-area" aria-label="Falling Words Game">
                {fallingWords.map(({ id, text, x, y }) => (
                  <span key={id} className="falling-word" style={{ left: `${x}%`, top: `${y}%` }}>
                    {text}
                  </span>
                ))}
              </div>
              <input
                placeholder="Type a word and press space or enter..."
                onChange={onFallingInputChange}
                className="game-input"
                value={input}
                ref={inputRef}
                spellCheck={false}
              />
            </>
          )}

          {/* Word Scramble */}
          {activeGame === "wordScramble" && (
            <>
              <div className="scramble-word-display">{scrambledWord}</div>
              <input
                placeholder="Type the unscrambled word"
                onChange={onScrambleInputChange}
                className="game-input"
                value={input}
                ref={inputRef}
                spellCheck={false}
                autoComplete="off"
              />
            </>
          )}

          {/* Zombie Game */}
          {activeGame === "zombie" && (
            <>
              <div className="zombie-game-area" aria-label="Zombie Attack Area">
                {zombies.length === 0 ? (
                  <div className="zombie-empty">No zombies on screen yet...</div>
                ) : (
                  zombies.map(({ id, word, health }) => (
                    <div key={id} className="zombie-word" title={`Zombie word: ${word}, Health: ${health}`}>
                      {word}
                      <div className="zombie-health">HP: {health}</div>
                    </div>
                  ))
                )}
              </div>
              <input
                placeholder="Type zombie word to fend them off..."
                onChange={onZombieInputChange}
                className="game-input"
                value={input}
                ref={inputRef}
                spellCheck={false}
              />
            </>
          )}

          {/* Bubble Game */}
          {activeGame === "bubble" && (
            <>
              <div className="bubble-game-area" aria-label="Bubbles Floating Game Area">
                {bubbles.map(
                  ({ id, letter, x, y, popped }) =>
                    !popped && (
                      <span key={id} className="bubble-letter" style={{ left: `${x}%`, top: `${y}%` }} title={`Type letter: ${letter}`}>
                        {letter}
                      </span>
                    )
                )}
              </div>
              <input
                placeholder="Type bubble letter to pop it..."
                onChange={onBubbleInputChange}
                className="game-input"
                value={input}
                ref={inputRef}
                spellCheck={false}
              />
            </>
          )}

          <div className="game-message" role="status" aria-live="polite">
            {message}
          </div>
          <div className="score-timer">
            <div>Score: {score}</div>
            <div>Time Left: {timeLeft}s</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TypingGames;
