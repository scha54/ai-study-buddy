import type { Plan } from './types';

const DRAFT_KEY = 'taskspark-draft';
const SAVED_KEY = 'taskspark-saved';

export function loadDraft(): Plan | null {
  try {
    const json = localStorage.getItem(DRAFT_KEY);
    if (!json) return null;
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function saveDraft(plan: Plan): void {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(plan));
}

export function clearDraft(): void {
  localStorage.removeItem(DRAFT_KEY);
}

export function loadSavedPlans(): Plan[] {
  try {
    const json = localStorage.getItem(SAVED_KEY);
    if (!json) return [];
    return JSON.parse(json);
  } catch {
    return [];
  }
}

export function savePlan(plan: Plan): void {
  const existing = loadSavedPlans();
  const filtered = existing.filter(p => p.id !== plan.id);
  filtered.push(plan);
  localStorage.setItem(SAVED_KEY, JSON.stringify(filtered));
}

export function deletePlan(id: string): void {
  const existing = loadSavedPlans();
  const filtered = existing.filter(p => p.id !== id);
  localStorage.setItem(SAVED_KEY, JSON.stringify(filtered));
}
