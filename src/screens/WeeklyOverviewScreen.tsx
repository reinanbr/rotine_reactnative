import React, { useEffect } from 'react';
import { ScrollView } from 'react-native';
import { useTaskStore } from '@store/taskStore';
import { Text, Button, Card } from 'react-native-paper';
import { ProgressDonut } from '@components/ProgressDonut';
import { BarChartWeekly } from '@components/BarChartWeekly';
import { useNavigation } from '@react-navigation/native';

export const WeeklyOverviewScreen: React.FC = () => {
  const { fetchTasks, stats, tasks, suggestions, generateSuggestions } = useTaskStore();
  const nav = useNavigation();
  useEffect(() => { fetchTasks(); }, []);
  useEffect(() => { generateSuggestions(); }, [tasks]);
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
      <Text variant="headlineSmall">Resumo Semanal</Text>
      {stats && (
        <Card>
          <Card.Content style={{ alignItems: 'center' }}>
            <ProgressDonut completed={stats.completed} pending={stats.pending} />
            <Text>{stats.completed}/{stats.total} concluídas ({Math.round(stats.completionRate * 100)}%)</Text>
          </Card.Content>
        </Card>
      )}
      {stats && (
        <Card>
          <Card.Title title="Por Dia" />
          <Card.Content>
            <BarChartWeekly stats={stats} />
          </Card.Content>
        </Card>
      )}
      <Card>
        <Card.Title title="Sugestões" />
        <Card.Content>
          {suggestions.map((s, i) => (<Text key={i} style={{ marginBottom: 4 }}>• {s}</Text>))}
        </Card.Content>
      </Card>
      <Button mode="contained" onPress={() => nav.navigate('DayTasks' as never)}>Ver por Dia</Button>
    </ScrollView>
  );
};
