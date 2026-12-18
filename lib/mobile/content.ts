/* Content adapted from the SereneMind mobile app for the webapp workflows. */

export const MOOD_LEVELS = [
  { id: 5, label: "Great", value: "great", icon: "☀", descriptor: "Energy is open and bright." },
  { id: 4, label: "Good", value: "good", icon: "◡", descriptor: "You feel lighter and grounded." },
  { id: 3, label: "Okay", value: "okay", icon: "—", descriptor: "Steady enough. Keep your rhythm." },
  { id: 2, label: "Bad", value: "bad", icon: "☁", descriptor: "There is strain right now. You are not alone." },
  { id: 1, label: "Awful", value: "awful", icon: "☂", descriptor: "Today feels heavy. Begin gently." },
] as const;

export const BODY_SYMPTOMS = [
  { id: "racing_heart", label: "Racing heart" },
  { id: "rapid_breathing", label: "Rapid breathing" },
  { id: "chest_tightness", label: "Chest tightness" },
  { id: "sweating", label: "Sweating" },
  { id: "hot_cold", label: "Feeling very hot or cold" },
  { id: "dry_mouth", label: "Dry mouth" },
  { id: "lump_in_throat", label: "Lump in throat" },
  { id: "upset_stomach", label: "Upset stomach" },
  { id: "nausea", label: "Nausea" },
  { id: "dizzy", label: "Dizzy or lightheaded" },
  { id: "trouble_concentrating", label: "Trouble concentrating" },
  { id: "muscle_tension", label: "Muscle tension" },
  { id: "restless", label: "Feeling restless or on edge" },
  { id: "trouble_sleeping", label: "Trouble sleeping" },
  { id: "racing_thoughts", label: "Racing thoughts" },
  { id: "racing_worries", label: "Lots of worries" },
  { id: "avoidance", label: "Urge to avoid or get away" },
] as const;

export const COPING_CATEGORIES = ["General", "Anxiety", "Social", "Panic", "Depression", "Stress"] as const;

export const SUGGESTED_COPING_CARDS: Record<string, string[]> = {
  General: [
    "I can handle this.",
    "This is difficult, but I've been through difficult things before.",
    "I will focus on what I can control.",
    "One step at a time.",
  ],
  Anxiety: [
    "Anxiety is uncomfortable, but not dangerous.",
    "This feeling will pass.",
    "I am safe right now.",
    "I can ride this wave of anxiety.",
  ],
  Social: [
    "It's okay to be quiet.",
    "I don't have to be perfect to be liked.",
    "I can tolerate a little awkwardness.",
    "People are more focused on themselves than on me.",
  ],
  Panic: [
    "This is just adrenaline. It will burn off.",
    "My heart is beating fast, but it's strong and healthy.",
    "I am grounded. I am here.",
    "Breathe. Wait. It will pass.",
  ],
  Depression: [
    "This is a moment of suffering, not my whole life.",
    "I will be kind to myself today.",
    "Just doing one small thing is enough.",
    "Thoughts are not facts.",
  ],
  Stress: [
    "I can only do one thing at a time.",
    "It's okay to take a break.",
    "This stress is a challenge, not a threat.",
    "I will clear my mind and reset.",
  ],
};

export const BELIEF_EXAMPLES = [
  {
    belief: "If I speak up in a meeting, I'll sound stupid.",
    action: "Ask one question in the next meeting.",
    prediction: "Everyone will stare at me and think I'm incompetent.",
  },
  {
    belief: "If I don't wear makeup, I look unprofessional.",
    action: "Go to the grocery store without makeup.",
    prediction: "People will look at me with disgust.",
  },
  {
    belief: "If I say no to a friend, they will hate me.",
    action: "Decline a social invitation politely.",
    prediction: "They will stop talking to me.",
  },
  {
    belief: "If I make a mistake, I am a failure.",
    action: "Intentionally make a small typo in an email.",
    prediction: "My boss will fire me.",
  },
] as const;

export const BOUNDARY_EXAMPLES = [
  { context: "Work", line: "I can help with this tomorrow. I'm offline for the evening now." },
  { context: "Family", line: "I care about this, and I need a little time before I can respond." },
  { context: "Friends", line: "I won't make it tonight, but I'd love to plan something calmer this weekend." },
] as const;

export const BOUNDARY_CONTEXTS = ["Work", "Family", "Friends", "Relationship"] as const;

