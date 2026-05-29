import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartPulse, Play, Square, Pause, ChevronRight, Wind } from 'lucide-react';

type BreatheState = 'Inhale' | 'Hold In' | 'Exhale' | 'Hold Out';

interface BreathConfig {
  name: string;
  inhale: number;
  holdIn: number;
  exhale: number;
  holdOut: number;
  description: string;
}

const BREATH_PRESETS: Record<'box' | 'coherent', BreathConfig> = {
  box: {
    name: 'Box Breathing (Focus)',
    inhale: 4,
    holdIn: 4,
    exhale: 4,
    holdOut: 4,
    description: 'Relieves acute panic, calms racing thoughts, and resets attention levels.'
  },
  coherent: {
    name: 'Soothing Rest (Release)',
    inhale: 4,
    holdIn: 0,
    exhale: 6,
    holdOut: 0,
    description: 'Directly downregulates the sympathetic nervous system, helping with headaches, muscle stiffness, and insomnia.'
  }
};

export default function BreathingExercise() {
  const [preset, setPreset] = useState<'box' | 'coherent'>('box');
  const [isActive, setIsActive] = useState(false);
  const [breathePhase, setBreathePhase] = useState<BreatheState>('Inhale');
  const [secondsRemaining, setSecondsRemaining] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);

  const activeConfig = BREATH_PRESETS[preset];
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Restart phases when clicking different presets
  useEffect(() => {
    if (!isActive) {
      setSecondsRemaining(activeConfig.inhale);
      setBreathePhase('Inhale');
    }
  }, [preset, isActive, activeConfig]);

  // High performance visual ticker loop
  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            // Trigger phase transition
            let nextPhase: BreatheState = 'Inhale';
            let nextTime = activeConfig.inhale;

            if (breathePhase === 'Inhale') {
              if (activeConfig.holdIn > 0) {
                nextPhase = 'Hold In';
                nextTime = activeConfig.holdIn;
              } else {
                nextPhase = 'Exhale';
                nextTime = activeConfig.exhale;
              }
            } else if (breathePhase === 'Hold In') {
              nextPhase = 'Exhale';
              nextTime = activeConfig.exhale;
            } else if (breathePhase === 'Exhale') {
              if (activeConfig.holdOut > 0) {
                nextPhase = 'Hold Out';
                nextTime = activeConfig.holdOut;
              } else {
                nextPhase = 'Inhale';
                nextTime = activeConfig.inhale;
                setCompletedCycles((c) => c + 1);
              }
            } else if (breathePhase === 'Hold Out') {
              nextPhase = 'Inhale';
              nextTime = activeConfig.inhale;
              setCompletedCycles((c) => c + 1);
            }

            setBreathePhase(nextPhase);
            return nextTime;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, breathePhase, activeConfig]);

  const handleStartStop = () => {
    if (isActive) {
      setIsActive(false);
      setSecondsRemaining(activeConfig.inhale);
      setBreathePhase('Inhale');
    } else {
      setCompletedCycles(0);
      setSecondsRemaining(activeConfig.inhale);
      setBreathePhase('Inhale');
      setIsActive(true);
    }
  };

  const getRingScale = () => {
    if (!isActive) return 1;
    switch (breathePhase) {
      case 'Inhale': return 1.6; // expanding
      case 'Hold In': return 1.6; // staying large
      case 'Exhale': return 1.0; // shrinking
      case 'Hold Out': return 1.0; // staying small
    }
  };

  const ringColors: Record<BreatheState, string> = {
    'Inhale': 'border-sage-500 shadow-[0_0_25px_rgba(123,158,148,0.4)]',
    'Hold In': 'border-blue-400 shadow-[0_0_25px_rgba(96,165,250,0.4)]',
    'Exhale': 'border-coral-400 shadow-[0_0_25px_rgba(240,112,90,0.4)]',
    'Hold Out': 'border-amber-400 shadow-[0_0_25px_rgba(251,191,36,0.4)]'
  };

  return (
    <div id="breathing-exercise-card" className="bg-white rounded-3xl p-6 shadow-sm border border-sage-100 flex flex-col h-full justify-between">
      {/* Header */}
      <div className="border-b border-sage-100 pb-4 mb-4">
        <h2 className="font-display text-xl font-bold text-slate-800 flex items-center gap-2">
          <Wind className="w-5 h-5 text-sage-600" />
          Somatic Reset Coach
        </h2>
        <p className="text-xs text-slate-500">
          Sync your respiration to reduce muscle strain, calm headaches, and balance focus.
        </p>
      </div>

      {/* Preset select */}
      <div className="flex gap-2 p-1 bg-sage-50 rounded-xl mb-4 text-xs font-semibold">
        <button
          id="btn-preset-box"
          onClick={() => { if (!isActive) setPreset('box'); }}
          className={`flex-1 py-1 px-2.5 rounded-lg text-[11px] transition-all ${
            preset === 'box'
              ? 'bg-white text-slate-800 shadow-sm'
              : 'text-slate-500 hover:text-slate-700 disabled:opacity-50'
          }`}
          disabled={isActive}
        >
          Box Breathing
        </button>
        <button
          id="btn-preset-coherent"
          onClick={() => { if (!isActive) setPreset('coherent'); }}
          className={`flex-1 py-1 px-2.5 rounded-lg text-[11px] transition-all ${
            preset === 'coherent'
              ? 'bg-white text-slate-800 shadow-sm'
              : 'text-slate-500 hover:text-slate-700 disabled:opacity-50'
          }`}
          disabled={isActive}
        >
          Soothing Rest
        </button>
      </div>

      {/* Visual Breathing Ring Panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-2 relative min-h-[170px]">
        {/* Breathing Circle Container */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Animated Glowing Ring */}
          <motion.div
            animate={{ scale: getRingScale() }}
            transition={{ duration: activeConfig[breathePhase === 'Inhale' ? 'inhale' : breathePhase === 'Hold In' ? 'holdIn' : breathePhase === 'Exhale' ? 'exhale' : 'holdOut'] || 1, ease: "easeInOut" }}
            className={`absolute w-16 h-16 rounded-full border-4 ${isActive ? ringColors[breathePhase] : 'border-sage-200'} transition-colors duration-500`}
          />

          <div className="z-10 text-center flex flex-col items-center justify-center">
            {/* Visual indicator of duration remaining */}
            <span className="font-display text-2xl font-bold text-slate-700 tabular-nums">
              {secondsRemaining}s
            </span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">
              {isActive ? breathePhase : "Ready"}
            </span>
          </div>
        </div>

        {/* Counter of completed cycles */}
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] font-mono text-slate-500 uppercase mt-4 tracking-wider flex items-center gap-1"
          >
            <HeartPulse className="w-3 h-3 text-coral-500 animate-pulse" />
            <span>Completed Cycles: {completedCycles}</span>
          </motion.div>
        )}
      </div>

      {/* Controller Buttons & Description */}
      <div className="mt-4 space-y-3">
        <p className="text-[11px] text-slate-500 text-center px-1 leading-relaxed min-h-[32px]">
          {isActive ? `Concentrate on keeping your shoulders relaxed. ${activeConfig.description}` : activeConfig.description}
        </p>

        <button
          id="btn-breathing-control"
          onClick={handleStartStop}
          className={`w-full py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
            isActive
              ? 'bg-slate-200 hover:bg-slate-300 text-slate-700'
              : 'bg-sage-600 hover:bg-sage-700 text-white shadow-xs'
          }`}
        >
          {isActive ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              Reset Breathing Cycle
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              Begin Soothing Cycle
            </>
          )}
        </button>
      </div>
    </div>
  );
}
