import React from 'react';
import { PaperProvider } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import { lightTheme, darkTheme } from '@theme/index';
import { RootNavigator } from '@navigation/index';

const App = () => {
  const scheme = useColorScheme();
  return (
    <PaperProvider theme={scheme === 'dark' ? darkTheme : lightTheme}>
      <RootNavigator />
    </PaperProvider>
  );
};
export default App;