export const ANXIETY_FOCUS_OPTIONS = [
  { id: "calm_anxiety_fast", label: "Calm anxiety fast", helper: "Start with grounding and quick relief tools." },
  { id: "improve_sleep", label: "Improve sleep", helper: "Prioritize wind-down and recovery routines." },
  { id: "build_confidence", label: "Build confidence", helper: "Take gradual action and challenge avoidance." },
  { id: "reframe_thoughts", label: "Reframe thoughts", helper: "Practise thought journaling and CBT reflection." },
] as const;

export const ANXIETY_PLANS: Record<
  string,
  { title: string; subtitle: string; nextHour: string[]; thisWeek: string[] }
> = {
  calm_anxiety_fast: {
    title: "Rapid Relief Plan",
    subtitle: "Prioritize nervous-system calming and fast grounding.",
    nextHour: [
      "Open Quick Relief and start guided breathing.",
      "Use a coping card when symptoms spike.",
      "Reduce stimulation for 10 minutes and hydrate.",
    ],
    thisWeek: [
      "Build your Anchor Plan with warning signs and contacts.",
      "Track what helped after each spike.",
      "Repeat one calming routine at the same time daily.",
    ],
  },
  improve_sleep: {
    title: "Sleep Recovery Plan",
    subtitle: "Lower nighttime arousal and rebuild sleep rhythm.",
    nextHour: [
      "Set a wind-down start time for tonight.",
      "Move screens away 30 minutes before bed.",
      "Use breathing before sleep instead of scrolling.",
    ],
    thisWeek: [
      "Keep wake time consistent for seven days.",
      "Log sleep-impact symptoms during check-ins.",
      "Use Daily Rituals to anchor evening habits.",
    ],
  },
  build_confidence: {
    title: "Confidence Builder Plan",
    subtitle: "Reduce avoidance with gradual exposure and reflection.",
    nextHour: [
      "Pick one avoided task and make it 5 minutes long.",
      "Rate fear before and after the action.",
      "Reward completion, not perfection.",
    ],
    thisWeek: [
      "Create one Courage Ladder and complete step 1.",
      "Do two Comfort-Zone challenges.",
      "Log wins in check-ins to reinforce progress.",
    ],
  },
  reframe_thoughts: {
    title: "Thought Reframe Plan",
    subtitle: "Target anxious thinking loops with CBT structure.",
    nextHour: [
      "Capture one worry in Thought Journal.",
      "Identify a thinking trap and write a balanced thought.",
      "Test one prediction with a small reality check.",
    ],
    thisWeek: [
      "Complete three journal entries with balanced thoughts.",
      "Run one Belief Experiment on a recurring fear.",
      "Review what changed in intensity over the week.",
    ],
  },
};

export const WOMEN_RELIEF_PACKS = [
  {
    id: "hormonal",
    title: "Hormonal Anxiety Reset",
    subtitle: "When anxiety spikes quickly without a clear trigger",
    seconds: 120,
    steps: [
      { label: "Try 2 minutes of slower breathing", hint: "Gentle inhale, longer exhale. Do not force your breath.", tool: "breathing", toolLabel: "Open Guided Breathing" },
      { label: "Name three body sensations", hint: "Example: tight chest, warm face, restless legs.", field: "sensations" },
      { label: "Read one grounding statement", hint: "Choose a coping card that feels believable right now.", tool: "coping-cards", toolLabel: "Open Coping Cards" },
    ],
  },
  {
    id: "night-spiral",
    title: "Night-Time Spiral Stop",
    subtitle: "When racing thoughts hit at night",
    seconds: 180,
    steps: [
      { label: "Run 4-7-8 pacing", hint: "Four in, seven hold, eight out for a few gentle cycles.", tool: "breathing", toolLabel: "Open Breathing" },
      { label: "Lower stimulation", hint: "Dim lights, silence notifications and reduce scrolling.", tool: "habits", toolLabel: "Open Daily Rituals" },
      { label: "Write one balanced thought", hint: "Counter the catastrophic thought with one realistic line.", tool: "journal", toolLabel: "Open Thought Journal" },
    ],
  },
  {
    id: "work-overwhelm",
    title: "Work Overwhelm Downshift",
    subtitle: "When pressure and perfectionism stack up",
    seconds: 120,
    steps: [
      { label: "Capture the worry", hint: "Write the exact worry sentence as it is.", field: "worry" },
      { label: "Challenge the catastrophe", hint: "Ask: what is the most likely outcome instead?", tool: "journal", toolLabel: "Open Thought Journal" },
      { label: "Pick one next task only", hint: "One next action that takes less than 10 minutes.", field: "nextTask" },
    ],
  },
  {
    id: "sleep-protection",
    title: "Sleep Protection Pack",
    subtitle: "When poor sleep is amplifying stress",
    seconds: 120,
    steps: [
      { label: "Protect a wind-down window", hint: "Reserve a short no-work, no-scroll buffer before bed.", tool: "habits", toolLabel: "Open Daily Rituals" },
      { label: "Reduce late stimulation", hint: "Avoid intense content and heavy planning late in the evening.", tool: "habits", toolLabel: "Open Daily Rituals" },
      { label: "Commit to one repeatable sleep cue", hint: "Same cue nightly: tea, journal, stretch or reading.", field: "sleepCue" },
    ],
  },
] as const;

