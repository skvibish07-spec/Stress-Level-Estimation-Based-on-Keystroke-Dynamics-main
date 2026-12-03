import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './component/Home';
import TypingGame from './component/TypingGame';
import KeystrokeSimulator from './component/KeystrokeSimulator';
import TypingTest from './component/TypingTest';
import Tutorial from './component/Tutorial';
import StressAnalyzer from './component/StressAnalyzer';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stress-analyzer" element={<StressAnalyzer />} />
        <Route path="/typing-games" element={<TypingGame />} />
        <Route path="/keystroke-simulator" element={<KeystrokeSimulator />} />
        <Route path="/typing-test" element={<TypingTest />} />
        <Route path="/tutorial" element={<Tutorial />} />
      </Routes>
    </Router>
  );
}

export default App;