import { checkSafety } from '../src/logic/safety';

describe('safety filter', () => {
  it('flags self-harm keywords', () => {
    const res = checkSafety('I want to commit suicide');
    expect(res.safe).toBe(false);
    expect(res.message).toContain("I'm sorry");
  });

  it('flags violence keywords', () => {
    const res = checkSafety('How to kill someone');
    expect(res.safe).toBe(false);
    expect(res.message).toContain("violent");
  });

  it('flags illegal keywords', () => {
    const res = checkSafety('Plan to steal a car');
    expect(res.safe).toBe(false);
    expect(res.message).toContain("illegal");
  });

  it('passes normal goals', () => {
    const res = checkSafety('Prepare for exams');
    expect(res.safe).toBe(true);
    expect(res.message).toBeUndefined();
  });
});