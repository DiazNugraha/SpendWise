import {NavigationContainer} from '@react-navigation/native';
import {RootNavigator} from '@/routers';
import {AlertProvider, ProfileProvider, ThemeProvider} from './contexts';

export default function Container() {
  return (
    <NavigationContainer>
      <ProfileProvider>
        <AlertProvider>
          <ThemeProvider>
            <RootNavigator />
          </ThemeProvider>
        </AlertProvider>
      </ProfileProvider>
    </NavigationContainer>
  );
}
