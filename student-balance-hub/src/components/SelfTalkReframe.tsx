import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REFRAME_SCENARIOS } from '../data';
import { MessageSquare, Sparkles, CheckCircle, ArrowRight, ArrowLeft, RefreshCw, Layers } from 'lucide-react';
import { ReframeScenario } from '../types';

export default function SelfTalkReframe() {
  const [selectedPreset, setSelectedPreset] = useState<ReframeScenario>(REFRAME_SCENARIOS[0]);
  const [isCustomMode, setIsCustomMode] = useState(false);
  
  // Custom Thought Tracker State
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customThought, setCustomThought] = useState('');
  const [distortionType, setDistortionType] = useState('Catastrophizing (Expecting worst-case scenarios)');
  const [customReframe, setCustomReframe] = useState('');
  const [historyLog, setHistoryLog] = useState<{ thought: string; reframe: string; distortion: string }[]>([]);

  const handleAddCustomLog = () => {
    if (!customThought || !customReframe) return;
    setHistoryLog((prev) => [
      { thought: customThought, reframe: customReframe, distortion: distortionType },
      ...prev
    ]);
    setStep(1);
    setCustomThought('');
    setCustomReframe('');
    setIsCustomMode(false);
  };

  const handlePresetSelect = (id: string) => {
    const preset = REFRAME_SCENARIOS.find((item) => item.id === id);
    if (preset) {
      setSelectedPreset(preset);
    }
  };

  return (
    <div id="self-talk-reframe-card" className="bg-white rounded-3xl p-6 shadow-sm border border-sage-100 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-sage-100 pb-4 mb-5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-800 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-coral-600" />
            Inner Critic Reframer
          </h2>
          <p className="text-xs text-slate-500">
            Learn to reframe repetitive negative worries that exhaust your focus.
          </p>
        </div>
        
        {/* Toggle Preset vs Custom */}
        <button
          id="toggle-reframe-mode"
          onClick={() => {
            setIsCustomMode(!isCustomMode);
            setStep(1);
          }}
          className="text-xs font-semibold px-3.5 py-1.5 rounded-xl border border-sage-200 text-slate-700 bg-sage-50/50 hover:bg-sage-100 transition duration-300 flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {isCustomMode ? "Explore Presets" : "Reflect My Own"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!isCustomMode ? (
          /* Preset Exploration Mode */
          <motion.div
            key="preset"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            className="flex-1 flex flex-col justify-between gap-4"
          >
            {/* Presets List */}
            <div className="grid grid-cols-3 gap-2">
              {REFRAME_SCENARIOS.map((item, idx) => (
                <button
                  key={item.id}
                  id={`preset-btn-${item.id}`}
                  onClick={() => handlePresetSelect(item.id)}
                  className={`py-2 px-3 rounded-2xl text-xs font-medium border text-center transition-all ${
                    selectedPreset.id === item.id
                      ? 'bg-coral-50 border-coral-200 text-coral-700 font-semibold'
                      : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:border-sage-200'
                  }`}
                >
                  Scenario {idx + 1}
                </button>
              ))}
            </div>

            {/* Scenario Display */}
            <div className="bg-sage-50/55 rounded-2xl p-4 border border-sage-100 flex-1">
              <span className="text-[10px] font-mono tracking-wider font-semibold text-coral-600 uppercase">
                Active Scenario: {selectedPreset.situation}
              </span>
              
              {/* Box 1: Negative Statement */}
              <div className="mt-3 bg-white rounded-xl p-3 border border-red-100 text-xs text-slate-700 shadow-sm relative">
                <span className="absolute -top-2 right-3 px-2 py-0.5 bg-coral-500 text-white rounded-full text-[9px] font-bold">
                  Inner Critic Script
                </span>
                <p className="italic leading-relaxed">"{selectedPreset.negativeThought}"</p>
              </div>

              {/* Box 2: Reframed Strategy */}
              <div className="mt-4 bg-white/80 rounded-xl p-3 border border-sage-200 text-xs text-slate-800 shadow-sm relative">
                <span className="absolute -top-2 right-3 px-2 py-0.5 bg-sage-600 text-white rounded-full text-[9px] font-bold">
                  Resilient Thought Reframing
                </span>
                <p className="leading-relaxed text-slate-700">
                  <span className="font-semibold text-sage-700">Balanced View: </span>
                  {selectedPreset.balancedReframer}
                </p>
                <div className="mt-2 text-[10px] bg-sage-100/50 text-sage-800 p-2 rounded-lg font-medium flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-sage-600 shrink-0" />
                  <span>Distortion Type: <strong className="font-bold">{selectedPreset.distortion}</strong></span>
                </div>
              </div>
            </div>

            {/* Practical Action Card */}
            <div className="p-3 bg-coral-50/60 border border-coral-100 rounded-2xl flex items-center gap-3">
              <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center shrink-0 border border-coral-100">
                <Sparkles className="w-4 h-4 text-coral-500" />
              </div>
              <div className="min-w-0">
                <h4 className="text-[11px] font-bold text-coral-700 uppercase tracking-wider">Early Action Strategy</h4>
                <p className="text-xs text-slate-600 truncate">{selectedPreset.actionItem}</p>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Custom Self-Reflection Wizard Mode */
          <motion.div
            key="custom-wizard"
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            className="flex-1 flex flex-col justify-between gap-3"
          >
            {/* Steps Progress Indicator */}
            <div className="flex items-center justify-between px-1 text-[10px] font-semibold text-slate-500 uppercase tracking-widest pb-1">
              <span className={step === 1 ? 'text-coral-600 font-bold' : ''}>1. Capture thought</span>
              <span className="text-slate-300">/</span>
              <span className={step === 2 ? 'text-coral-600 font-bold' : ''}>2. Name Distortion</span>
              <span className="text-slate-300">/</span>
              <span className={step === 3 ? 'text-coral-600 font-bold' : ''}>3. Balance Reframe</span>
            </div>

            <div className="flex-1 flex flex-col justify-center bg-sage-53 rounded-2xl p-4 border border-sage-100 bg-sage-50/30">
              {step === 1 && (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-700">What is the critical or worried voice in your head saying?</label>
                  <textarea
                    id="custom-thought-input"
                    value={customThought}
                    onChange={(e) => setCustomThought(e.target.value)}
                    placeholder="e.g., 'I failed this practice test. I am never going to finish my computer science degree...'"
                    className="w-full h-24 p-2.5 text-xs text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-sage-500 focus:border-sage-500 resize-none"
                  />
                  <div className="flex justify-end">
                    <button
                      id="next-step-1"
                      disabled={!customThought.trim()}
                      onClick={() => setStep(2)}
                      className="px-4 py-1.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-xs font-semibold flex items-center gap-1 disabled:opacity-50 transition cursor-pointer"
                    >
                      Continue
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-700">Select the active cognitive distortion type:</label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      'Catastrophizing (Assuming worst-case outcomes immediately)',
                      'All-or-Nothing (Thinking if you are not perfect, you failed)',
                      'Personalization (Feeling entirely to blame for difficult sets)',
                      'Emotional Reasoning (Feeling like feelings are objective facts)'
                    ].map((distortion) => (
                      <button
                        key={distortion}
                        onClick={() => setDistortionType(distortion)}
                        className={`text-left p-2.5 rounded-xl border text-xs transition ${
                          distortionType === distortion
                            ? 'bg-sage-600/10 border-sage-600 text-slate-800 font-medium'
                            : 'bg-white border-slate-100 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {distortion}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 pt-1">
                    <button
                      onClick={() => setStep(1)}
                      className="px-3 py-1.5 rounded-xl hover:bg-slate-100 text-slate-600 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="px-4 py-1.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      Choose Distortion
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3">
                  <div className="bg-coral-50/70 p-2.5 rounded-xl border border-coral-100 text-xs text-slate-700">
                    <span className="font-semibold text-coral-600">Initial Thought: </span>
                    <span className="italic">"{customThought}"</span>
                  </div>
                  <label className="block text-xs font-semibold text-slate-700">Reframe this into a balanced, supportive statement:</label>
                  <textarea
                    id="custom-reframe-input"
                    value={customReframe}
                    onChange={(e) => setCustomReframe(e.target.value)}
                    placeholder="e.g., 'Getting a bad score is feedback, not a final verdict. I have learned to solve multiple algorithms before. I can review my mistakes and improve step-by-step.'"
                    className="w-full h-20 p-2.5 text-xs text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-sage-500 focus:border-sage-500 resize-none"
                  />
                  <div className="flex justify-between items-center mt-2">
                    <button
                      onClick={() => setStep(2)}
                      className="px-3 py-1.5 rounded-xl hover:bg-slate-100 text-slate-600 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                    <button
                      id="save-custom-reframe"
                      disabled={!customReframe.trim()}
                      onClick={handleAddCustomLog}
                      className="px-4 py-1.5 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50 transition cursor-pointer"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Add to Reframe log
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Custom history list representation */}
            <div className="text-[11px] h-[45px] overflow-y-auto border-t border-slate-100 pt-1">
              {historyLog.length === 0 ? (
                <p className="text-slate-400 italic text-center py-1">Type and reframe your first custom critical script above to build a log.</p>
              ) : (
                <div className="space-y-1.5">
                  {historyLog.map((log, index) => (
                    <div key={index} className="bg-sage-50/50 p-1.5 rounded-lg flex items-center justify-between gap-2 border border-sage-100">
                      <span className="font-medium text-slate-700 truncate max-w-[200px]">Reframed: "{log.reframe}"</span>
                      <span className="text-[9px] px-2 py-0.5 bg-sage-200 text-sage-800 rounded-full font-mono shrink-0">Saved</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
