export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ArticleFaq = {
  question: string;
  answer: string;
};

import { periodArticles } from "./period-articles";
import { womenArticles } from "./women-articles";

export type Article = {
  seoTitle?: string;
  sources?: {label: string; url: string}[];
  relatedTools?: {label: string; href: string}[];
  relatedArticles?: string[];
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  imageCreditName: string;
  imageCreditUrl: string;
  keywords: string[];
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  sections: ArticleSection[];
  faq: ArticleFaq[];
};

const articleSeeds: Article[] = [
  ...womenArticles,
  ...periodArticles,
  {
    slug: "cbt-for-anxiety-step-by-step",
    seoTitle: "CBT for Anxiety: A Practical Daily Guide",
    title: "CBT for Anxiety: A Step-by-Step Guide You Can Use Daily",
    description:
      "Learn a practical CBT routine for anxiety relief. Follow a simple daily process to identify anxious thoughts, reframe them, and take helpful action.",
    excerpt:
      "Use this daily CBT workflow to break anxiety loops and build calmer habits.",
    imageSrc:
      "https://images.pexels.com/photos/6958391/pexels-photo-6958391.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
    imageAlt: "Woman meditating at home in a bright room",
    imageCreditName: "Thirdman",
    imageCreditUrl: "https://www.pexels.com/photo/a-woman-in-black-active-wear-meditating-at-home-6958391/",
    keywords: [
      "cbt for anxiety",
      "cognitive behavioral therapy anxiety",
      "anxiety coping skills",
      "how to manage anxiety",
      "anxiety relief techniques",
    ],
    publishedAt: "2026-02-17T08:00:00.000Z",
    updatedAt: "2026-12-18T12:00:00.000Z",
    readTime: "8 min read",
    sections: [
      {
        heading: "What a CBT-informed reflection can do",
        paragraphs: [
          "Anxiety often grows when thoughts, feelings, and behaviors reinforce each other. CBT helps break that cycle. You learn to notice fear-based thoughts, test whether they are accurate, and choose actions that reduce avoidance.",
          "This page describes an educational reflection, not therapist-delivered CBT. You can adapt or stop it; no particular emotional outcome is required.",
        ],
      },
      {
        heading: "Step 1: Name the trigger and the thought",
        paragraphs: [
          "When anxiety spikes, write one sentence for the trigger and one sentence for your main thought. Keep it specific.",
          "Example: Trigger: I have a team meeting tomorrow. Thought: I will freeze and look incompetent.",
        ],
      },
      {
        heading: "Step 2: Rate intensity before doing anything",
        paragraphs: [
          "Rate anxiety from 0 to 10. This gives you a baseline and helps you see progress after you practice a tool.",
          "A rating can help describe a change, but a lower number is not proof of treatment success and a higher number does not mean you have failed.",
        ],
      },
      {
        heading: "Step 3: Challenge the thought with evidence",
        paragraphs: [
          "Ask: What is the evidence for this thought? What is the evidence against it? What would I tell a friend in this same situation?",
          "Your goal is not fake positivity. Your goal is a balanced thought that is realistic and usable.",
        ],
        bullets: [
          "Look for facts, not feelings alone.",
          "Avoid all-or-nothing language like always, never, ruined.",
          "Create one alternative thought you can repeat during stress.",
        ],
      },
      {
        heading: "Step 4: Pick one behavior that reduces avoidance",
        paragraphs: [
          "Anxiety shrinks when you take action that matches your values. Choose one small step you can do now.",
          "If your fear is social, send one message. If your fear is performance, rehearse for five minutes. If your fear is uncertainty, set a timer and start.",
        ],
      },
      {
        heading: "Step 5: Re-rate anxiety and log what worked",
        paragraphs: [
          "After the skill, rate anxiety again from 0 to 10. Even a small drop matters.",
          "Save your pattern: trigger, thought, balanced thought, action, and result. Over a few weeks, this becomes your personal anxiety playbook.",
        ],
      },
      {
        heading: "A simple daily CBT routine",
        paragraphs: [
          "Use this sequence once per day: check in, identify one anxious thought, write one balanced thought, take one value-based action, and review your score change.",
          "If you use SereneMind CBT, these steps map directly to the Thought Journal, breathing tools, and action planning features so you can stay consistent.",
        ],
      },
    ],
    faq: [
      {
        question: "How long does CBT take to help anxiety?",
        answer:
          "Some people feel short-term relief in days, but stronger pattern change usually takes a few weeks of regular practice.",
      },
      {
        question: "Can I do CBT on my own?",
        answer:
          "Yes, many CBT tools are self-guided. If anxiety is severe or persistent, working with a licensed therapist is recommended.",
      },
    ],
  },
  {
    slug: "stop-anxiety-thought-spirals",
    seoTitle: "How to Work Through Anxious Thought Spirals",
    title: "Working Through an Anxious Thought Spiral",
    description:
      "A practical guide to interrupt anxious rumination. Learn how to catch thought spirals early, regulate your body, and redirect to useful action.",
    excerpt:
      "Separate a practical question from repeated mental review and choose a useful next action.",
    imageSrc:
      "https://images.pexels.com/photos/6802935/pexels-photo-6802935.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
    imageAlt: "Woman meditating indoors in a calm home space",
    imageCreditName: "Vlada Karpovich",
    imageCreditUrl: "https://www.pexels.com/photo/woman-meditating-at-home-6802935/",
    keywords: [
      "how to stop overthinking",
      "anxiety thought spiral",
      "rumination anxiety",
      "intrusive anxious thoughts",
      "anxiety reframe",
    ],
    publishedAt: "2026-02-17T08:00:00.000Z",
    updatedAt: "2026-12-18T12:00:00.000Z",
    readTime: "7 min read",
    sections: [
      {
        heading: "What an anxiety spiral looks like",
        paragraphs: [
          "Thought spirals usually start with uncertainty. Your brain predicts the worst outcome, then treats that prediction as fact.",
          "The spiral keeps looping because the problem feels urgent, but the thinking is repetitive rather than productive.",
        ],
      },
      {
        heading: "Use the 3-part interrupt: Notice, Name, Narrow",
        paragraphs: [
          "Notice: Catch the moment you start replaying the same fear.",
          "Name: Label the loop clearly, such as mind reading, catastrophizing, or worst-case planning.",
          "Narrow: Ask one focused question: What is the next useful action in the next 10 minutes?",
        ],
      },
      {
        heading: "Regulate your body first",
        paragraphs: [
          "When your nervous system is activated, logic is harder to access. Use a brief regulation step before trying to think clearly.",
        ],
        bullets: [
          "Try a few gentle breaths at a comfortable pace, without forcing a deep breath or holding it.",
          "Name five things you can see and feel.",
          "Relax your jaw and lengthen your exhale.",
        ],
      },
      {
        heading: "Convert fear into a testable statement",
        paragraphs: [
          "Replace broad fear with a testable prediction. Instead of I will fail everything, write: I might struggle in the first five minutes of this task.",
          "Now you can test it. Small tests weaken spirals because they replace imagined certainty with real data.",
        ],
      },
      {
        heading: "Set a rumination boundary",
        paragraphs: [
          "Give yourself a short worry window, such as 10 minutes. After that, move to one action.",
          "Boundaries help because they teach your brain that fear gets time, but not full control of the day.",
        ],
      },
      {
        heading: "Build a rapid response plan",
        paragraphs: [
          "Prepare a one-page response for your most common spiral: trigger, common thought, balanced response, and first action.",
          "When anxiety hits, you do not need to invent a new strategy. You follow your plan.",
        ],
      },
    ],
    faq: [
      {
        question: "Is overthinking the same as anxiety?",
        answer:
          "Not always, but anxiety often drives overthinking through threat prediction and uncertainty intolerance.",
      },
      {
        question: "What if the thoughts keep coming back?",
        answer:
          "That is normal. The goal is not zero anxious thoughts. The goal is faster recovery and less time trapped in the loop.",
      },
    ],
  },
  {
  "slug": "breathing-exercises-for-panic-and-anxiety",
  "title": "Gentle Breathing Exercises for Anxiety: Finding a Comfortable Pace",
  "seoTitle": "Breathing Exercises for Anxiety: A Gentle Guide",
  "description": "Try gentle breathing for anxiety with clear pacing, no forced breaths and guidance on when to stop. Learn what a breathing timer can and cannot do.",
  "excerpt": "A comfortable breath, a simple pace and permission to stop.",
  "imageSrc": "https://images.pexels.com/photos/7520244/pexels-photo-7520244.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
  "imageAlt": "Woman practising a gentle breathing exercise with her eyes closed",
  "imageCreditName": "Darina Belonogova",
  "imageCreditUrl": "https://www.pexels.com/photo/woman-doing-a-breathing-exercise-7520244/",
  "keywords": [
    "breathing exercises for anxiety",
    "gentle breathing timer",
    "paced breathing",
    "breathing exercise without breath holds"
  ],
  "publishedAt": "2026-02-17T08:00:00.000Z",
  "updatedAt": "2026-12-17T12:00:00.000Z",
  "readTime": "4 min read",
  "sections": [
    {
      "heading": "Start with comfort, not a target",
      "paragraphs": [
        "A breathing guide offers a rhythm to follow. It does not measure your breathing or tell you the right pace for your body. You can breathe naturally, pause or stop at any point.",
        "Some people find a gentle breathing exercise useful during stress. It is not a guaranteed way to end panic, and it should not delay medical help for new or severe symptoms."
      ]
    },
    {
      "heading": "Try a gentle breath without holding",
      "paragraphs": [
        "Sit or stand in a supported position. Let your breath move comfortably rather than trying to fill your lungs as much as possible. If helpful, count slowly on the way in and again on the way out.",
        "NHS stress-breathing guidance suggests counting up to five each way if comfortable, while noting you may not reach five at first. There is no need to force the count."
      ]
    },
    {
      "heading": "What the SereneMind pace buttons mean",
      "paragraphs": [
        "In the homepage guide, 3s / 3s means three seconds breathing in and three seconds breathing out. The other choices are 4s / 4s and 4s / 6s. None includes a breath hold. These are preset options, not personalised recommendations.",
        "The circle expands during the inhale and contracts during the exhale. The outer ring tracks three complete breaths. Changing the pace resets the guide so you can begin again without switching halfway through a breath."
      ]
    },
    {
      "heading": "Make the guide work for you",
      "paragraphs": [
        "Choose a count only if it feels easy. Following the circle exactly is optional. If a slower rhythm makes you strain or feel short of air, return to natural breathing rather than trying harder.",
        "If focusing on breathing feels uncomfortable, try looking around and naming a few things you can see. You can also step away from the exercise entirely."
      ],
      "bullets": [
        "Avoid forced or unusually large breaths.",
        "Pause when you need to. There is no minimum time to complete.",
        "Stop if you feel dizzy, breathless or worse."
      ]
    },
    {
      "heading": "Breathing practice is not emergency care",
      "paragraphs": [
        "Do not assume chest pain, severe breathlessness or other concerning symptoms are caused by anxiety. Seek appropriate medical help; if you are in immediate danger, contact local emergency services.",
        "For persistent anxiety or repeated panic symptoms, a qualified health professional can help assess what is happening and discuss suitable support. A browser timer cannot make that assessment."
      ]
    }
  ],
  "faq": [
    {
      "question": "Is 4 seconds in and 6 seconds out correct for everyone?",
      "answer": "No. It is one optional preset. Choose only a comfortable rhythm and return to natural breathing if the guide does not feel right."
    },
    {
      "question": "Can this stop a panic attack immediately?",
      "answer": "No breathing exercise can promise that. This is an optional self-help guide, not emergency care or a treatment guarantee."
    },
    {
      "question": "Do I need to hold my breath?",
      "answer": "No. The homepage guide uses inhale and exhale phases without breath holds."
    }
  ],
  "sources": [
    {
      "label": "NHS — Breathing exercises for stress",
      "url": "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/"
    }
  ],
  "relatedTools": [
    {
      "label": "Try the homepage breathing guide",
      "href": "/"
    },
    {
      "label": "Try a grounding exercise",
      "href": "/app/quick-relief"
    }
  ],
  "relatedArticles": [
    "daily-mood-check-in-for-women",
    "stop-anxiety-thought-spirals"
  ]
},
  {
    slug: "anxiety-journal-prompts-that-help",
    seoTitle: "Anxiety Journal Prompts: Examples & Next Steps",
    title: "20 Anxiety Journal Prompts With Practical Examples",
    description:
      "Use these anxiety journal prompts to identify thought patterns, challenge fear-based beliefs, and build balanced responses you can reuse.",
    excerpt:
      "Choose a prompt to describe a thought, examine the facts and decide whether a practical response would help.",
    imageSrc:
      "https://images.pexels.com/photos/8055493/pexels-photo-8055493.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
    imageAlt: "Close-up of a person writing in a notebook",
    imageCreditName: "Annushka Ahuja",
    imageCreditUrl: "https://www.pexels.com/photo/woman-writing-in-notebook-8055493/",
    keywords: [
      "anxiety journal prompts",
      "thought journal for anxiety",
      "cbt journaling prompts",
      "how to journal for anxiety",
      "reframing anxious thoughts",
    ],
    publishedAt: "2026-02-17T08:00:00.000Z",
    updatedAt: "2026-12-18T12:00:00.000Z",
    readTime: "9 min read",
    sections: [
      {
        heading: "Why journaling reduces anxiety",
        paragraphs: [
          "Journaling slows down anxious thinking and makes patterns visible. Once thoughts are on paper, they become easier to question.",
          "CBT journaling works best when prompts move you from fear statements to evidence, perspective, and action.",
        ],
      },
      {
        heading: "Prompts to identify the pattern",
        paragraphs: ["Use these first to map the moment clearly."],
        bullets: [
          "What happened right before my anxiety rose?",
          "What is the exact thought repeating right now?",
          "What am I predicting will happen?",
          "Which feeling is strongest in my body?",
          "What am I avoiding because of this fear?",
        ],
      },
      {
        heading: "Prompts to challenge the thought",
        paragraphs: ["Use these to test whether the thought is accurate or distorted."],
        bullets: [
          "What evidence supports this fear?",
          "What evidence does not support it?",
          "What is a more balanced way to describe this situation?",
          "If a friend said this, what would I say back?",
          "What is possible, not just probable?",
        ],
      },
      {
        heading: "Prompts to move into action",
        paragraphs: ["Use these when you want to stop looping and start acting."],
        bullets: [
          "What is one step I can complete in 10 minutes?",
          "What outcome is in my control today?",
          "What boundary would reduce stress here?",
          "What would progress look like, even if small?",
          "What support do I need to ask for right now?",
        ],
      },
      {
        heading: "Prompts for recovery after a hard day",
        paragraphs: ["Use these to reset and prevent next-day carryover anxiety."],
        bullets: [
          "What did I handle better than I expected?",
          "What helped my anxiety come down, even slightly?",
          "What trigger should I plan for tomorrow?",
          "What balanced thought do I want ready next time?",
          "What is one kind sentence I can end with?",
        ],
      },
      {
        heading: "How to make journaling consistent",
        paragraphs: [
          "Set a 5-minute timer and use three prompts, not twenty. Consistency beats depth on difficult days.",
          "In SereneMind CBT, structured journaling prompts are paired with mood tracking so you can see what thoughts repeat and what interventions work best.",
        ],
      },
    ],
    faq: [
      {
        question: "How long should an anxiety journal entry be?",
        answer:
          "Short entries are fine. Even three to five sentences can be enough if you identify the thought and write one balanced response.",
      },
      {
        question: "Should I journal during panic?",
        answer:
          "You do not need to journal during panic. If reflection feels difficult or unhelpful, stop and use appropriate support. This exercise cannot identify the cause of symptoms or prevent future episodes.",
      },
    ],
  },
  {
    slug: "exposure-therapy-ladder-for-anxiety",
    seoTitle: "Fear Ladder for Anxiety: A Gentle Starting Guide",
    title: "Exposure Therapy Ladder for Anxiety: Build Confidence Step by Step",
    description:
      "Learn how a fear ladder organises small, safe everyday practice, with an example and clear limits on self-guided exercises.",
    excerpt:
      "An everyday speaking example, practical review questions and when to seek a qualified therapist’s guidance.",
    imageSrc:
      "https://images.pexels.com/photos/5104098/pexels-photo-5104098.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
    imageAlt: "Person walking up metal stairs",
    imageCreditName: "Kayley",
    imageCreditUrl: "https://www.pexels.com/photo/black-metal-stairs-5104098/",
    keywords: [
      "exposure therapy ladder",
      "how to face anxiety triggers",
      "reduce avoidance behavior",
      "social anxiety exposure exercises",
      "cbt exposure practice",
    ],
    publishedAt: "2026-02-17T08:00:00.000Z",
    updatedAt: "2026-12-18T12:00:00.000Z",
    readTime: "8 min read",
    sections: [
      {
        heading: "What an exposure ladder does",
        paragraphs: [
          "Anxiety stays strong when you repeatedly avoid feared situations. An exposure ladder helps you face those situations gradually so your nervous system can relearn safety.",
          "You do not start with the hardest fear. You start with manageable reps and build upward.",
        ],
      },
      {
        heading: "Step 1: Define one fear target",
        paragraphs: [
          "Pick one specific fear pattern, such as speaking in meetings, riding elevators, or making phone calls.",
          "The clearer the target, the easier it is to design useful exposure steps.",
        ],
      },
      {
        heading: "Step 2: List 10 exposure steps from easy to hard",
        paragraphs: [
          "Rate each step from 0 to 10 for anxiety intensity. Keep early steps around 3 to 4 out of 10.",
        ],
        bullets: [
          "Read your meeting comment out loud alone.",
          "Record yourself saying it.",
          "Say one sentence in a small call.",
          "Contribute one point in a team meeting.",
          "Ask one follow-up question in a group setting.",
        ],
      },
      {
        heading: "Step 3: Review what you learned",
        paragraphs: [
          "For safe, everyday practice, compare the prediction with what you observed. A lower anxiety rating is not a required result or a test you must pass.",
          "Adapt the next step to what you learned and your current capacity. Ask a qualified professional about significant avoidance or distress rather than escalating a self-guided exercise.",
        ],
      },
      {
        heading: "Step 4: Distinguish preparation from repeated checking",
        paragraphs: [
          "Safety behaviors can hide progress. For example, over-rehearsing every sentence or constantly checking for reassurance may keep fear alive.",
          "Keep genuine safety measures, accessibility support and any professional care advice. Do not remove them because a general article calls them safety behaviours.",
        ],
      },
      {
        heading: "Step 5: Review and reinforce wins",
        paragraphs: [
          "After each rep, log what happened versus what anxiety predicted. This is where confidence grows.",
          "Exposure is not about feeling zero fear. It is about proving you can function and recover even when anxiety is present.",
        ],
      },
      {
        heading: "When to get professional support",
        paragraphs: [
          "If anxiety feels overwhelming, complex trauma is present, or avoidance severely disrupts daily life, complete exposure work with a licensed therapist.",
          "Self-guided tools are useful, but safety and pacing matter.",
        ],
      },
    ],
    faq: [
      {
        question: "How long should I stay on one ladder step?",
        answer:
          "There is no universal duration for a self-guided step. Focus on what you observe and whether the task is appropriate; a qualified therapist can help with a personalised approach.",
      },
      {
        question: "Can exposure make anxiety worse?",
        answer:
          "Practice can feel difficult and is not suitable for every situation. Stop if the activity is unsafe or inappropriate, and seek professional guidance for severe symptoms, trauma-related distress or a clinical exposure plan.",
      },
    ],
  },
];

export const articles:Article[]=articleSeeds.map(article=>{
 const words=article.sections.flatMap(section=>[section.heading,...section.paragraphs,...(section.bullets||[])]).join(' ').split(/\s+/).length;
 const source=article.slug==='exposure-therapy-ladder-for-anxiety'
  ? {label:'NHS Every Mind Matters — Facing your fears',url:'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/facing-your-fears/'}
  : article.slug==='breathing-exercises-for-panic-and-anxiety'
  ? {label:'NHS — Breathing exercises for stress',url:'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/'}
  : {label:'NHS Every Mind Matters — Thought records',url:'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/thought-record/'};
 return {...article,title:article.seoTitle||article.title,readTime:`${Math.max(1,Math.ceil(words/200))} min read`,sources:article.sources?.length?article.sources:[source]};
});

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}
