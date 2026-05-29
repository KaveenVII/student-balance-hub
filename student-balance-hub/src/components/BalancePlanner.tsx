import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Moon, Heart, Users, Compass, AlertTriangle, Check, ShieldCheck, HelpCircle } from 'lucide-react';
import { ScheduleActivity } from '../types';
import { INITIAL_SCHEDULE } from '../data';

const ICON_MAP = {
  BookOpen,
  Moon,
  Heart,
  Users,
  Compass,
};

const CATEGORY_COLORS = {
  academic: { ring: 'border-purple-200 focus:border-purple-500', text: 'text-purple-600', bg: 'bg-purple-50' },
  sleep: { ring: 'border-blue-200 focus:border-blue-500', text: 'text-blue-600', bg: 'bg-blue-50' },
  hobby: { ring: 'border-coral-200 focus:border-coral-500', text: 'text-coral-500', bg: 'bg-coral-50' },
  social: { ring: 'border-emerald-200 focus:border-emerald-500', text: 'text-emerald-600', bg: 'bg-emerald-50' },
  rest: { ring: 'border-amber-200 focus:border-amber-500', text: 'text-amber-600', bg: 'bg-amber-50' }
};

export default function BalancePlanner() {
  const [schedule, setSchedule] = useState<ScheduleActivity[]>(INITIAL_SCHEDULE);

  const totalHours = useMemo(() => {
    return schedule.reduce((sum, item) => sum + item.hours, 0);
  }, [schedule]);

  const handleUpdateHours = (id: string, delta: number) => {
    setSchedule((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newHours = Math.max(0, Math.min(24, item.hours + delta));
          return { ...item, hours: newHours };
        }
        return item;
      })
    );
  };

  // Critical Student Health Alerts based on hours
  const healthAlerts = useMemo(() => {
    const alerts: { type: 'warning' | 'optimal'; text: string; id: string }[] = [];
    const academic = schedule.find((x) => x.category === 'academic')?.hours || 0;
    const sleep = schedule.find((x) => x.category === 'sleep')?.hours || 0;
    const social = schedule.find((x) => x.category === 'social')?.hours || 0;
    const hobby = schedule.find((x) => x.category === 'hobby')?.hours || 0;

    if (totalHours !== 24) {
      alerts.push({
        id: 'budget',
        type: 'warning',
        text: `Schedule error: Total is ${totalHours}h (must be exactly 24h to represent a day).`
      });
    }

    if (academic >= 10) {
      alerts.push({
        id: 'acad',
        type: 'warning',
        text: 'Academic Overload: >10 hrs study blocks increase symptoms of burnout and memory fog.'
      });
    }

    if (sleep < 7) {
      alerts.push({
        id: 'slp',
        type: 'warning',
        text: 'Sleep Deficit: <7 hrs sleep directly causes frequent headaches and weakens your immune defenses.'
      });
    }

    if (social === 0) {
      alerts.push({
        id: 'soc',
        type: 'warning',
        text: 'Social Exhaustion Risk: 0 hrs of connection increases withdrawal, leading directly to mood swings.'
      });
    }

    if (hobby === 0) {
      alerts.push({
        id: 'hob',
        type: 'warning',
        text: 'Cognitive Exhaustion: Skipping dynamic creative pursuits accelerates mental strain.'
      });
    }

    if (totalHours === 24 && academic <= 8 && sleep >= 7 && social >= 1.5 && hobby >= 1.5) {
      alerts.push({
        id: 'perf',
        type: 'optimal',
        text: 'Optimal Balance Achieved! This schedule guarantees a healthy balance of mental, physical, and social restoration.'
      });
    }

    return alerts;
  }, [schedule, totalHours]);

  // Overall Health Score Generator (0-100)
  const balanceIndex = useMemo(() => {
    if (totalHours !== 24) return 0;
    const academic = schedule.find((x) => x.category === 'academic')?.hours || 0;
    const sleep = schedule.find((x) => x.category === 'sleep')?.hours || 0;
    const social = schedule.find((x) => x.category === 'social')?.hours || 0;
    const hobby = schedule.find((x) => x.category === 'hobby')?.hours || 0;

    let score = 100;
    if (academic > 8) score -= (academic - 8) * 10;
    if (sleep < 8) score -= (8 - sleep) * 12;
    if (social < 2) score -= (2 - social) * 15;
    if (hobby < 2) score -= (2 - hobby) * 15;

    return Math.max(10, Math.min(100, Math.round(score)));
  }, [schedule, totalHours]);

  return (
    <div id="balance-planner-card" className="bg-white rounded-3xl p-6 shadow-sm border border-sage-100 flex flex-col h-full justify-between">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between border-b border-sage-100 pb-4 mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-800 flex items-center gap-2">
              <Compass className="w-5 h-5 text-sage-600" />
              Daily Stress Balance Planner
            </h2>
            <p className="text-xs text-slate-500">
              Distribute your 24-hr daily budget to inspect if your routines are sustainable.
            </p>
          </div>
        </div>

        {/* Hour balance status badge */}
        <div className="flex items-center justify-between mb-4 bg-sage-50/50 p-3 rounded-2xl border border-sage-100">
          <div className="text-xs text-slate-700">
            Total Allocated: <strong className={`font-mono font-bold ${totalHours === 24 ? 'text-sage-700' : 'text-coral-600'}`}>{totalHours} / 24 hours</strong>
          </div>
          
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500">Stability Index:</span>
            <span className={`text-xs font-bold font-display px-2 py-0.5 rounded-md ${
              balanceIndex > 75 ? 'bg-sage-100 text-sage-800' : balanceIndex > 45 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
            }`}>
              {totalHours !== 24 ? "Error" : `${balanceIndex}%`}
            </span>
          </div>
        </div>

        {/* List of Time Budget Categories */}
        <div className="space-y-2.5">
          {schedule.map((item) => {
            const IconComponent = ICON_MAP[item.icon as keyof typeof ICON_MAP] || BookOpen;
            const style = CATEGORY_COLORS[item.category];

            return (
              <div
                key={item.id}
                id={`planner-row-${item.id}`}
                className="flex items-center justify-between p-3 rounded-2xl border border-slate-100/80 bg-white shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${style.bg}`}>
                    <IconComponent className={`w-4 h-4 ${style.text}`} />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 text-xs md:text-sm block leading-none mb-1">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-mono tracking-wider text-slate-400 capitalize">
                      {item.category} time
                    </span>
                  </div>
                </div>

                {/* Adjust hours controller */}
                <div className="flex items-center gap-3 bg-slate-50/60 rounded-xl p-1 border border-slate-100">
                  <button
                    id={`decrement-hours-${item.id}`}
                    onClick={() => handleUpdateHours(item.id, -1)}
                    disabled={item.hours <= 0}
                    className="w-6 h-6 px-1 flex items-center justify-center rounded-lg hover:bg-slate-200 text-xs text-slate-600 disabled:opacity-30 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-xs font-bold text-slate-700 min-w-[20px] text-center">
                    {item.hours}h
                  </span>
                  <button
                    id={`increment-hours-${item.id}`}
                    onClick={() => handleUpdateHours(item.id, 1)}
                    disabled={item.hours >= 24}
                    className="w-6 h-6 px-1 flex items-center justify-center rounded-lg hover:bg-slate-200 text-xs text-slate-600 disabled:opacity-30 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Diagnostics Alerts Panel */}
      <div className="mt-4 pt-4 border-t border-sage-100 min-h-[90px]">
        <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-sage-600" />
          Stability Diagnostic Logs
        </h4>
        
        <div className="space-y-1.5 max-h-[100px] overflow-y-auto pr-1">
          <AnimatePresence>
            {healthAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`p-2 rounded-xl text-[11px] flex items-start gap-2 ${
                  alert.type === 'warning'
                    ? 'bg-amber-50 text-amber-800 border border-amber-100'
                    : 'bg-emerald-55 bg-emerald-50 text-emerald-800 border border-emerald-100'
                }`}
              >
                {alert.type === 'warning' ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                ) : (
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={3} />
                )}
                <span className="leading-normal">{alert.text}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
