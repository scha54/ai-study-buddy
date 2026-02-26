import type { Step } from '../types';

interface Session {
  name: string;
  steps: Step[];
  totalMinutes: number;
}

export function suggestSchedule(steps: Step[]): Session[] {
  const total = steps.reduce((sum, s) => sum + s.estimateMinutes, 0);
  if (total <= 120) {
    return [{ name: 'Today', steps, totalMinutes: total }];
  }
  // split into 3-5 sessions of roughly even time
  const sessions: Session[] = [];
  const target = Math.ceil(total / 4);
  let current: Step[] = [];
  let currentSum = 0;
  let idx = 1;
  steps.forEach(step => {
    if (currentSum + step.estimateMinutes > target && current.length > 0) {
      sessions.push({ name: `Session ${idx++}`, steps: current, totalMinutes: currentSum });
      current = [];
      currentSum = 0;
    }
    current.push(step);
    currentSum += step.estimateMinutes;
  });
  if (current.length) {
    sessions.push({ name: `Session ${idx}`, steps: current, totalMinutes: currentSum });
  }
  return sessions;
}

export type { Session };
