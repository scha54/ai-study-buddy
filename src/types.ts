export type Priority = 'Low' | 'Medium' | 'High';

export type Mode = 'Lazy' | 'Balanced' | 'Thorough';

export interface Step {
  id: string;
  title: string;
  description?: string;
  estimateMinutes: number;
  priority: Priority;
  completed: boolean;
}

export interface Plan {
  id: string;
  name: string;
  goal: string;
  mode: Mode;
  steps: Step[];
  createdAt: string; // ISO timestamp
}
