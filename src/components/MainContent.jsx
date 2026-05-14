import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function MainContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <main className="main-content">
      <div className="card">
        <h2>Welcome to the Theme Switcher App</h2>
        <p>
          This app demonstrates the use of the <strong> React Context API </strong> 
           to manage a global theme state across all components.
        </p>
        <p>Current theme: <strong>{theme === "light" ? "☀️ Light" : "🌙 Dark"}</strong></p>
      </div>

      <div className="card">
        <h2>How It Works</h2>
        <p>
          The <code>ThemeContext</code> provides the current theme and a 
          toggle function to every component in the tree — no prop drilling needed.
        </p>
      </div>

      <div className="card">
        <h2>Features</h2>
        <ul>
          <li>Global theme state via Context API</li>
          <li>Toggle between Light and Dark mode</li>
          <li>Dynamic CSS classes applied based on theme</li>
          <li>Button icon changes based on current theme</li>
        </ul>
      </div>
    </main>
  );
}

export default MainContent;