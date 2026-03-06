import React, { createContext, useState } from "react";
import { lightTheme, darkTheme } from "../utils/theme";

interface ThemeContextType {
  theme: typeof lightTheme;
  toggleTheme: () => void;
  isDark: boolean;
}

export const ThemeContext = createContext<ThemeContextType>(
  {} as ThemeContextType
);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider
      value={{
        theme: isDark ? darkTheme : lightTheme,
        toggleTheme,
        isDark
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
