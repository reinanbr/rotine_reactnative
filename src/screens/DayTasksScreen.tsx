import React, { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';
import { useTaskStore } from '@store/taskStore';
import { TaskItem } from '@components/TaskItem';
import { Text, FAB, SegmentedButtons } from 'react-native-paper';

export const DayTasksScreen: React.FC = () => {
  const { tasks, toggleTask } = useTaskStore();
  const [day, setDay] = useState(new Date().getDay());
  const dayTasks = useMemo(() => tasks.filter(t => t.dayOfWeek === day), [tasks, day]);
  return (
    <View style={{ flex: 1 }}>
      <SegmentedButtons
        value={String(day)}
        onValueChange={v => setDay(Number(v))}
        buttons={[0,1,2,3,4,5,6].map(d => ({ value: String(d), label: ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][d] }))}
        style={{ margin: 8 }}
      />
      <FlatList
        data={dayTasks}
        keyExtractor={i => String(i.id)}
        renderItem={({ item }) => <TaskItem task={item} onToggle={() => toggleTask(item.id)} />}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 32 }}>Sem tarefas.</Text>}
        contentContainerStyle={{ padding: 12, gap: 4 }}
      />
      <FAB icon="plus" style={{ position: 'absolute', right: 16, bottom: 16 }} onPress={() => { /* navegação para criar */ }} />
    </View>
  );
};
