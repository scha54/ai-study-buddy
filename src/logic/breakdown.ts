import type { Step, Mode, Priority } from '../types';
import { nanoid } from 'nanoid';

interface TemplateStep {
  title: string;
  description?: string;
  estimateMinutes: number;
  priority: Priority;
}

interface EngineResult {
  steps: Step[];
  trace: string[];
}

const baseSkeleton: TemplateStep[] = [
  { title: 'Clarify requirements', estimateMinutes: 30, priority: 'Medium' },
  { title: 'Gather materials/resources', estimateMinutes: 45, priority: 'Medium' },
  { title: 'Draft or outline plan', estimateMinutes: 60, priority: 'High' },
  { title: 'Execute in manageable chunks', estimateMinutes: 120, priority: 'High' },
  { title: 'Review progress and adjust', estimateMinutes: 30, priority: 'Medium' },
  { title: 'Finalize or submit', estimateMinutes: 45, priority: 'High' },
];

const domainKeywords: { [domain: string]: string[] } = {
  'Study Plan': ['exam', 'study', 'test', 'prepare'],
  'Career Plan': ['resume', 'interview', 'job', 'internship', 'career'],
  'Cleaning Plan': ['clean', 'organize', 'room', 'tidy', 'declutter'],
  'Demo Plan': ['presentation', 'demo', 'hackathon'],
  'Project Plan': ['project', 'app', 'build', 'develop'],
  'Travel Plan': ['trip', 'travel', 'vacation', 'journey'],
};

function matchDomain(goal: string): { domain: string; keywords: string[] } {
  const found: { domain: string; keywords: string[] }[] = [];
  const lower = goal.toLowerCase();
  for (const domain in domainKeywords) {
    const hits = domainKeywords[domain].filter(k => lower.includes(k));
    if (hits.length) {
      found.push({ domain, keywords: hits });
    }
  }
  // pick the domain with the most hits
  if (found.length === 0) {
    return { domain: 'General', keywords: [] };
  }
  found.sort((a, b) => b.keywords.length - a.keywords.length);
  return found[0];
}

export function generateSteps(goal: string, mode: Mode): EngineResult {
  const trace: string[] = [];
  const { domain, keywords } = matchDomain(goal);
  if (domain !== 'General') {
    trace.push(`Matched: ${domain} (keywords: ${keywords.join(', ')})`);
  } else {
    trace.push('Matched: General planning');
  }

  let templates: TemplateStep[] = [...baseSkeleton];

  // Domain-specific adjustments
  if (domain === 'Study Plan') {
    templates = [
      { title: 'Identify subjects/topics', estimateMinutes: 30, priority: 'Medium' },
      { title: 'Gather textbooks/notes', estimateMinutes: 45, priority: 'Medium' },
      { title: 'Create a study schedule', estimateMinutes: 60, priority: 'High' },
      { title: 'Study in sessions', estimateMinutes: 120, priority: 'High' },
      { title: 'Review and practice tests', estimateMinutes: 60, priority: 'High' },
      { title: 'Final revision', estimateMinutes: 45, priority: 'High' },
    ];
  } else if (domain === 'Career Plan') {
    templates = [
      { title: 'Update resume/CV', estimateMinutes: 60, priority: 'High' },
      { title: 'Research companies', estimateMinutes: 45, priority: 'Medium' },
      { title: 'Prepare interview answers', estimateMinutes: 60, priority: 'High' },
      { title: 'Apply to positions', estimateMinutes: 120, priority: 'High' },
      { title: 'Follow up and network', estimateMinutes: 30, priority: 'Medium' },
    ];
  } else if (domain === 'Cleaning Plan') {
    templates = [
      { title: 'Make a checklist of areas', estimateMinutes: 30, priority: 'Medium' },
      { title: 'Gather cleaning supplies', estimateMinutes: 30, priority: 'Low' },
      { title: 'Declutter items', estimateMinutes: 60, priority: 'High' },
      { title: 'Clean surfaces/floors', estimateMinutes: 60, priority: 'High' },
      { title: 'Organize remaining items', estimateMinutes: 45, priority: 'Medium' },
      { title: 'Maintain regularly', estimateMinutes: 30, priority: 'Low' },
    ];
  } else if (domain === 'Demo Plan') {
    templates = [
      { title: 'Define demo goals', estimateMinutes: 30, priority: 'Medium' },
      { title: 'Gather demo materials or code', estimateMinutes: 45, priority: 'Medium' },
      { title: 'Build prototype', estimateMinutes: 120, priority: 'High' },
      { title: 'Practice presentation', estimateMinutes: 60, priority: 'High' },
      { title: 'Gather feedback', estimateMinutes: 30, priority: 'Medium' },
      { title: 'Refine and finalize', estimateMinutes: 60, priority: 'High' },
    ];
  } else if (domain === 'Project Plan') {
    templates = [
      { title: 'Define project scope', estimateMinutes: 45, priority: 'Medium' },
      { title: 'Gather tools/resources', estimateMinutes: 45, priority: 'Medium' },
      { title: 'Design architecture or outline', estimateMinutes: 60, priority: 'High' },
      { title: 'Implement in parts', estimateMinutes: 120, priority: 'High' },
      { title: 'Test and debug', estimateMinutes: 60, priority: 'High' },
      { title: 'Deploy or deliver', estimateMinutes: 60, priority: 'High' },
    ];
  } else if (domain === 'Travel Plan') {
    templates = [
      { title: 'Choose destination', estimateMinutes: 30, priority: 'Medium' },
      { title: 'Book transport/accommodation', estimateMinutes: 60, priority: 'High' },
      { title: 'Plan itinerary', estimateMinutes: 60, priority: 'Medium' },
      { title: 'Pack essentials', estimateMinutes: 45, priority: 'High' },
      { title: 'Arrange travel documents', estimateMinutes: 30, priority: 'High' },
      { title: 'Prepare budget', estimateMinutes: 45, priority: 'Medium' },
    ];
  }

  // Mode adjustment: laziness reduces step count by merging later steps; thorough increases by splitting some
  if (mode === 'Lazy') {
    trace.push('Mode: Lazy (merge steps)');
    // take first 4 steps roughly
    templates = templates.slice(0, 4).map(t => ({
      ...t,
      estimateMinutes: Math.ceil(t.estimateMinutes * 1.5), // larger chunks
    }));
  } else if (mode === 'Balanced') {
    trace.push('Mode: Balanced');
    templates = templates.slice(0, Math.min(templates.length, 8));
  } else if (mode === 'Thorough') {
    trace.push('Mode: Thorough (full breakdown)');
    // maybe split some long steps into two
    const expanded: TemplateStep[] = [];
    templates.forEach(t => {
      if (t.estimateMinutes >= 90) {
        expanded.push({
          title: t.title + ' (part 1)',
          estimateMinutes: Math.ceil(t.estimateMinutes / 2),
          priority: t.priority,
        });
        expanded.push({
          title: t.title + ' (part 2)',
          estimateMinutes: Math.floor(t.estimateMinutes / 2),
          priority: t.priority,
        });
      } else {
        expanded.push(t);
      }
    });
    templates = expanded;
  }

  const steps: Step[] = templates.map(t => ({
    id: nanoid(),
    title: t.title,
    description: t.description,
    estimateMinutes: t.estimateMinutes,
    priority: t.priority,
    completed: false,
  }));

  return { steps, trace };
}

// expose for tests
export const _test = { matchDomain };
