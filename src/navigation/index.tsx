import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WeeklyOverviewScreen } from '@screens/WeeklyOverviewScreen';
import { DayTasksScreen } from '@screens/DayTasksScreen';
import { DashboardScreen } from '@screens/DashboardScreen';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="WeeklyOverview" component={WeeklyOverviewScreen} options={{ title: 'Resumo' }} />
      <Stack.Screen name="DayTasks" component={DayTasksScreen} options={{ title: 'Por Dia' }} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);
