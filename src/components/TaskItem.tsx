import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Checkbox, Text, useTheme } from 'react-native-paper';
import { Task } from '@types/task';

interface Props { task: Task; onToggle: () => void; }

export const TaskItem: React.FC<Props> = ({ task, onToggle }) => {
  const theme = useTheme();
  const overdue = !task.completed && task.dueTime && task.dueTime < Date.now();
  return (
    <View style={[styles.row, overdue && { borderLeftColor: theme.colors.danger, borderLeftWidth: 4 }]}>      
      <Checkbox status={task.completed ? 'checked' : 'unchecked'} onPress={onToggle} />
      <View style={{ flex: 1 }}>
        <Text variant="titleSmall" style={task.completed ? styles.completed : undefined}>{task.title}</Text>
        {task.description ? <Text variant="bodySmall" style={styles.desc}>{task.description}</Text> : null}
        {overdue && <Text variant="labelSmall" style={{ color: theme.colors.danger }}>Atrasada</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 8, gap: 8 },
  completed: { textDecorationLine: 'line-through', opacity: 0.6 },
  desc: { opacity: 0.7 }
});
