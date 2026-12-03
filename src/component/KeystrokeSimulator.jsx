import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

const KeystrokeSimulator = () => {
  const [difficulty, setDifficulty] = useState('medium');
  const [text, setText] = useState('');
  const [input, setInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [completed, setCompleted] = useState(false);

  const sampleTexts = {
    easy: [
      "The quick brown fox jumps over the lazy dog. This sentence contains all the letters in the English alphabet.",
      "Learning to type is fun and useful. Practice every day to improve your speed and accuracy.",
      "Computers are everywhere today. Being able to type quickly will help you in school and at work."
    ],
    medium: [
      "The ability to type without looking at the keyboard is called touch typing. It's a valuable skill in today's digital world.",
      "Regular practice is essential for improving your typing speed. Try to practice for at least 15 minutes each day.",
      "Typing speed is measured in words per minute (WPM). The average typing speed is about 40 WPM, while professionals often type 65-75 WPM."
    ],
    hard: [
      "The development of typing skills has evolved significantly since the invention of the QWERTY keyboard layout in the 1870s. This layout was designed to prevent mechanical typewriter jams by separating commonly used letter pairs.",
      "Ergonomic considerations are crucial for typists who spend long hours at the keyboard. Proper posture, wrist positioning, and regular breaks can help prevent repetitive strain injuries such as carpal tunnel syndrome.",
      "While the QWERTY layout remains standard, alternative keyboard arrangements like Dvorak and Colemak claim to offer more efficient typing by placing the most commonly used letters on the home row and reducing finger movement."
    ]
  };

  useEffect(() => {
    generateNewText();
  }, [difficulty]);

  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      endTest();
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  useEffect(() => {
    calculateStats();
  }, [input]);

  const generateNewText = () => {
    const texts = sampleTexts[difficulty];
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    setText(randomText);
    resetTest();
  };

  const calculateStats = () => {
    if (!input) return;
    
    // Calculate accuracy
    let correctChars = 0;
    for (let i = 0; i < input.length; i++) {
      if (input[i] === text[i]) correctChars++;
    }
    const newAccuracy = input.length > 0 ? Math.round((correctChars / input.length) * 100) : 0;
    setAccuracy(newAccuracy);
    
    // Calculate WPM (5 characters = 1 word)
    const minutes = (60 - timeLeft) / 60;
    const newWpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;
    setWpm(newWpm);
    
    // Check if completed
    if (input === text) {
      endTest();
    }
  };

  const startTest = () => {
    setIsRunning(true);
    setTimeLeft(60);
    setInput('');
    setCompleted(false);
  };

  const endTest = () => {
    setIsRunning(false);
    setCompleted(true);
  };

  const resetTest = () => {
    setIsRunning(false);
    setTimeLeft(60);
    setInput('');
    setWpm(0);
    setAccuracy(0);
    setCompleted(false);
  };

  const renderText = () => {
    return text.split('').map((char, i) => {
      let className = '';
      if (i < input.length) {
        className = char === input[i] ? 'correct' : 'incorrect';
      } else if (i === input.length) {
        className = 'highlight';
      }
      return <span key={i} className={className}>{char}</span>;
    });
  };

  return (
    <div style={{ 
      fontFamily: "'Arial', sans-serif",
      maxWidth: "800px",
      margin: "0 auto",
      padding: "20px",
      backgroundColor: "#f5f5f5",
      color: "#333",
      lineHeight: "1.6"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "25px",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)"
      }}>
        <h1 style={{ color: "#2c3e50", textAlign: "center", marginBottom: "30px" }}>
          Typing Speed Simulator
        </h1>
        
        <div style={{
          backgroundColor: "#e8f4f8",
          padding: "15px",
          borderRadius: "5px",
          marginBottom: "20px",
          fontSize: "0.9em"
        }}>
          <p><strong>Instructions:</strong> Start typing the text shown below. Your speed and accuracy will be measured. Use the backspace key to correct mistakes. Select a difficulty level to change the challenge.</p>
        </div>
        
        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="difficulty">Select Difficulty:</label>
          <select 
            id="difficulty" 
            value={difficulty} 
            onChange={(e) => setDifficulty(e.target.value)}
            style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ddd", marginLeft: "10px" }}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <button 
            onClick={generateNewText}
            style={{
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              padding: "10px 20px",
              fontSize: "1em",
              borderRadius: "5px",
              cursor: "pointer",
              marginLeft: "10px"
            }}
          >
            New Text
          </button>
        </div>
        
        <div style={{
          fontSize: "1.2em",
          marginBottom: "20px",
          padding: "15px",
          backgroundColor: "#f9f9f9",
          borderRadius: "5px",
          minHeight: "100px",
          border: "1px solid #ddd"
        }}>
          {renderText()}
        </div>
        
        <textarea 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={!isRunning}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "1em",
            border: "2px solid #ddd",
            borderRadius: "5px",
            marginBottom: "15px",
            boxSizing: "border-box"
          }}
          placeholder="Start typing here..."
          rows="4"
        />
        
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
          backgroundColor: "#eaf2f8",
          padding: "15px",
          borderRadius: "5px"
        }}>
          <div style={{ textAlign: "center", flex: "1" }}>
            <div style={{ fontSize: "1.5em", fontWeight: "bold", color: "#2980b9" }}>{wpm}</div>
            <div style={{ fontSize: "0.9em", color: "#7f8c8d" }}>Words/Min</div>
          </div>
          <div style={{ textAlign: "center", flex: "1" }}>
            <div style={{ fontSize: "1.5em", fontWeight: "bold", color: "#2980b9" }}>{accuracy}%</div>
            <div style={{ fontSize: "0.9em", color: "#7f8c8d" }}>Accuracy</div>
          </div>
          <div style={{ textAlign: "center", flex: "1" }}>
            <div style={{ fontSize: "1.5em", fontWeight: "bold", color: "#2980b9" }}>{timeLeft}</div>
            <div style={{ fontSize: "0.9em", color: "#7f8c8d" }}>Seconds Left</div>
          </div>
        </div>
        
        <div>
          <button 
            onClick={startTest}
            disabled={isRunning}
            style={{
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              padding: "10px 20px",
              fontSize: "1em",
              borderRadius: "5px",
              cursor: "pointer",
              marginRight: "10px"
            }}
          >
            {isRunning ? 'Test Running...' : 'Start Test'}
          </button>
          <button 
            onClick={resetTest}
            style={{
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              padding: "10px 20px",
              fontSize: "1em",
              borderRadius: "5px",
              cursor: "pointer",
              marginRight: "10px"
            }}
          >
            Reset
          </button>
          <Link to="/" style={{
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            padding: "10px 20px",
            fontSize: "1em",
            borderRadius: "5px",
            cursor: "pointer",
            textDecoration: "none",
            display: "inline-block"
          }}>
            Back to Home
          </Link>
        </div>
        
        {completed && (
          <div style={{
            textAlign: "center",
            fontSize: "1.5em",
            color: "#27ae60",
            marginTop: "20px"
          }}>
            Test Completed! Well done!
          </div>
        )}
      </div>
    </div>
  );
};

export default KeystrokeSimulator;