export const MAX_THINKING_TRAPS = 3;

export type ThinkingTrap = {
  id: number;
  title: string;
  description: string;
  question: string;
  unbalanced: string;
  balanced: string;
};

export const THINKING_TRAPS: ThinkingTrap[] = [
  {
    id: 1,
    title: 'Fortune-Telling',
    description:
      "Believing you can predict the future and assuming it's going to be negative. But you don't actually have a crystal ball.",
    question: "Are you 100% sure what the future holds? What else could happen? What's most likely to happen?",
    unbalanced: "I'm going to make a mistake.",
    balanced: "It's not guaranteed that I'll make a mistake.",
  },
  {
    id: 2,
    title: 'Over-Estimating Danger',
    description: 'Believing that something very unlikely to happen is about to occur.',
    question:
      'Am I confusing a possibility with a certainty? Although it might be possible, how likely is it actually?',
    unbalanced: 'The plane is going to crash.',
    balanced: "Something bad could happen, but it's unlikely.",
  },
  {
    id: 3,
    title: 'Catastrophizing',
    description:
      'Imagining the worst possible thing is going to happen and that we will be unable to cope.',
    question:
      "What's the worst that could happen and how would I cope? Is this a hassle or a horror? Will this still matter in a year?",
    unbalanced: "If I mess up, I'll get fired and never find another job.",
    balanced: "If I mess up, it might not be as bad as I think.",
  },
  {
    id: 4,
    title: 'Mind-Reading',
    description:
      "Believing you know exactly what others are thinking and assuming it's negative. But you can't actually read minds.",
    question: 'Do you actually know what others are thinking or are you guessing? What else could others be thinking?',
    unbalanced: "She doesn't like me.",
    balanced: "I can't be sure whether she likes me or not.",
  },
  {
    id: 5,
    title: 'Black and White Thinking',
    description:
      'Thinking of situations in extremes. In reality, most things are somewhere in between.',
    question: "What's a less extreme way of thinking about this? Does it really have to be one thing or another?",
    unbalanced: "I'm either going to nail the presentation or bomb it.",
    balanced: "I'll probably do better on some parts than on others.",
  },
  {
    id: 6,
    title: 'Over-Generalizing',
    description: 'Making sweeping judgements based on one or two experiences with words like always or never.',
    question: "Is there evidence that this isn't completely true all of the time?",
    unbalanced: 'I always mess things up.',
    balanced: 'Sometimes I do things right.',
  },
  {
    id: 7,
    title: 'Negative Brain Filter',
    description: 'Only paying attention to the bad things and ignoring the good or neutral things.',
    question: 'Am I emphasizing negatives and ignoring positives or neutral facts?',
    unbalanced: 'One conversation today was extremely awkward.',
    balanced: 'I had some good conversations today.',
  },
  {
    id: 8,
    title: 'Should Statements',
    description: 'Telling yourself how you should feel or behave, even when it does not match reality.',
    question: 'Am I holding unrealistic expectations or being too hard on myself?',
    unbalanced: "I shouldn't feel anxious.",
    balanced: 'Everyone feels anxious sometimes.',
  },
  {
    id: 9,
    title: 'Emotional Reasoning',
    description: 'Believing something is true because it feels true, rather than using evidence.',
    question: 'Is this thought based on feelings instead of facts?',
    unbalanced: "I feel like they don't like me.",
    balanced: "Even if I feel that way, it may not be true.",
  },
  {
    id: 10,
    title: 'Unsure',
    description: 'None of the thinking traps seem to apply.',
    question: 'Is there still a more helpful way of thinking about this situation?',
    unbalanced: '',
    balanced: '',
  },
];

export function getThinkingTrapById(id: number): ThinkingTrap | undefined {
  return THINKING_TRAPS.find((trap) => trap.id === id);
}
