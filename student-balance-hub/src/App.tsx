import { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, AlertTriangle, ShieldCheck, HeartPulse, Activity, Brain, Users, Sparkles } from 'lucide-react';
import StressAssessment from './components/StressAssessment';
import SelfTalkReframe from './components/SelfTalkReframe';
import BreathingExercise from './components/BreathingExercise';
import BalancePlanner from './components/BalancePlanner';
import { STRESS_SIGNS } from './data';

export default function App() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [scores, setScores] = useState({
    mental: 0,
    physical: 0,
    social: 0,
    total: 0
  });

  const handleScoreChange = (newScores: typeof scores) => {
    setScores(newScores);
  };

  // Quick stats computed for the summary card
  const activeMentalCount = checkedIds.filter(x => x.startsWith('m')).length;
  const activePhysicalCount = checkedIds.filter(x => x.startsWith('p')).length;
  const activeSocialCount = checkedIds.filter(x => x.startsWith('s')).length;

  return (
    <div id="student-balance-hub-app" className="min-h-screen bg-sage-50 text-slate-800 antialiased py-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-6">
      
      {/* Header & Academic Stress Awareness Banner */}
      <header id="app-hero-header" className="bg-gradient-to-br from-sage-900 to-sage-800 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
        {/* Background ambient light */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-sage-600/20 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 bg-sage-700/50 text-sage-100 px-3 py-1 rounded-full text-xs font-semibold self-start tracking-wider uppercase mb-3 w-fit">
              <GraduationCap className="w-3.5 h-3.5" />
              Global Academic Longevity Study
            </div>
            
            <h1 className="font-display text-2xl md:text-3.5xl font-extrabold tracking-tight leading-tight">
              Student Stress & Balance Companion
            </h1>
            
            <p className="mt-2 text-xs md:text-sm text-sage-200/90 max-w-2xl leading-relaxed">
              Academic stress impacts our minds, our bodies, and our social lives in deep ways. 
              Unmanaged anxiety is one of the leading causes of student dropout worldwide. 
              <strong> Recognizing signs early is the first step toward finding better balance.</strong>
            </p>
          </div>

          {/* Quick Metrics Dashboard Banner block */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 md:min-w-[240px] flex flex-col justify-between gap-3 self-stretch md:self-auto">
            <span className="text-[10px] text-sage-300 font-mono tracking-widest uppercase block mb-1">
              Live Stress Load Indicators
            </span>
            
            <div className="flex items-end justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5 text-purple-300" />
                <span className="text-xs text-sage-100 font-medium">Mental Warning</span>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-purple-500/30 px-1.5 py-0.5 rounded">
                {activeMentalCount}/4 active
              </span>
            </div>

            <div className="flex items-end justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-1.5">
                <HeartPulse className="w-3.5 h-3.5 text-coral-300" />
                <span className="text-xs text-sage-100 font-medium">Physical Strain</span>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-coral-500/30 px-1.5 py-0.5 rounded">
                {activePhysicalCount}/5 active
              </span>
            </div>

            <div className="flex items-end justify-between">
              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-blue-300" />
                <span className="text-xs text-sage-100 font-medium">Social Withdrawal</span>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-blue-500/30 px-1.5 py-0.5 rounded">
                {activeSocialCount}/5 active
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Interactive Workspaces (Dynamic Bento Grid Layout) */}
      <main id="dashboard-widgets-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left column - Clinical Self-Assessment Checklist tool (occupies 5 columns on large screen) */}
        <section className="lg:col-span-5 h-full">
          <StressAssessment
            onScoreChange={handleScoreChange}
            checkedIds={checkedIds}
            setCheckedIds={setCheckedIds}
          />
        </section>

        {/* Right column - Multi-therapeutic Widgets & Schedulers (occupies 7 columns on large screen) */}
        <section className="lg:col-span-7 flex flex-col gap-6 h-full">
          
          {/* Sub Grid splits Planner & Cognitive Tools side-by-side or stacked intelligently */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
            {/* Cognitive Critic Reframing Tool */}
            <div>
              <SelfTalkReframe />
            </div>

            {/* Somatic Animated Breath Ring Ring */}
            <div>
              <BreathingExercise />
            </div>
          </div>

          {/* Core Restorative Sleep/Study Scheduler Grid row below */}
          <div className="flex-1">
            <BalancePlanner />
          </div>

        </section>
      </main>

      {/* Interactive Bottom Research / Safety Disclaimer */}
      <footer id="educational-footer" className="bg-sage-100/50 rounded-2xl p-4 text-center border border-sage-200/50 mt-2">
        <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1 flex-wrap">
          <ShieldCheck className="w-3.5 h-3.5 text-sage-600 inline" />
          <span>If academic worry is severely impacting your safety, sleep, or mood, please reach out to professional university counseling desks.</span>
          <span className="font-semibold text-sage-700">Early recognition preserves balance.</span>
        </p>
      </footer>
    </div>
  );
}
