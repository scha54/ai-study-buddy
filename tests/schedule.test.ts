import { suggestSchedule } from '../src/logic/schedule';
import { Step } from '../src/types';

describe('schedule suggestions', () => {
  it('suggests today when total <=120', () => {
    const steps: Step[] = [
      { id: '1', title: 'A', estimateMinutes: 60, priority: 'Low', completed: false },
      { id: '2', title: 'B', estimateMinutes: 60, priority: 'Low', completed: false },
    ];
    const s = suggestSchedule(steps);
    expect(s.length).toBe(1);
    expect(s[0].name).toBe('Today');
  });
  it('splits into at least two sessions if over 120', () => {
    const steps: Step[] = [];
    for (let i = 0; i < 10; i++) {
      steps.push({ id: String(i), title: "x", estimateMinutes: 60, priority: 'Low', completed: false });
    }
    const s = suggestSchedule(steps);
    expect(s.length).toBeGreaterThanOrEqual(2);
  });
});