export type LearnItemType = 'article' | 'video';

export type LearnItem = {
  id: string;
  type: LearnItemType;
  title: string;
  summary: string;
  duration: string;
  category: 'Foundations' | 'Sleep' | 'Panic' | 'Relationships' | 'Work';
  sections: Array<{ heading: string; body: string }>;
};

export const LEARN_ITEMS: LearnItem[] = [
  {
    id: 'cbt-basics',
    type: 'article',
    title: 'CBT Basics: Thoughts, Feelings, Actions',
    summary: 'A practical foundation for understanding the CBT loop and interrupting anxiety step by step.',
    duration: '12 min read',
    category: 'Foundations',
    sections: [
      {
        heading: 'The CBT Loop in Real Life',
        body: 'CBT starts with one core idea: situations do not create feelings by themselves. Your interpretation of a situation influences emotion, body response, and behavior. For example, a delayed reply might become “They are upset with me,” which triggers anxiety, tight chest, and repeated checking. The repeated checking then keeps anxiety active. When you change interpretation or behavior, the whole loop softens.',
      },
      {
        heading: 'Map One Recent Anxiety Moment',
        body: 'Use this 4-part map in your journal:\n1) Situation: What happened?\n2) Thought: What did my mind predict?\n3) Body + Emotion: What did I feel physically and emotionally?\n4) Action: What did I do next?\nDo not aim for perfect wording. Aim for clear observation.',
      },
      {
        heading: 'Interrupt Pattern: Name, Normalize, Navigate',
        body: 'Name: “My mind is forecasting danger.”\nNormalize: “This is a stress response, not proof.”\nNavigate: Choose one stabilizing action under 5 minutes, such as paced breathing, cold water on hands, or standing up and stretching.\nThis sequence reduces overwhelm because it turns panic into a process.',
      },
      {
        heading: 'Balanced Thought Template',
        body: 'Try this sentence structure:\n“The anxious story is ____. The full evidence is ____. A more balanced view is ____.”\nBalanced thinking is not fake positivity. It is accuracy under pressure.',
      },
      {
        heading: 'What Progress Actually Looks Like',
        body: 'Progress is rarely “no anxiety.” It is lower intensity, faster recovery, fewer avoidance behaviors, and greater trust that you can cope. Track recovery time each week to see gains your mind might overlook.',
      },
    ],
  },
  {
    id: 'thought-reframe-workflow',
    type: 'article',
    title: 'Thought Reframing That Actually Works',
    summary: 'A full workflow to challenge anxious thoughts without arguing with yourself all day.',
    duration: '10 min read',
    category: 'Foundations',
    sections: [
      {
        heading: 'Why Arguing With Anxiety Backfires',
        body: 'When anxiety is high, long internal debates can increase arousal. Instead of proving anxiety wrong immediately, start by reducing intensity first. Regulated body, then reframed thought, gives better results.',
      },
      {
        heading: 'Use Evidence Buckets',
        body: 'Create two columns: “Evidence for” and “Evidence against.” Then add a third: “What I still do not know.” This third column reduces all-or-nothing thinking and helps you tolerate uncertainty.',
      },
      {
        heading: 'Run a Small Reality Test',
        body: 'Convert predictions into testable actions. Example: “If I speak once in the meeting, everyone will think I am unprepared.” Test: share one clear point and observe outcomes, not feelings only.',
      },
      {
        heading: 'Post-Event Debrief in 3 Lines',
        body: 'Write:\n1) What happened objectively?\n2) What did anxiety predict?\n3) What is my updated belief?\nThis prevents memory bias where anxiety rewrites the event as worse than it was.',
      },
    ],
  },
  {
    id: 'panic-wave',
    type: 'article',
    title: 'Riding the Panic Wave',
    summary: 'A detailed panic protocol for the first 10 minutes, middle phase, and recovery after a spike.',
    duration: '14 min read',
    category: 'Panic',
    sections: [
      {
        heading: 'What Panic Is and Is Not',
        body: 'Panic is a high-intensity nervous system alarm. It feels dangerous, but it is usually a false alarm rather than a medical emergency. The goal is not to force panic to stop instantly. The goal is to remove fear of the sensations so the wave can pass.',
      },
      {
        heading: 'Minute 0-3: Safety and Orientation',
        body: 'Plant feet, relax jaw, drop shoulders, and look around the room. Name 3 colors and 3 sounds. This shifts attention from internal threat scanning to external orientation.',
      },
      {
        heading: 'Minute 3-7: Breath + Body Strategy',
        body: 'Use a longer exhale pattern: inhale 4, exhale 6-8. Keep it gentle, not forceful. Add one grounding action: hold a cool object, press palms together, or gently pace. The objective is steadying, not eliminating all symptoms.',
      },
      {
        heading: 'Minute 7-10: Cognitive Reset',
        body: 'Use a short script: “My body is activated. This is uncomfortable, not unsafe. I can ride this wave.” Repeat every 30-60 seconds while maintaining external focus.',
      },
      {
        heading: 'After the Spike',
        body: 'Do a 5-minute debrief:\n- Trigger I noticed\n- What helped most\n- One change for next time\nAvoid over-analysis. Keep notes practical so your next panic moment starts with a prepared plan.',
      },
    ],
  },
  {
    id: 'panic-aftershock',
    type: 'article',
    title: 'After a Panic Episode: Prevent the Fear Spiral',
    summary: 'How to recover after panic and avoid the common “fear of fear” cycle the next day.',
    duration: '9 min read',
    category: 'Panic',
    sections: [
      {
        heading: 'The Next-Day Trap',
        body: 'Many people feel fragile after panic and begin scanning for symptoms. This scanning increases anxiety and can trigger another spike. Recovery requires reducing monitoring, not increasing it.',
      },
      {
        heading: 'The 24-Hour Recovery Plan',
        body: 'Prioritize hydration, regular meals, short movement, and reduced caffeine. Keep your schedule simple but active. Avoid cancelling your whole day unless truly necessary.',
      },
      {
        heading: 'Re-Entry Rule',
        body: 'Return to one avoided activity within 24 hours. Small, intentional re-entry teaches your brain that panic is survivable and does not require life shutdown.',
      },
      {
        heading: 'Language Shift',
        body: 'Replace “What if it happens again?” with “If it happens, I know my protocol.” Confidence grows from preparedness, not certainty.',
      },
    ],
  },
  {
    id: 'sleep-reset',
    type: 'article',
    title: 'Sleep Reset for Anxious Nights',
    summary: 'A structured wind-down protocol when your nervous system stays activated at bedtime.',
    duration: '11 min read',
    category: 'Sleep',
    sections: [
      {
        heading: 'Build a Reliable Wind-Down Window',
        body: 'Use a consistent 45-60 minute buffer before sleep. Lower lights, reduce cognitive load, and stop problem-solving tasks. Repetition matters more than perfection.',
      },
      {
        heading: 'The Bed Is for Sleep, Not Negotiation',
        body: 'If sleep is not arriving after roughly 20 minutes, get out of bed. Do a calm low-light activity (reading, gentle stretching, breathing) and return only when sleepiness rises.',
      },
      {
        heading: 'Night Thoughts Plan',
        body: 'Keep a small note pad. If worries appear, write a one-line “tomorrow action” for each and close the note. This signals your brain that concerns are captured and do not need overnight review.',
      },
      {
        heading: 'Morning Reset',
        body: 'Keep wake time stable even after a rough night. Sleeping late can delay the next night and perpetuate the cycle. Use bright light and light movement early to anchor your rhythm.',
      },
      {
        heading: 'How to Track Improvement',
        body: 'Track three markers weekly: sleep onset time, night wake-ups, and morning energy. Small improvements across these markers are meaningful progress.',
      },
    ],
  },
  {
    id: 'night-worry-script',
    type: 'article',
    title: 'Night Worry Script: Calm Your Mind at 2 AM',
    summary: 'A ready-to-use script and behavior plan for late-night overthinking episodes.',
    duration: '8 min read',
    category: 'Sleep',
    sections: [
      {
        heading: 'Why 2 AM Thinking Feels Convincing',
        body: 'At night, fatigue lowers cognitive flexibility and increases threat sensitivity. Thoughts feel urgent and absolute. Recognize that nighttime certainty is often emotional, not factual.',
      },
      {
        heading: 'Use This Script',
        body: '“My brain is in nighttime alarm mode. I am not making final decisions now. I can revisit this tomorrow with a clearer mind.” Repeat slowly while extending exhale.',
      },
      {
        heading: 'Pair Script With Action',
        body: 'Choose one calming behavior: slow breathing, muscle relaxation, or a quiet page of reading. Thought shifts are stronger when paired with body regulation.',
      },
      {
        heading: 'Morning Review Rule',
        body: 'Review nighttime worries after breakfast, not immediately on waking. Rate each worry for actionability: act now, schedule, or release.',
      },
    ],
  },
  {
    id: 'social-prep',
    type: 'article',
    title: 'Social Anxiety: Before, During, After',
    summary: 'A complete social plan for meetings, events, and conversations with less self-monitoring.',
    duration: '13 min read',
    category: 'Relationships',
    sections: [
      {
        heading: 'Before: Set Process Goals',
        body: 'Set 1-2 behavior goals you can control, such as “Ask one question” or “Stay for 30 minutes.” Process goals reduce pressure compared with outcome goals like “Everyone must like me.”',
      },
      {
        heading: 'During: Attention Training',
        body: 'Shift attention outward. Notice tone, words, and environment details. Internal self-monitoring (“How do I look? Do I sound strange?”) amplifies anxiety.',
      },
      {
        heading: 'Use a Recovery Anchor',
        body: 'Prepare one anchor sentence for spikes: “I can feel anxious and still stay engaged.” Use it while slowing breath and relaxing shoulders.',
      },
      {
        heading: 'After: Balanced Debrief',
        body: 'Avoid instant post-event rumination. Wait 20-30 minutes, then write three points: what went well, what was difficult, what to test next time. Keep language specific and non-judgmental.',
      },
      {
        heading: 'Progress Marker',
        body: 'Track willingness, not comfort. If you stayed, spoke, or re-entered after discomfort, that is progress even if anxiety remained present.',
      },
    ],
  },
  {
    id: 'conflict-boundaries',
    type: 'article',
    title: 'Boundaries Without Guilt',
    summary: 'How to communicate limits clearly while staying calm and connected in difficult conversations.',
    duration: '10 min read',
    category: 'Relationships',
    sections: [
      {
        heading: 'Boundary Formula',
        body: 'Use: appreciation + limit + alternative.\nExample: “I care about this, and I cannot stay late tonight. I can review it tomorrow morning.” This structure is clear and respectful.',
      },
      {
        heading: 'Nervous System First',
        body: 'If your body is activated, pause before responding. A 60-second reset (breath, posture, slower pace) reduces reactive language and improves clarity.',
      },
      {
        heading: 'Expect Pushback',
        body: 'Pushback does not mean your boundary is wrong. Repeat the core limit without overexplaining. Overexplaining often invites negotiation you did not intend.',
      },
      {
        heading: 'Repair if Needed',
        body: 'If tone came out sharp, repair quickly: acknowledge tone, restate intention, restate boundary. Repair preserves relationship without abandoning your limit.',
      },
    ],
  },
  {
    id: 'work-worry',
    type: 'article',
    title: 'Work Worry and Overthinking',
    summary: 'A practical framework to stop looping on deadlines, decisions, and fear of mistakes.',
    duration: '12 min read',
    category: 'Work',
    sections: [
      {
        heading: 'Separate Productive vs Unproductive Worry',
        body: 'Productive worry ends in an action and time. Unproductive worry repeats the same thought without movement. Label each loop and convert only productive items into tasks.',
      },
      {
        heading: 'Use a Worry Window',
        body: 'Set one daily 15-minute worry slot. Outside that slot, write worry headlines and return to the current task. This contains worry instead of letting it spread across the day.',
      },
      {
        heading: 'Task Clarity Rule',
        body: 'When overwhelmed, break work into next visible actions under 20 minutes. Vague tasks raise anxiety; concrete tasks lower it.',
      },
      {
        heading: 'Post-Mistake Recovery',
        body: 'Use a 3-part response: acknowledge, correct, prevent. This prevents shame spirals and builds professional confidence through repair.',
      },
      {
        heading: 'End-of-Day Closure',
        body: 'Spend 5 minutes writing tomorrow’s top 3 priorities and first task. Closure reduces evening rumination and improves morning focus.',
      },
    ],
  },
  {
    id: 'burnout-early-signals',
    type: 'article',
    title: 'Burnout Early Signals and Reset Plan',
    summary: 'Identify early burnout cues and use a weekly reset strategy before exhaustion becomes chronic.',
    duration: '11 min read',
    category: 'Work',
    sections: [
      {
        heading: 'Early Signals to Watch',
        body: 'Common early signals include irritability, concentration drop, decision fatigue, emotional numbness, and reduced recovery after rest. Catching these early allows smaller, more effective interventions.',
      },
      {
        heading: 'The Load-Filter-Refuel Method',
        body: 'Load: list everything consuming energy.\nFilter: remove, delegate, or delay lower-value items.\nRefuel: schedule non-negotiable recovery blocks for sleep, meals, movement, and downtime.',
      },
      {
        heading: 'Meeting and Message Boundaries',
        body: 'Set windows for deep work and communication blocks. Continuous context switching elevates stress hormones and lowers quality output.',
      },
      {
        heading: 'Weekly Reset Checklist',
        body: 'At week end review: what drained me, what restored me, what boundary is needed next week. Then select one protective action to commit to immediately.',
      },
    ],
  },
];
