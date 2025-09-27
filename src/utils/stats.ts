import { Task, WeekStats } from '@types/task';

export function computeStats(tasks: Task[]): WeekStats {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const perDayMap: Record<number, { completed: number; total: number }> = {};
  const perCatMap: Record<string, { completed: number; total: number }> = {};
  tasks.forEach(t => {
    perDayMap[t.dayOfWeek] = perDayMap[t.dayOfWeek] || { completed: 0, total: 0 };
    perDayMap[t.dayOfWeek].total++;
    if (t.completed) perDayMap[t.dayOfWeek].completed++;
    const cat = t.category || 'Outros';
    perCatMap[cat] = perCatMap[cat] || { completed: 0, total: 0 };
    perCatMap[cat].total++;
    if (t.completed) perCatMap[cat].completed++;
  });
  return {
    total,
    completed,
    pending,
    completionRate: total ? completed / total : 0,
    perDay: Object.entries(perDayMap).map(([day, v]) => ({ day: Number(day) as any, ...v })),
    perCategory: Object.entries(perCatMap).map(([category, v]) => ({ category, ...v }))
  };
}
