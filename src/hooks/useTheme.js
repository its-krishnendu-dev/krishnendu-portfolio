
import { useEffect, useState } from "react";

function getInitialTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  // Use the system theme if the user has not selected one.
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    // Apply the selected theme to the HTML element.
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark",
    );

    // Update the browser's color scheme.
    document.documentElement.style.colorScheme = theme;

    // Save the theme so it remains after refreshing.
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark",
    );
  };

  return {
    theme,
    toggleTheme,
  };
}

export default useTheme;
