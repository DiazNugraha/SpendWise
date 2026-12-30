import {useColorScheme} from 'nativewind';
import React, {createContext, PropsWithChildren, useContext} from 'react';

export interface IThemeContext {
  isDarkTheme: boolean;
  setTheme: (value: 'light' | 'dark') => void;
}

const ThemeContext = createContext<IThemeContext | null>(null);

const ThemeProvider: React.FC<PropsWithChildren> = ({children}) => {
  const {setColorScheme, colorScheme} = useColorScheme();

  return (
    <ThemeContext.Provider
      value={{
        setTheme: val => setColorScheme(val),
        isDarkTheme: colorScheme === 'dark',
      }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;

export const useThemeProvider = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }

  return context;
};
