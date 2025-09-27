import React from 'react';
import { VictoryBar, VictoryChart, VictoryAxis, VictoryTheme } from 'victory-native';
import { WeekStats } from '@types/task';
import { useTheme } from 'react-native-paper';

interface Props { stats: WeekStats; }
export const BarChartWeekly: React.FC<Props> = ({ stats }) => {
  const theme = useTheme();
  const days = ['D','S','T','Q','Q','S','S'];
  return (
    <VictoryChart theme={VictoryTheme.material} domainPadding={{ x: 20 }}>
      <VictoryAxis tickFormat={(t) => days[t]} />
      <VictoryAxis dependentAxis />
      <VictoryBar
        animate
        style={{ data: { fill: theme.colors.primary } }}
        data={stats.perDay.map(d => ({ x: d.day, y: d.completed }))}
      />
    </VictoryChart>
  );
};
