import React from 'react';
import { ScrollView } from 'react-native';
import { useTaskStore } from '@store/taskStore';
import { Text } from 'react-native-paper';

export const DashboardScreen: React.FC = () => {
  const { stats } = useTaskStore();
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text variant="headlineSmall">Dashboard (Extender futuramente)</Text>
      {stats && <Text>Total: {stats.total}</Text>}
    </ScrollView>
  );
};
