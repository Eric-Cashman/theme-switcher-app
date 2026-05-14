import { useContext } from "react";
import { ThemeContext, ThemeProvider } from "./ThemeContext";
import Navbar from "./components/Navbar";
import MainContent from "./components/MainContent";
import "./App.css";

function AppContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme === "dark" ? "dark-mode" : "light-mode"}>
      <Navbar />
      <MainContent />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;