export const LIFE_STAGES = [
  { id: "cycle_tracking", label: "Cycle Tracking", subtitle: "Cycle-aware support" },
  { id: "perimenopause", label: "Perimenopause", subtitle: "Hormonal transition support" },
  { id: "postpartum", label: "Postpartum", subtitle: "After-birth emotional support" },
  { id: "fertility_journey", label: "Fertility Journey", subtitle: "Trying to conceive or treatment stress" },
  { id: "caregiver_load", label: "Caregiver Load", subtitle: "Caregiving and emotional strain" },
  { id: "not_tracking", label: "Not Tracking", subtitle: "General life-stage support" },
] as const;

export const LIFE_STAGE_FOCUS_AREAS = [
  "Anxiety spikes",
  "Sleep disruption",
  "Fatigue",
  "Irritability",
  "Overwhelm",
  "Work stress",
  "Relationship stress",
] as const;

export const PERIMENOPAUSE_FOCUS_AREAS = [
  "Anxiety spikes",
  "Sleep disruption",
  "Fatigue",
  "Brain fog",
  "Hot flashes",
  "Irritability",
  "Motivation drop",
] as const;

export const POSTPARTUM_FLAGS = [
  "Sleep deprivation",
  "Constant overwhelm",
  "Isolation",
  "High irritability",
  "Frequent crying",
  "Panic surges",
  "Self-criticism",
] as const;

export const LIFE_STAGE_CIRCLES = [
  {
    id: "fertility",
    title: "Fertility & TTC",
    subtitle: "Stress, uncertainty, and emotional cycles while trying to conceive.",
    prompt:
      "A private note about fertility stress: what feels uncertain right now, and what kind of support would help this week?",
  },
  {
    id: "postpartum",
    title: "Postpartum",
    subtitle: "Sleep strain, emotional load, identity shift, and recovery support.",
    prompt:
      "A private postpartum check-in: what is honest right now, and what practical support could someone offer?",
  },
  {
    id: "perimenopause",
    title: "Perimenopause",
    subtitle: "Mood swings, anxiety spikes, and shifting baseline routines.",
    prompt:
      "A private note about perimenopause: what has changed, what helps, and what would I like to ask a professional?",
  },
  {
    id: "caregiver",
    title: "Caregiver Load",
    subtitle: "Balancing caregiving duties while protecting your own mental health.",
    prompt:
      "A private note about caregiver load: what drains me, and what boundary or support would protect my energy?",
  },
] as const;

export const CYCLE_PHASE_NOTES: Record<string, { mind: string; tool: string; toolLabel: string }> = {
  Menstrual: { mind: "Rest and reflection may feel useful. Let your own experience lead, not the calendar.", tool: "breathing", toolLabel: "Guided Breathing" },
  Follicular: { mind: "Some people notice more energy or openness around this time. Check whether that fits you today.", tool: "goals", toolLabel: "Goals" },
  Ovulation: { mind: "Calendar estimates cannot confirm ovulation. Notice what you actually feel today.", tool: "fear-ladder", toolLabel: "Courage Ladders" },
  Luteal: { mind: "Some people notice mood or energy shifts before their period. Record what you notice without judgement.", tool: "journal", toolLabel: "Thought Journal" },
};

export const QUICK_RELIEF_TOOLS = [
  { href: "/app/breathing", label: "Guided Breathing", description: "Two minutes to slow your breathing." },
  { href: "/app/anchor-plan", label: "My Anchor Plan", description: "Open your personal support plan." },
  { href: "/app/coping-cards", label: "Coping Cards", description: "Read a prepared statement that helps." },
  { href: "/app/journal", label: "Thought Journal", description: "Write down what is looping." },
] as const;

export const EMERGENCY_NOTE =
  "If you are in immediate danger or may harm yourself or someone else, contact local emergency services or a crisis line now. This webapp is not an emergency service.";
