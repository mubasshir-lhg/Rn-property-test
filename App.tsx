import { FC } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PropertiesScreen } from './src/screens';

const App: FC = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={'dark-content'} />
      <PropertiesScreen />
    </SafeAreaProvider>
  );
}

export default App;
