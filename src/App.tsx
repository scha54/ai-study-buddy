import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import './App.css';
import type { Step, Mode, Plan } from './types';
import { generateSteps } from './logic/breakdown';
import { checkSafety } from './logic/safety';
import { suggestSchedule } from './logic/schedule';
import GoalInput from './components/GoalInput';
import ModeSelector from './components/ModeSelector';
import StepList from './components/StepList';
import PlanManager from './components/PlanManager';
import Header from './components/Header';
import Toast from './components/Toast';
import {
  loadDraft,
  saveDraft,
  clearDraft,
  loadSavedPlans,
  savePlan as storageSavePlan,
  deletePlan as storageDeletePlan,
} from './storage';

function App() {
  const [goal, setGoal] = useState('');
  const [mode, setMode] = useState<Mode>('Balanced');
  const [steps, setSteps] = useState<Step[]>([]);
  const [trace, setTrace] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [safetyMsg, setSafetyMsg] = useState<string | null>(null);
  const [savedPlans, setSavedPlans] = useState<Plan[]>([]);
  const [currentPlan, setCurrentPlan] = useState<Plan | null>(null);
  const [schedule, setSchedule] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setGoal(draft.goal);
      setMode(draft.mode);
      setSteps(draft.steps);
      setCurrentPlan(draft);
    }
    setSavedPlans(loadSavedPlans());
  }, []);

  useEffect(() => {
    if (currentPlan) {
      saveDraft(currentPlan);
    }
  }, [currentPlan]);

  const handleGenerate = () => {
    setSafetyMsg(null);
    const safety = checkSafety(goal);
    if (!safety.safe) {
      setSafetyMsg(safety.message || 'Unsafe goal');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = generateSteps(goal, mode);
      setSteps(res.steps);
      setTrace(res.trace);
      const plan: Plan = {
        id: Date.now().toString(),
        name: '',
        goal,
        mode,
        steps: res.steps,
        createdAt: new Date().toISOString(),
      };
      setCurrentPlan(plan);
      setSchedule(suggestSchedule(res.steps));
      setLoading(false);
    }, 200);
  };

  const handleSetSteps = (s: Step[]) => {
    setSteps(s);
    if (currentPlan) {
      setCurrentPlan({ ...currentPlan, steps: s });
      setSchedule(suggestSchedule(s));
    }
  };

  const savePlan = (plan: Plan) => {
    storageSavePlan(plan);
    setSavedPlans(loadSavedPlans());
    setToast('Plan saved');
  };

  const loadPlan = (plan: Plan) => {
    setGoal(plan.goal);
    setMode(plan.mode);
    setSteps(plan.steps);
    setCurrentPlan(plan);
    setTrace([]);
    setSchedule(suggestSchedule(plan.steps));
  };

  const deletePlan = (id: string) => {
    storageDeletePlan(id);
    setSavedPlans(loadSavedPlans());
    setToast('Plan deleted');
  };

  const exportPlan = () => {
    if (!currentPlan) return;
    const blob = new Blob([JSON.stringify(currentPlan, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentPlan.name || 'plan'}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importPlan = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
      try {
        const obj = JSON.parse(evt.target?.result as string);
        if (obj && obj.goal && obj.steps) {
          loadPlan(obj as Plan);
          setToast('Imported plan');
        } else {
          setToast('Invalid plan file');
        }
      } catch {
        setToast('Invalid JSON');
      }
    };
    reader.readAsText(file);
  };

  const reset = () => {
    setGoal('');
    setMode('Balanced');
    setSteps([]);
    setTrace([]);
    setSchedule(null);
    setCurrentPlan(null);
    clearDraft();
  };

  return (
    <div className="App">
      <Header />
      {safetyMsg && <Toast message={safetyMsg} onClose={() => setSafetyMsg(null)} />}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <p className="notice">
        <em>Safety &amp; Scope:</em> TaskSpark provides general planning suggestions only. It does not give medical, legal, or financial advice. If you have urgent needs, contact a professional.
      </p>
      <GoalInput goal={goal} setGoal={setGoal} onSubmit={handleGenerate} loading={loading} />
      <ModeSelector mode={mode} setMode={setMode} />
      <StepList steps={steps} setSteps={handleSetSteps} />
      {schedule && (
        <section className="schedule">
          <h2>Schedule suggestion</h2>
          {schedule.map((s: any) => (
            <div key={s.name}>
              <strong>{s.name} ({s.totalMinutes}min):</strong>{' '}
              {s.steps.map((st: any) => st.title).join(', ')}
            </div>
          ))}
        </section>
      )}
      <PlanManager currentPlan={currentPlan} savePlan={savePlan} loadPlan={loadPlan} deletePlan={deletePlan} />
      <div className="saved-plans">
        <h2>Saved Plans</h2>
        {savedPlans.map(p => (
          <div key={p.id} className="saved-plan">
            <span>{p.name || '(unnamed)'} - {new Date(p.createdAt).toLocaleString()}</span>
            <button onClick={() => loadPlan(p)}>Load</button>
            <button onClick={() => deletePlan(p.id)}>Delete</button>
          </div>
        ))}
      </div>
      <div className="actions">
        <button onClick={exportPlan} disabled={!currentPlan}>Export JSON</button>
        <input type="file" accept="application/json" onChange={importPlan} />
        <button onClick={reset}>Reset / Clear</button>
      </div>
      {trace.length > 0 && (
        <details className="trace">
          <summary>Reasoning trace</summary>
          <ul>
            {trace.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export default App;
