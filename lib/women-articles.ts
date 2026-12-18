import type { Article } from "./articles";

const date = "2026-12-17T12:00:00.000Z";
export const womenArticles: Article[] = [
  {
    slug: "daily-mood-check-in-for-women",
    title: "A Daily Mood Check-In for Women: What to Track and Why",
    seoTitle: "Daily Mood Check-In for Women: A Simple Guide",
    description: "Try a simple mood check-in: name a feeling, rate anxiety and note what you need. Track patterns privately without turning your day into a score.",
    excerpt: "A short check-in for your mood, anxiety and what might help next. No perfect answer needed.",
    imageSrc: "/images/articles/mood-check-in.svg", imageAlt: "An open notebook with feeling symbols for a personal mood check-in",
    imageCreditName: "SereneMind CBT", imageCreditUrl: "/about",
    keywords: ["mood check in tool", "daily mood check-in", "mood checker", "mood tracking for women", "private mood journal"],
    publishedAt: date, updatedAt: date, readTime: "5 min read",
    sections: [
      { heading: "A mood check-in is a reflection, not a test", paragraphs: [
        "A check-in is a short pause to describe how you are doing. It does not tell you whether you have a mental health condition, whether a feeling is justified or how productive you should be. You can feel several things at once and choose the closest word without getting it exactly right.",
        "For women balancing work, relationships, caregiving or life changes, a brief note can make room for needs that otherwise get overlooked. Those experiences are individual: you do not need to fit a particular story about womanhood to use a mood journal."
      ] },
      { heading: "Try this one-minute check-in", paragraphs: ["Use a notebook or the free check-in tool. You can stop after the first question if that is enough today."], bullets: [
        "Name a feeling: worried, content, flat, frustrated, hopeful or something else.",
        "If helpful, rate anxiety from 0 to 10. Treat it as a description of this moment, not a target to beat.",
        "Note one piece of context: sleep, a difficult conversation, pain, workload or a change in routine.",
        "Choose one manageable next step: eat something, ask for space, step outside or contact someone you trust."
      ] },
      { heading: "Turn a feeling into a useful observation", paragraphs: [
        "For example: ‘I feel tense, anxiety 6/10. I slept badly and have a meeting. I can write down my first sentence and ask a colleague to check the agenda.’ That note is more useful than deciding the whole day will go badly.",
        "If you notice a strong prediction such as ‘Everyone will think I am incapable,’ a thought record gives you space to examine it. Describe what happened, distinguish facts from predictions and try a fairer statement. This is not a requirement to think positively or deny a difficult situation."
      ] },
      { heading: "Look for patterns without assuming causes", paragraphs: [
        "When you have several entries, review them occasionally rather than checking your score repeatedly. Ask what was happening on harder days and whether a practical change is possible. A pattern is a starting point for a question; it does not prove that sleep, work or your cycle caused a feeling.",
        "If you choose to add cycle notes, record what you actually notice. Do not assume a calendar phase determines your mood. Irregular cycles, medication, pregnancy, perimenopause and personal circumstances can make simple predictions misleading."
      ] },
      { heading: "Keep tracking gentle and private", paragraphs: [
        "There is no streak to protect. Skip days, write less or stop if tracking makes you more preoccupied or distressed. A journal should serve you rather than create another task to get right.",
        "SereneMind’s personal check-in saves entries in this browser on this device when you submit it. It does not upload your personal entries. Clearing site data, private browsing or losing the device can mean losing those notes, so keep an encrypted backup if you want to retain them."
      ] },
      { heading: "When a check-in is not enough", paragraphs: [
        "If anxiety, low mood or other symptoms persist or affect everyday life, speak with a qualified health professional. You can bring your notes if you find that useful, but you do not need a journal or a particular score to ask for support. If you are in immediate danger, contact local emergency services."
      ] }
    ],
    faq: [
      {question:"Can a mood checker diagnose anxiety or depression?",answer:"No. This check-in records your experience. It is not a clinical screening scale or a diagnostic assessment."},
      {question:"Do I need to check in every day?",answer:"No. Use it when it is useful. You can skip days or stop if tracking feels unhelpful."},
      {question:"Can I save my mood without an account?",answer:"Yes. SereneMind’s personal check-in saves in your browser without signing in. Keep an encrypted backup if you want a copy you control."}
    ],
    relatedTools: [{label:"Try the mood check-in",href:"/app/check-in"},{label:"Explore thought records",href:"/cbt/online-thought-records"}],
    relatedArticles:["pms-anxiety-overwhelm-journal","anxiety-journal-prompts-that-help"],
    sources:[{label:"NHS — Thought record CBT exercise",url:"https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/thought-record/"}]
  },
  {
    slug: "pms-anxiety-overwhelm-journal",
    title: "PMS Anxiety and Overwhelm: A Gentle Reflection Guide",
    seoTitle: "PMS Anxiety & Overwhelm: A Reflection Guide",
    description: "Feeling overwhelmed before your period? Try a gentle reflection, track your own patterns and learn when to seek support. Educational self-help, not a diagnosis.",
    excerpt: "Make a little room for premenstrual feelings, with a practical example and clear limits on what a journal can tell you.",
    imageSrc:"/images/articles/pms-journal.svg",imageAlt:"A notebook and pencil beside a tangled line becoming a simple thread",
    imageCreditName:"SereneMind CBT",imageCreditUrl:"/about",
    keywords:["PMS anxiety", "PMS overwhelm", "premenstrual mood journal", "cycle mood tracking", "CBT for women"],
    publishedAt:date,updatedAt:date,readTime:"5 min read",
    sections:[
      {heading:"Start with what you feel, not what a calendar predicts",paragraphs:[
        "If you feel more worried or overwhelmed before your period, it can help to record the experience in your own words. PMS symptoms vary between people and between cycles. A cycle date cannot tell you how you should feel, and not every difficult day has a hormonal explanation.",
        "This guide offers a short reflection you can try alongside practical support. It cannot identify a hormonal condition, diagnose PMS or PMDD, or replace a conversation with a clinician."
      ]},
      {heading:"A small reset for an overloaded moment",paragraphs:[
        "Before analysing the feeling, consider what is possible right now. Could you lower one demand, ask for help or move to a quieter place? You do not have to finish a full exercise to deserve a pause.",
        "Try this example: ‘I feel overwhelmed and keep thinking I am letting everyone down. Today has been demanding. I can postpone one nonessential task and tell someone I need a little space.’ The aim is a workable next step, not making the feeling disappear."
      ],bullets:["Name the feeling without judging it.","Write the specific thought that is adding pressure.","Ask what you would say to a friend in the same situation.","Choose one small action that respects your energy and circumstances."]},
      {heading:"Separate the thought from the situation",paragraphs:[
        "A CBT-style reflection looks at the situation, the meaning you attach to it and what you do next. For instance, ‘I snapped during a conversation’ describes an event; ‘I ruin every relationship’ is a much wider conclusion. A fairer response might be: ‘That conversation was difficult. I can apologise for my words and explain what I need.’",
        "A balanced thought should not dismiss pain, unfair workloads or an unsafe relationship. If the problem is practical or interpersonal, support and boundaries may matter more than rewriting a sentence."
      ]},
      {heading:"What to note across your own cycles",paragraphs:[
        "You might record dates, feelings, physical symptoms and the effect on everyday activities. Include context such as sleep or an unusually stressful event. The NHS suggests a symptom diary across at least two menstrual cycles for a discussion about PMS or PMDD.",
        "Keep observations separate from conclusions. ‘I felt irritable on these dates’ is an observation; ‘my hormones explain every conflict’ goes further than a diary can establish. Bring questions to a health professional rather than using an app’s pattern as a diagnosis."
      ]},
      {heading:"When to seek medical support",paragraphs:[
        "Speak with a qualified health professional if symptoms affect daily life, persist or make you think you may have PMDD. More intense premenstrual symptoms deserve assessment; you do not need to prove you have tried enough self-help first.",
        "Period pain also deserves attention in its own right. Severe or worsening pain, especially when usual pain relief has not helped, needs prompt medical advice. A stress score cannot establish that pain is normal. If you are in immediate danger, contact local emergency services."
      ]},
      {heading:"Use the tool that fits this moment",paragraphs:[
        "The PMS overwhelm check is a one-off reflection and does not save your answers. Cycle Reflections is a separate personal tool for notes you choose to keep in your browser. Both are optional. You can use the exercise on paper or leave it for another day."
      ]}
    ],
    faq:[
      {question:"Can this journal tell me whether I have PMDD?",answer:"No. A journal can help describe symptoms and their timing, but PMDD needs assessment by a qualified health professional."},
      {question:"Does CBT mean my symptoms are just in my head?",answer:"No. Looking at thoughts and coping responses does not dismiss physical symptoms or replace medical care."},
      {question:"Is a period-pain quiz enough to tell me my pain is normal?",answer:"No. A self-help quiz cannot identify the cause of pain. Seek medical advice for severe, worsening or disruptive symptoms."}
    ],
    relatedTools:[{label:"Try the PMS overwhelm check",href:"/tools/pms-overwhelm-reset"},{label:"Keep cycle reflections",href:"/app/cycle"}],
    relatedArticles:["daily-mood-check-in-for-women","stop-anxiety-thought-spirals"],
    sources:[
      {label:"NHS — PMS (premenstrual syndrome)",url:"https://www.nhs.uk/conditions/pre-menstrual-syndrome/"},
      {label:"NHS — PMDD",url:"https://www.nhs.uk/conditions/pmdd-premenstrual-dysphoric-disorder/"},
      {label:"NHS — Period pain",url:"https://www.nhs.uk/symptoms/period-pain/"}
    ]
  }
];
