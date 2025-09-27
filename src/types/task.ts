export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Domingo

export interface Task {
  id: number;
  title: string;
  description?: string;
  dayOfWeek: DayOfWeek;
  category?: string;
  priority: 1 | 2 | 3; // 1=baixa 2=média 3=alta
  dueTime?: number; // epoch millis
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface WeekStats {
  total: number;
  completed: number;
  pending: number;
  completionRate: number; // 0..1
  perDay: { day: DayOfWeek; completed: number; total: number }[];
  perCategory: { category: string; completed: number; total: number }[];
}
