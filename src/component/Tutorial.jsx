import React from "react";
import { useNavigate } from "react-router-dom";  // ✅ Use this if you are using react-router
import "./Tutorial.css";

function Tutorial() {
  const navigate = useNavigate(); // For navigation

  return (
    <div className="tutorial">
      {/* Header */}
      <header className="tutorial-header">
        <div className="container">
          <h1>Speed Typing Master</h1>
          <p>Improve your typing speed and learn useful keyboard shortcuts</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="tutorial-nav">
        <ul className="nav-list">
          <li><a href="#videos" className="nav-link">Typing Videos</a></li>
          <li><a href="#shortcuts" className="nav-link">Keyboard Shortcuts</a></li>
          <li><a href="#tips" className="nav-link">Typing Tips</a></li>
          <li> {/* ✅ Back to Home Button */}
        <div className="back-home-container">
          <button onClick={() => navigate("/")} className="nav-list">
            ⬅ Back to Home
          </button>
        </div></li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="container tutorial-main">

        {/* Videos Section */}
        <section id="videos" className="tutorial-section">
          <h2>Typing Tutorial Videos</h2>
          <p>Watch these videos to improve your typing speed and technique</p>
          <div className="video-grid">
            
            
            
            <VideoCard 
              src="https://www.youtube.com/embed/9U3IhLAnSxM"
              title="Typing Posture Guide"
              desc="Proper ergonomics to prevent strain and improve typing efficiency."
            />
            <VideoCard 
              src="https://www.youtube.com/embed/1ArVtCQqQRE"
              title="Advanced Typing Techniques"
              desc="Take your typing to the next level with these professional techniques."
            />
          </div>
        </section>

        {/* Shortcuts Section */}
        <section id="shortcuts" className="tutorial-section">
          <h2>Essential Windows Keyboard Shortcuts</h2>
          <p>Master these shortcuts to work more efficiently on your computer</p>

          <ShortcutCategory 
            title="Basic Shortcuts"
            shortcuts={[
              ["Ctrl + C", "Copy selected item"],
              ["Ctrl + X", "Cut selected item"],
              ["Ctrl + V", "Paste"],
              ["Ctrl + Z", "Undo an action"],
              ["Ctrl + Y", "Redo an action"],
              ["Ctrl + A", "Select all items"],
            ]}
          />
          <ShortcutCategory 
            title="Window Management"
            shortcuts={[
              ["Alt + Tab", "Switch between open apps"],
              ["Win + D", "Display and hide the desktop"],
              ["Win + ←/→", "Snap window to side of screen"],
              ["Win + ↑/↓", "Maximize/minimize window"],
              ["Alt + F4", "Close the active item"],
              ["Win + L", "Lock your PC"],
            ]}
          />
          <ShortcutCategory 
            title="File Explorer"
            shortcuts={[
              ["Win + E", "Open File Explorer"],
              ["Ctrl + N", "Open new window"],
              ["Alt + D", "Select address bar"],
              ["F2", "Rename selected item"],
              ["F5", "Refresh active window"],
              ["Ctrl + Shift + N", "Create new folder"],
            ]}
          />
          <ShortcutCategory 
            title="Text Editing"
            shortcuts={[
              ["Ctrl + ←/→", "Move cursor by word"],
              ["Shift + ←/→", "Select text character by character"],
              ["Ctrl + Shift + ←/→", "Select text word by word"],
              ["Home/End", "Go to beginning/end of line"],
              ["Ctrl + Home/End", "Go to beginning/end of document"],
              ["Ctrl + Backspace", "Delete previous word"],
            ]}
          />
        </section>

        {/* Tips Section */}
        <section id="tips" className="tutorial-section">
          <h2>Typing Tips & Tricks</h2>
          <div className="video-grid">
            <VideoCard 
              src="https://www.youtube.com/watch?v=QAb3ATOpBpE"
              title="Typing Practice Playlist"
              desc="A complete collection of typing practice sessions for all skill levels."
            />
            <VideoCard 
              src="http://youtube.com/watch?v=tU_AXrvQjpo&t=108s"
              title="Touch Typing Fundamentals"
              desc="Learn the basics of touch typing without looking at the keyboard."
            />
          </div>

          <h3>Additional Tips</h3>
          <ul className="tips-list">
            <li><strong>Practice daily:</strong> Even 15-20 minutes of focused practice can make a difference</li>
            <li><strong>Use proper posture:</strong> Keep your back straight and wrists elevated</li>
            <li><strong>Learn the home row:</strong> Always return your fingers to ASDF and JKL;</li>
            <li><strong>Don't look at the keyboard:</strong> Develop muscle memory by feeling for the keys</li>
            <li><strong>Start slow, then build speed:</strong> Accuracy first, speed will follow</li>
            <li><strong>Use online typing tests:</strong> Regularly test your WPM to track progress</li>
          </ul>
        </section>

       
      </main>

      {/* Footer */}
      <footer className="tutorial-footer">
        <div className="container">
          <p>Speed Typing Master © 2023 | Practice regularly to see improvement!</p>
        </div>
      </footer>
    </div>
  );
}

/* --- Components --- */
function VideoCard({ src, title, desc }) {
  return (
    <div className="video-card">
      <iframe src={src} title={title} className="video-iframe" allowFullScreen></iframe>
      <div className="video-text">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function ShortcutCategory({ title, shortcuts }) {
  return (
    <div className="shortcut-category">
      <h3>{title}</h3>
      <div className="shortcut-list">
        {shortcuts.map(([keys, desc], i) => (
          <div key={i} className="shortcut-item">
            <span className="key-combo">{keys}</span> - {desc}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tutorial;

