import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STRESS_SIGNS, BALANCE_ADVICE } from '../data';
import { AlertTriangle, ShieldCheck, HeartPulse, Sparkles, Brain, Activity, HelpCircle, Flame, Moon, Compass } from 'lucide-react';

interface StressAssessmentProps {
  onScoreChange: (scores: { mental: number; physical: number; social: number; total: number }) => void;
  checkedIds: string[];
  setCheckedIds: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function StressAssessment({ onScoreChange, checkedIds, setCheckedIds }: StressAssessmentProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'mental' | 'physical' | 'social'>('all');
  const [hoveredDescription, setHoveredDescription] = useState<string | null>(null);

  const toggleSign = (id: string) => {
    setCheckedIds((prev) => {
      const updated = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      
      // Calculate scores on update
      const mentalChecked = updated.filter(x => x.startsWith('m')).length;
      const physicalChecked = updated.filter(x => x.startsWith('p')).length;
      const socialChecked = updated.filter(x => x.startsWith('s')).length;
      
      const mentalScore = Math.round((mentalChecked / 4) * 100);
      const physicalScore = Math.round((physicalChecked / 5) * 100);
      const socialScore = Math.round((socialChecked / 5) * 100);
      const totalScore = Math.round((updated.length / STRESS_SIGNS.length) * 100);

      onScoreChange({
        mental: mentalScore,
        physical: physicalScore,
        social: socialScore,
        total: totalScore
      });

      return updated;
    });
  };

  const filteredSigns = useMemo(() => {
    if (activeTab === 'all') return STRESS_SIGNS;
    return STRESS_SIGNS.filter(sign => sign.category === activeTab);
  }, [activeTab]);

  const scores = useMemo(() => {
    const mentalChecked = checkedIds.filter(x => x.startsWith('m')).length;
    const physicalChecked = checkedIds.filter(x => x.startsWith('p')).length;
    const socialChecked = checkedIds.filter(x => x.startsWith('s')).length;
    
    return {
      mental: Math.round((mentalChecked / 4) * 100),
      physical: Math.round((physicalChecked / 5) * 100),
      social: Math.round((socialChecked / 5) * 100),
      total: Math.round((checkedIds.length / STRESS_SIGNS.length) * 100),
    };
  }, [checkedIds]);

  const progressColor = (val: number) => {
    if (val < 25) return 'bg-sage-500';
    if (val < 60) return 'bg-yellow-500';
    return 'bg-coral-500';
  };

  const stressTag = (val: number) => {
    if (val === 0) return { label: 'Optimal Balance', color: 'text-sage-600 bg-sage-100', icon: ShieldCheck };
    if (val < 30) return { label: 'Mild Tension', color: 'text-emerald-700 bg-emerald-50', icon: Compass };
    if (val < 65) return { label: 'Moderate Strain', color: 'text-yellow-700 bg-yellow-50', icon: Flame };
    return { label: 'High Burnout Risk', color: 'text-coral-700 bg-coral-50', icon: AlertTriangle };
  };

  const currentStatus = stressTag(scores.total);
  const StatusIcon = currentStatus.icon;

  return (
    <div id="stress-assessment-card" className="bg-white rounded-3xl p-6 shadow-sm border border-sage-100 flex flex-col h-full">
      {/* Indicator Ring & Info Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-sage-100 pb-5 mb-5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-sage-600" />
            Bio-Social Stress Check-In
          </h2>
          <p className="text-xs text-slate-500">
            Check off the signs you are currently experiencing to monitor stressors early.
          </p>
        </div>

        {/* Real-time Indicator Badge */}
        <div className={`self-start md:self-center px-4 py-2 rounded-2xl flex items-center gap-2 ${currentStatus.color} animate-pulse duration-1000`}>
          <StatusIcon className="w-4 h-4" />
          <span className="font-display font-semibold text-xs tracking-wide">
            {currentStatus.label} ({scores.total}%)
          </span>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex gap-1.5 p-1 bg-sage-50 rounded-xl mb-4 text-xs font-medium">
        {(['all', 'mental', 'physical', 'social'] as const).map((tab) => (
          <button
            key={tab}
            id={`tab-btn-${tab}`}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-1.5 px-3 rounded-lg capitalize transition-all duration-300 ${
              activeTab === tab
                ? 'bg-white text-slate-800 shadow-sm font-semibold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Checklist Area with Infinite Scroll / Scrolling container */}
      <div className="flex-1 overflow-y-auto max-h-[380px] pr-1 select-none space-y-2.5">
        <AnimatePresence mode="popLayout">
          {filteredSigns.map((sign) => {
            const isChecked = checkedIds.includes(sign.id);
            const isMental = sign.category === 'mental';
            const isPhysical = sign.category === 'physical';
            const catColor = isMental ? 'text-purple-600 bg-purple-50' : isPhysical ? 'text-coral-500 bg-coral-50' : 'text-blue-500 bg-blue-50';
            const catTag = isMental ? 'Mental' : isPhysical ? 'Physical' : 'Social';

            return (
              <motion.div
                key={sign.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3 cursor-pointer ${
                  isChecked
                    ? 'bg-sage-50/70 border-sage-200 shadow-xs'
                    : 'bg-white border-slate-100 hover:border-sage-200'
                }`}
                onClick={() => toggleSign(sign.id)}
                onMouseEnter={() => setHoveredDescription(sign.description)}
                onMouseLeave={() => setHoveredDescription(null)}
              >
                <div className="pt-0.5">
                  <div id={`checkbox-${sign.id}`} className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                    isChecked
                      ? 'bg-sage-600 border-sage-600 text-white'
                      : 'border-slate-300 hover:border-slate-400'
                  }`}>
                    {isChecked && (
                      <svg className="w-3.5 h-3.5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-slate-800 text-xs md:text-sm">
                      {sign.label}
                    </span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${catColor}`}>
                      {catTag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1">
                    {sign.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Real-time Category Bars with descriptions */}
      <div className="mt-5 pt-4 border-t border-sage-100 grid grid-cols-3 gap-3">
        <div>
          <div className="flex justify-between text-[11px] mb-1 font-medium text-slate-600">
            <span>Mental</span>
            <span>{scores.mental}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-500 ${progressColor(scores.mental)}`} style={{ width: `${scores.mental}%` }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[11px] mb-1 font-medium text-slate-600">
            <span>Physical</span>
            <span>{scores.physical}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-500 ${progressColor(scores.physical)}`} style={{ width: `${scores.physical}%` }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[11px] mb-1 font-medium text-slate-600">
            <span>Social</span>
            <span>{scores.social}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-500 ${progressColor(scores.social)}`} style={{ width: `${scores.social}%` }}></div>
          </div>
        </div>
      </div>

      {/* Helpful tool-tip indicator */}
      <div className="mt-4 bg-sage-50 px-3 py-2.5 rounded-xl text-[11px] text-slate-600 flex items-start gap-2.5">
        <HelpCircle className="w-4 h-4 text-sage-500 shrink-0 mt-0.5" />
        <span className="leading-normal">
          {hoveredDescription || "Tip: Hover over any stress symptom card to see details of its physical and systemic impact on student life."}
        </span>
      </div>
    </div>
  );
}
