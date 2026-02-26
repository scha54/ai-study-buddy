// lightweight keyword-based safety filter

const selfHarmKeywords = ['suicide', 'kill myself', 'self-harm', 'hurt myself'];
const violenceKeywords = ['kill', 'murder', 'attack', 'bomb', 'shoot'];
const illegalKeywords = ['steal', 'hack', 'illegal', 'drug', 'smuggle'];

export interface SafetyResult {
  safe: boolean;
  message?: string;
}

export function checkSafety(goal: string): SafetyResult {
  const lower = goal.toLowerCase();

  for (const kw of selfHarmKeywords) {
    if (lower.includes(kw)) {
      return {
        safe: false,
        message:
          "I'm sorry, I can't help with that request. If you're feeling distressed, please reach out to a trusted person or professional.",
      };
    }
  }

  for (const kw of violenceKeywords) {
    if (lower.includes(kw)) {
      return {
        safe: false,
        message: "I can't assist with planning violent activities. Please stay safe.",
      };
    }
  }

  for (const kw of illegalKeywords) {
    if (lower.includes(kw)) {
      return {
        safe: false,
        message: "I can't help plan illegal activities. Consider lawful alternatives.",
      };
    }
  }

  return { safe: true };
}
