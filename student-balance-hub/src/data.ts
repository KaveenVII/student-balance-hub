import { StressSign, ReframeScenario, ScheduleActivity } from './types';

export const STRESS_SIGNS: StressSign[] = [
  // Mental Signs
  {
    id: 'm1',
    category: 'mental',
    label: 'Constant Anxiety & Worry',
    description: 'Feeling trapped in a cycle of worry, unable to quiet your thoughts about grades, exams, or deadlines.'
  },
  {
    id: 'm2',
    category: 'mental',
    label: 'Difficulty Concentrating',
    description: 'Finding it extremely hard to focus on schoolwork, taking twice as long as usual to complete assignments.'
  },
  {
    id: 'm3',
    category: 'mental',
    label: 'Negative Self-Talk',
    description: 'A constant inner critic telling you you are not smart enough or wearing down your confidence.'
  },
  {
    id: 'm4',
    category: 'mental',
    label: 'Burnout & Exhaustion',
    description: 'A state of total emotional, physical, and mental exhaustion, feeling detached from your studies.'
  },

  // Physical Signs
  {
    id: 'p1',
    category: 'physical',
    label: 'Frequent Headaches & Tension',
    description: 'Physical strain registering as persistent headaches, shoulder stiffness, or muscle soreness.'
  },
  {
    id: 'p2',
    category: 'physical',
    label: 'Deep Fatigue',
    description: 'Feeling completely drained even after minimal physical activity, with rest failing to restore your energy.'
  },
  {
    id: 'p3',
    category: 'physical',
    label: 'Messed up Sleep Patterns',
    description: 'Insomnia, lying awake worrying about academic tasks, or waking up feeling unrefreshed.'
  },
  {
    id: 'p4',
    category: 'physical',
    label: 'Weakened Immune System',
    description: 'Getting sick, catching colds, or suffering from persistent minor ailments more frequently.'
  },
  {
    id: 'p5',
    category: 'physical',
    label: 'Appetite Changes',
    description: 'Eating significantly more (stress-eating) or losing your appetite entirely under pressure.'
  },

  // Social Signs
  {
    id: 's1',
    category: 'social',
    label: 'Withdrawing from Friends',
    description: 'Isolating yourself, cancelling plans, or pulling away from peers because social interaction feels exhausting.'
  },
  {
    id: 's2',
    category: 'social',
    label: 'Relationship Conflicts',
    description: 'Unusual friction, arguments, or difficulty maintaining warm connections with family and peers.'
  },
  {
    id: 's3',
    category: 'social',
    label: 'Low Interactive Engagement',
    description: 'Avoiding class participation, group discussions, or dropping out of school activities and clubs.'
  },
  {
    id: 's4',
    category: 'social',
    label: 'Mood Swings & Irritability',
    description: 'Feeling quick to anger, snap, or experiencing unpredictable waves of frustration over minor setbacks.'
  },
  {
    id: 's5',
    category: 'social',
    label: 'Dropping Loved Hobbies',
    description: 'Abandoning creative, athletic, or recreational pursuits that once brought you joy because you feel too drained.'
  }
];

export const REFRAME_SCENARIOS: ReframeScenario[] = [
  {
    id: 'r1',
    situation: 'Studying for a critical final exam',
    distortion: 'Catastrophizing & All-or-Nothing',
    negativeThought: "If I don't get an A on this exam, I'm going to fail college, never find a good job, and disappoint my family completely.",
    balancedReframer: "This is one major exam, but it doesn't define my entire intelligence or future potential. Doing my best is what matters. My family cares about my well-being, and there are always multiple paths to success.",
    actionItem: "Set a timer to study for 45 minutes, then take a mandatory 15-minute screen-free walk to relieve tension."
  },
  {
    id: 'r2',
    situation: 'Struggling with a hard course project',
    distortion: 'Personalization & Inner Critic',
    negativeThought: "Everyone else seems to understand this instantly. I'm just not cut out for this subject and must be the impostor in the room.",
    balancedReframer: "Everyone struggles in different ways, and most people mask their difficulties. Struggling is a natural part of the learning curve, not a sign of low intelligence. Asking for help is a sign of strength.",
    actionItem: "Write down 2 specific questions and email the professor/TA or ask a classmate for secondary support."
  },
  {
    id: 'r3',
    situation: 'Taking time off to rest',
    distortion: 'Should Statements & Guilt Trip',
    negativeThought: "I shouldn't be relaxing right now. Every second I'm not studying is another second I'm letting my grades slide and wasting my potential.",
    balancedReframer: "Rest is not a luxury or a waste of time; it is a clinical prerequisite for learning. My brain consolidates knowledge and resets cortisol levels during rest. Rest is study-supportive.",
    actionItem: "Commit to a 20-minute guilt-free hobby or dynamic stretch session to tell my nervous system it is safe."
  }
];

export const INITIAL_SCHEDULE: ScheduleActivity[] = [
  { id: 'sch1', name: 'Lectures & Study time', category: 'academic', hours: 9, icon: 'BookOpen' },
  { id: 'sch2', name: 'Nighttime Sleep', category: 'sleep', hours: 6, icon: 'Moon' },
  { id: 'sch3', name: 'Recreation & Hobbies', category: 'hobby', hours: 1, icon: 'Heart' },
  { id: 'sch4', name: 'Social connection / Friends', category: 'social', hours: 1, icon: 'Users' },
  { id: 'sch5', name: 'Mindfulness & Rest/Chore', category: 'rest', hours: 7, icon: 'Compass' }
];

export const BALANCE_ADVICE = {
  mental: [
    "Carve out 'zero-pressure' cognitive blocks of at least 1 hr daily with no alerts.",
    "Implement daily thought reframing exercises to shut down intense self-criticism.",
    "Seek support early from school counseling or advisor if study burnout feels overwhelming."
  ],
  physical: [
    "Prioritize a minimum of 7-8 hours of sleep. Insufficient sleep acts as an amplifier for academic dread.",
    "Do physical stretching/muscle releases to counteract static sitting and muscle stiffness.",
    "Set reminders to drink water and eat regular, nourishing meals even during exam season."
  ],
  social: [
    "Schedule at least one brief social contact (phone call, coffee, group hobby) every 48 hours to minimize isolation.",
    "Keep boundaries active: explain to close relatives or friends that you need support, not added stress questions.",
    "Avoid self-isolation; study with peers locally even if you work quietly next to each other."
  ]
};
