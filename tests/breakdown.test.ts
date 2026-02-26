import { generateSteps, _test } from '../src/logic/breakdown';
import { Mode } from '../src/types';

describe('breakdown engine', () => {
  it('matches domain keywords correctly', () => {
    const { domain, keywords } = _test.matchDomain('Prepare for exams and study hard');
    expect(domain).toBe('Study Plan');
    expect(keywords).toContain('exam');
  });

  it('creates fewer steps in Lazy mode than Thorough', () => {
    const lazy = generateSteps('Prepare for exams', 'Lazy' as Mode);
    const thorough = generateSteps('Prepare for exams', 'Thorough' as Mode);
    expect(lazy.steps.length).toBeLessThan(thorough.steps.length);
  });

  it('generates deterministic steps based on goal and mode', () => {
    const a = generateSteps('Plan a trip to Paris', 'Balanced' as Mode);
    const b = generateSteps('Plan a trip to Paris', 'Balanced' as Mode);
    // ignore IDs when comparing
    const stripIds = (steps: typeof a.steps) =>
      steps.map(s => ({ ...s, id: 'X' }));
    expect(stripIds(a.steps)).toEqual(stripIds(b.steps));
    expect(a.trace).toEqual(b.trace);
  });

  it('includes reasoning trace entries', () => {
    const { trace } = generateSteps('Build an app project', 'Balanced' as Mode);
    expect(trace.some(t => t.startsWith('Matched:'))).toBe(true);
    expect(trace.some(t => t.includes('Mode'))).toBe(true);
  });
});