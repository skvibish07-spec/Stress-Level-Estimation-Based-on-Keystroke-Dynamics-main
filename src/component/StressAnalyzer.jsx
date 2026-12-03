import React, { useState, useEffect, useRef } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./StressAnalyzer.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const StressAnalyzer = () => {
  const [inputText, setInputText] = useState("");
  const [keystrokes, setKeystrokes] = useState([]);
  const [baseline, setBaseline] = useState(null);
  const [stressLevel, setStressLevel] = useState("Establishing Baseline");
  const [sessionStart, setSessionStart] = useState(Date.now());
  const [analysisFeatures, setAnalysisFeatures] = useState({});
  const [baselineProgress, setBaselineProgress] = useState(0);
  const inputRef = useRef(null);
  const keyDownTimes = useRef({});
  const lastKeystroke = useRef(0);

  // Research-based stress estimation with individual baseline normalization
  const estimateStressLevel = (features, baselineFeatures) => {
    if (!baselineFeatures) return "Establishing Baseline";
    
    const {
      avgHoldTime,
      avgFlightTime,
      typingSpeed,
      errorRate,
      pauseFrequency,
      holdTimeVariability,
      rhythmConsistency,
      burstiness
    } = features;

    const {
      avgHoldTime: baseHold,
      avgFlightTime: baseFlight,
      typingSpeed: baseSpeed,
      errorRate: baseError,
      pauseFrequency: basePause,
      holdTimeVariability: baseHoldVar,
      rhythmConsistency: baseRhythm,
      burstiness: baseBurst
    } = baselineFeatures;

    // Calculate normalized deviations from baseline (research-based approach)
    const holdTimeDeviation = Math.abs(avgHoldTime - baseHold) / Math.max(baseHold, 1);
    const flightTimeDeviation = Math.abs(avgFlightTime - baseFlight) / Math.max(baseFlight, 1);
    const speedDeviation = Math.abs(typingSpeed - baseSpeed) / Math.max(baseSpeed, 1);
    const errorIncrease = Math.max(0, (errorRate - baseError)) / Math.max(baseError, 0.001);
    const pauseIncrease = Math.max(0, (pauseFrequency - basePause)) / Math.max(basePause, 0.001);
    const variabilityIncrease = Math.max(0, (holdTimeVariability - baseHoldVar)) / Math.max(baseHoldVar, 0.001);
    const rhythmDecrease = Math.max(0, (baseRhythm - rhythmConsistency)) / Math.max(baseRhythm, 0.001);
    const burstinessIncrease = Math.max(0, (burstiness - baseBurst)) / Math.max(baseBurst, 0.001);

    // Weighted composite stress score based on CMU and other research findings
    const stressScore = (
      holdTimeDeviation * 0.12 +        // Dwell time changes under stress
      flightTimeDeviation * 0.18 +      // Flight time most important per research
      speedDeviation * 0.12 +           // Overall typing speed changes
      errorIncrease * 0.22 +            // Error rate increase (backspaces, corrections)
      pauseIncrease * 0.15 +            // Long pause frequency
      variabilityIncrease * 0.10 +      // Hold time variability increases
      rhythmDecrease * 0.06 +           // Rhythm becomes less consistent
      burstinessIncrease * 0.05         // Burst typing patterns
    );

    // Research-informed thresholds (individual-relative)
    if (stressScore > 0.45) return "High Stress";
    if (stressScore > 0.25) return "Moderate Stress"; 
    if (stressScore > 0.12) return "Mild Stress";
    return "Low Stress";
  };

  // Calculate comprehensive keystroke features based on research
  const calculateFeatures = (ksList) => {
    const MIN_KEYSTROKES = 8;
    if (ksList.length < MIN_KEYSTROKES) return null;

    // Filter valid keystrokes (outlier removal based on research)
    const validKeystrokes = ksList.filter(k => 
      k.type === "keystroke" && 
      k.holdTime >= 10 && k.holdTime <= 2000 &&  // Research-based bounds
      k.flightTime >= 0 && k.flightTime <= 5000
    );

    if (validKeystrokes.length < MIN_KEYSTROKES / 2) return null;

    const holdTimes = validKeystrokes.map(k => k.holdTime);
    const flightTimes = validKeystrokes.map(k => k.flightTime).filter(f => f > 0);
    const errors = ksList.filter(k => k.type === "error").length;
    const corrections = ksList.filter(k => k.type === "correction").length;

    // Core timing metrics
    const avgHoldTime = holdTimes.reduce((a, b) => a + b, 0) / holdTimes.length;
    const avgFlightTime = flightTimes.length > 0 ? 
      flightTimes.reduce((a, b) => a + b, 0) / flightTimes.length : 0;

    // Typing speed (characters per minute)
    const sessionDuration = Math.max((Date.now() - sessionStart) / 1000 / 60, 0.1);
    const typingSpeed = inputText.length / sessionDuration;

    // Error metrics (comprehensive)
    const totalKeystrokes = Math.max(validKeystrokes.length, 1);
    const errorRate = (errors + corrections) / totalKeystrokes;

    // Pause analysis (research shows >1000ms indicates hesitation/stress)
    const longPauses = flightTimes.filter(f => f > 1000).length;
    const pauseFrequency = longPauses / Math.max(flightTimes.length, 1);

    // Variability metrics (coefficient of variation)
    const holdTimeStd = Math.sqrt(
      holdTimes.reduce((sum, hold) => sum + Math.pow(hold - avgHoldTime, 2), 0) / 
      Math.max(holdTimes.length - 1, 1)
    );
    const holdTimeVariability = holdTimeStd / Math.max(avgHoldTime, 1);

    // Rhythm consistency (inverse of flight time CV)
    const flightTimeStd = flightTimes.length > 1 ? Math.sqrt(
      flightTimes.reduce((sum, flight) => sum + Math.pow(flight - avgFlightTime, 2), 0) / 
      Math.max(flightTimes.length - 1, 1)
    ) : 0;
    const rhythmConsistency = flightTimes.length > 0 ? 
      Math.max(0, 1 - (flightTimeStd / Math.max(avgFlightTime, 1))) : 0;

    // Burstiness (short flight times followed by long ones indicate stress)
    let burstiness = 0;
    if (flightTimes.length > 2) {
      for (let i = 1; i < flightTimes.length; i++) {
        const ratio = Math.max(flightTimes[i], flightTimes[i-1]) / 
                     Math.max(Math.min(flightTimes[i], flightTimes[i-1]), 1);
        burstiness += ratio > 3 ? 1 : 0;
      }
      burstiness = burstiness / (flightTimes.length - 1);
    }

    return {
      avgHoldTime: Math.round(avgHoldTime * 10) / 10,
      avgFlightTime: Math.round(avgFlightTime * 10) / 10,
      typingSpeed: Math.round(typingSpeed * 10) / 10,
      errorRate: Math.round(errorRate * 1000) / 1000,
      pauseFrequency: Math.round(pauseFrequency * 1000) / 1000,
      holdTimeVariability: Math.round(holdTimeVariability * 1000) / 1000,
      rhythmConsistency: Math.round(rhythmConsistency * 1000) / 1000,
      burstiness: Math.round(burstiness * 1000) / 1000,
      keystrokeCount: validKeystrokes.length,
      errorCount: errors + corrections
    };
  };

  // Enhanced keystroke event handlers
  const handleKeyDown = (e) => {
    // Track all meaningful keys
    if (e.key.length === 1 || ["Backspace", "Delete", "Enter", "Space"].includes(e.key)) {
      keyDownTimes.current[e.code || e.key] = Date.now();
    }
  };

  const handleKeyUp = (e) => {
    const keyCode = e.code || e.key;
    if (keyDownTimes.current[keyCode]) {
      const currentTime = Date.now();
      const holdTime = currentTime - keyDownTimes.current[keyCode];
      const flightTime = lastKeystroke.current > 0 ? 
        keyDownTimes.current[keyCode] - lastKeystroke.current : 0;

      // Record keystroke with comprehensive data
      setKeystrokes(prev => [...prev, {
        key: e.key,
        type: "keystroke",
        holdTime,
        flightTime: Math.max(0, flightTime),
        timestamp: currentTime,
        keyCode
      }]);

      lastKeystroke.current = currentTime;
      delete keyDownTimes.current[keyCode];
    }
  };

  const handleChange = (e) => {
    const newValue = e.target.value;
    const currentTime = Date.now();
    
    // Advanced error detection
    if (newValue.length < inputText.length) {
      // Deletion detected
      setKeystrokes(prev => [...prev, {
        type: "error",
        errorType: "deletion",
        timestamp: currentTime,
        deletedChars: inputText.length - newValue.length
      }]);
    } else if (newValue.length > inputText.length) {
      // Check for potential corrections (rapid backspace followed by typing)
      const timeSinceLastError = currentTime - 
        (keystrokes.filter(k => k.type === "error").pop()?.timestamp || 0);
      
      if (timeSinceLastError < 2000) { // Within 2 seconds of last error
        setKeystrokes(prev => [...prev, {
          type: "correction",
          timestamp: currentTime
        }]);
      }
    }

    setInputText(newValue);
  };

  const resetAnalysis = () => {
    setKeystrokes([]);
    setInputText("");
    setBaseline(null);
    setStressLevel("Establishing Baseline");
    setSessionStart(Date.now());
    setAnalysisFeatures({});
    setBaselineProgress(0);
    lastKeystroke.current = 0;
    keyDownTimes.current = {};
  };

  // Get stress level class for styling
  const getStatusClass = (level) => {
    const levelLower = level.toLowerCase();
    if (levelLower.includes("high")) return "status-high";
    if (levelLower.includes("moderate")) return "status-moderate";
    if (levelLower.includes("mild")) return "status-mild";
    if (levelLower.includes("low")) return "status-low";
    return "status-baseline";
  };

  // Update analysis when keystrokes change
  useEffect(() => {
    const features = calculateFeatures(keystrokes);
    if (features) {
      setAnalysisFeatures(features);
      
      // Update baseline progress
      const targetKeystrokes = 40; // Research suggests 30-50 keystrokes for baseline
      setBaselineProgress(Math.min(100, (features.keystrokeCount / targetKeystrokes) * 100));
      
      // Establish baseline after sufficient data
      if (!baseline && features.keystrokeCount >= targetKeystrokes) {
        setBaseline(features);
        setStressLevel("Baseline Established - Continue Typing");
      } else if (baseline && features.keystrokeCount >= 10) {
        setStressLevel(estimateStressLevel(features, baseline));
      }
    }
  }, [keystrokes, baseline]);

  // Chart configuration
  const chartData = {
    labels: keystrokes
      .filter(k => k.type === "keystroke")
      .map((_, idx) => idx + 1)
      .slice(-50), // Show last 50 keystrokes
    datasets: [
      {
        label: "Hold Time (ms)",
        data: keystrokes
          .filter(k => k.type === "keystroke")
          .map(k => k.holdTime)
          .slice(-50),
        borderColor: "rgb(102, 126, 234)",
        backgroundColor: "rgba(102, 126, 234, 0.1)",
        tension: 0.3,
        yAxisID: "y",
      },
      {
        label: "Flight Time (ms)", 
        data: keystrokes
          .filter(k => k.type === "keystroke")
          .map(k => k.flightTime)
          .slice(-50),
        borderColor: "rgb(118, 75, 162)",
        backgroundColor: "rgba(118, 75, 162, 0.1)",
        tension: 0.3,
        yAxisID: "y1",
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Real-time Keystroke Dynamics Analysis",
        font: { size: 16, weight: "bold" }
      },
      legend: {
        position: "top"
      }
    },
    scales: {
      y: {
        type: "linear",
        display: true,
        position: "left",
        title: { display: true, text: "Hold Time (ms)" }
      },
      y1: {
        type: "linear", 
        display: true,
        position: "right",
        title: { display: true, text: "Flight Time (ms)" },
        grid: { drawOnChartArea: false }
      },
      x: {
        title: { display: true, text: "Keystroke Sequence" }
      }
    }
  };

  return (
    <div className="container">
      <h1>Advanced Keystroke Stress Analyzer</h1>
      <p>
        Type naturally to establish your personal baseline, then continue typing for real-time stress analysis based on research-validated keystroke dynamics.
      </p>
      
      {/* Progress indicator for baseline */}
      {!baseline && (
        <div className="progress-container">
          <div 
            className="progress-bar" 
            style={{ width: `${baselineProgress}%` }}
          ></div>
          <p style={{ textAlign: "center", margin: "0.5rem 0", fontSize: "0.9rem" }}>
            Baseline Progress: {Math.round(baselineProgress)}%
          </p>
        </div>
      )}
      
      <textarea
        className="input-area"
        value={inputText}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        placeholder="Start typing naturally to establish your baseline typing pattern. The system will analyze your keystroke dynamics including timing, rhythm, and error patterns to detect stress levels relative to your personal baseline..."
        ref={inputRef}
      />
      
      <div className="stats">
        <p>
          <strong>Current Status:</strong> 
          <span className={`status-indicator ${getStatusClass(stressLevel)}`}>
            {stressLevel}
          </span>
        </p>
        
        {analysisFeatures.keystrokeCount && (
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-value">{analysisFeatures.keystrokeCount}</div>
              <div className="metric-label">Keystrokes Analyzed</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{analysisFeatures.typingSpeed}</div>
              <div className="metric-label">Chars/Min</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{analysisFeatures.avgHoldTime}</div>
              <div className="metric-label">Avg Hold Time (ms)</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{analysisFeatures.avgFlightTime}</div>
              <div className="metric-label">Avg Flight Time (ms)</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{(analysisFeatures.errorRate * 100).toFixed(1)}%</div>
              <div className="metric-label">Error Rate</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">{(analysisFeatures.rhythmConsistency * 100).toFixed(1)}%</div>
              <div className="metric-label">Rhythm Consistency</div>
            </div>
          </div>
        )}
      </div>

      {/* Chart display */}
      {keystrokes.filter(k => k.type === "keystroke").length > 5 && (
        <div className="chart-container">
          <Line data={chartData} options={chartOptions} />
        </div>
      )}

      <button className="reset-btn" onClick={resetAnalysis}>
        Reset Analysis
      </button>
      
      <div style={{ marginTop: "2rem", fontSize: "0.9rem", color: "#7f8c8d", textAlign: "center" }}>
        <p>
          This analyzer uses research-validated keystroke dynamics including dwell times, flight times, 
          typing rhythm, and error patterns to detect stress relative to your individual baseline.
        </p>
      </div>
    </div>
  );
};

export default StressAnalyzer;
