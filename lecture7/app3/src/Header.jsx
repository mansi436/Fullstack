import ThemeContext from "./context/ThemeContext";

function Header() {
  const { theme, setTheme } = ThemeContext.useContext();

  return (
    <header>
      <h1>My App</h1>
      <p>Current Theme: {theme}</p>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </header>
  );
}

export default Header;
