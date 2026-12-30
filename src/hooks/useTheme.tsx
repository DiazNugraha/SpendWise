import {useThemeProvider} from '@/contexts/ThemeProvider';

const useTheme = () => {
  const providerContext = useThemeProvider();
  return providerContext;
};

export default useTheme;
