import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { AlRasheedLightTheme, AlRasheedDarkTheme, AlRasheedTheme } from '../constants/navigationTheme';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: AlRasheedTheme;
  themeMode: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultThemeMode?: ThemeMode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultThemeMode = 'system',
}) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>(defaultThemeMode);
  const [isDark, setIsDark] = useState(false);

  // Determine if dark mode is active
  useEffect(() => {
    const shouldBeDark =
      themeMode === 'dark' ||
      (themeMode === 'system' && systemColorScheme === 'dark');
    setIsDark(!!shouldBeDark);
  }, [themeMode, systemColorScheme]);

  const toggleTheme = () => {
    setThemeModeState((prev) => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'light';
      return systemColorScheme === 'dark' ? 'light' : 'dark';
    });
  };

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
  };

  const theme = isDark ? AlRasheedDarkTheme : AlRasheedLightTheme;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeMode,
        isDark,
        toggleTheme,
        setThemeMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const useThemedStyles = <T extends Record<string, any>>(
  styles: { light: T; dark: T } | ((isDark: boolean) => T)
): T => {
  const { isDark } = useTheme();
  
  if (typeof styles === 'function') {
    return styles(isDark);
  }
  
  return isDark ? styles.dark : styles.light;
};
