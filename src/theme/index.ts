import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6750A4',
    secondary: '#625B71',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    success: '#2e7d32',
    pending: '#ed6c02',
    danger: '#d32f2f'
  }
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#D0BCFF',
    secondary: '#CCC2DC',
    background: '#121212',
    surface: '#1E1E1E',
    success: '#81c784',
    pending: '#ffb74d',
    danger: '#e57373'
  }
};
