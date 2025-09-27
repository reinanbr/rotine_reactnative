import create from 'zustand';
import { Task, WeekStats } from '@types/task';
import { NativeModules, Platform } from 'react-native';
import { computeStats } from '@utils/stats';

// Bridge nativo (fallback para ambiente web / sem build nativa)
const NativeTaskManager: any = (NativeModules as any)?.TaskManager || {
  getTasks: async () => '[]',
  addTask: async (_json: string) => '{}',
  updateTaskStatus: async () => true,
  getStats: async () => '{}',
  scheduleReminder: async () => true,
};

interface TaskState {
  tasks: Task[];
  stats: WeekStats | null;
  loading: boolean;
  suggestions: string[];
  fetchTasks: () => Promise<void>;
  addTask: (t: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>) => Promise<void>;
  toggleTask: (id: number) => Promise<void>;
  refreshStats: () => Promise<void>;
  generateSuggestions: () => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  stats: null,
  loading: false,
  suggestions: [],
  fetchTasks: async () => {
    set({ loading: true });
    try {
      const raw = await NativeTaskManager.getTasks();
      const list: Task[] = JSON.parse(raw);
      set({ tasks: list, loading: false });
      get().refreshStats();
    } catch (e) {
      set({ loading: false });
      console.warn('Erro ao carregar tarefas', e);
    }
  },
  addTask: async (t) => {
    const payload = { ...t, id: 0, completed: false, createdAt: Date.now(), updatedAt: Date.now() };
    await NativeTaskManager.addTask(JSON.stringify(payload));
    await get().fetchTasks();
  },
  toggleTask: async (id) => {
    const task = get().tasks.find(t => t.id === id);
    if (!task) return;
    await NativeTaskManager.updateTaskStatus(id, !task.completed);
    await get().fetchTasks();
  },
  refreshStats: async () => {
    try {
      if (Platform.OS === 'android' && NativeTaskManager.getStats) {
        const raw = await NativeTaskManager.getStats();
        if (raw && raw !== '{}') {
          set({ stats: JSON.parse(raw) });
          return;
        }
      }
      // fallback JS
      const stats = computeStats(get().tasks);
      set({ stats });
    } catch (e) {
      console.warn('Erro stats', e);
    }
  },
  generateSuggestions: () => {
    const { tasks } = get();
    const now = Date.now();
    const overdue = tasks.filter(t => !t.completed && t.dueTime && t.dueTime < now);
    const highPending = tasks.filter(t => !t.completed && t.priority === 3);
    const byCategory: Record<string, number> = {};
    tasks.forEach(t => { if (!t.completed) byCategory[t.category || 'Outros'] = (byCategory[t.category || 'Outros'] || 0) + 1; });
    const suggestions: string[] = [];
    if (overdue.length) suggestions.push(`${overdue.length} tarefa(s) atrasada(s) — priorize agora.`);
    if (highPending.length > 2) suggestions.push('Divida tarefas de alta prioridade em blocos menores.');
    const maxCat = Object.entries(byCategory).sort((a,b)=>b[1]-a[1])[0];
    if (maxCat && maxCat[1] > 5) suggestions.push(`Categoria "${maxCat[0]}" está sobrecarregada, redistribua.`);
    if (!suggestions.length) suggestions.push('Excelente equilíbrio! Continue assim.');
    set({ suggestions });
  }
}));
