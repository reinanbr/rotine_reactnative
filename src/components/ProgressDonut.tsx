import React from 'react';
import { VictoryPie } from 'victory-native';
import { useTheme } from 'react-native-paper';

interface Props { completed: number; pending: number; }
export const ProgressDonut: React.FC<Props> = ({ completed, pending }) => {
  const theme = useTheme();
  const total = completed + pending;
  return (
    <VictoryPie
      animate
      innerRadius={60}
      padAngle={2}
      colorScale={[theme.colors.success, theme.colors.pending]}
      data={[
        { x: 'Concluídas', y: completed },
        { x: 'Pendentes', y: pending }
      ]}
      labels={({ datum }) => `${datum.x}\n${total ? Math.round((datum.y / total) * 100) : 0}%`}
      style={{ labels: { fill: theme.colors.onSurface, fontSize: 12 } }}
      height={200}
    />
  );
};
