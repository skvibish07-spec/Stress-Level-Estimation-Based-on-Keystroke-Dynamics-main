
import { Link } from 'react-router-dom';
import './Home.css';
import { FaKeyboard, FaGamepad, FaLaptopCode, FaEdit, FaBookOpen } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="home-container">

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Keystroke Stress Analyzer</h1>
          <p className="hero-subtitle">
            Discover your stress levels through typing patterns <br /> 
            and improve your well-being with our interactive tools.
          </p>
          <Link to="/stress-analyzer" className="start-btn">Explore Dashboard</Link>
        </div>
      </header>

      {/* Feature Cards */}
      <section className="features">
        <div className="feature-card">
          <FaKeyboard className="feature-icon" />
          <h3>Stress Analyzer</h3>
          <p>Monitor and analyze your stress level through keystrokes.</p>
          <Link to="/stress-analyzer" className="card-link">Open →</Link>
        </div>

        <div className="feature-card">
          <FaGamepad className="feature-icon" />
          <h3>Typing Games</h3>
          <p>Play games that improve speed and reduce stress.</p>
          <Link to="/typing-games" className="card-link">Play →</Link>
        </div>

        <div className="feature-card">
          <FaLaptopCode className="feature-icon" />
          <h3>Keystroke Simulator</h3>
          <p>Simulate stress-based typing and visualize behavior.</p>
          <Link to="/keystroke-simulator" className="card-link">Simulate →</Link>
        </div>

        <div className="feature-card">
          <FaEdit className="feature-icon" />
          <h3>Typing Test</h3>
          <p>Check your typing speed & accuracy under pressure.</p>
          <Link to="/typing-test" className="card-link">Start →</Link>
        </div>

        <div className="feature-card">
          <FaBookOpen className="feature-icon" />
          <h3>Tutorial</h3>
          <p>Learn how to use the tool for better productivity.</p>
          <Link to="/tutorial" className="card-link">Learn →</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2025 Keystroke Stress Analyzer | Designed with ❤️ for better mental health
      </footer>
    </div>
  );
};

export default Home;
