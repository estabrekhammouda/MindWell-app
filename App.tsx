import { MoodProvider } from './context/MoodContext';
import { AuthProvider } from './context/AuthContext';
import AppNavigator from './app/_layout';

export default function App() {
  return (
    <AuthProvider>
      <MoodProvider>
        <AppNavigator />
      </MoodProvider>
    </AuthProvider>
  );
}