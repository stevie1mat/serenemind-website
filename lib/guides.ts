export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideFaq = { question: string; answer: string };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  publishedAt: string;
  updatedAt: string;
  intro: string[];
  sections: GuideSection[];
  faq: GuideFaq[];
  relatedTools: string[];
  relatedGuides: string[];
  sources: { label: string; url: string }[];
};

const NHS_SELF_HELP =
  "https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/";
const NHS_CBT =
  "https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/talking-therapies-and-counselling/cognitive-behavioural-therapy-cbt/";
const NICE_GAD = "https://www.nice.org.uk/guidance/cg113";
const NICE_MENOPAUSE = "https://www.nice.org.uk/guidance/ng23";
const NICE_PERINATAL = "https://www.nice.org.uk/guidance/cg192";
const NHS_POSTNATAL = "https://www.nhs.uk/mental-health/conditions/post-natal-depression/";
const NHS_MENOPAUSE = "https://www.nhs.uk/conditions/menopause/";

const UPDATED = "2026-12-17T09:00:00.000Z";

export const guides: Guide[] = [
  {
    slug: "free-online-cbt-tools",
    title: "Free Online CBT Tools: What to Use and How to Start",
    description:
      "Use free online CBT tools in your browser: mood check-ins, thought records, coping cards, breathing, fear ladders and goals. No account needed; progress saves on your device.",
    keywords: [
      "free online CBT tools",
      "CBT tools online",
      "free CBT exercises",
      "CBT webapp",
      "self-help CBT tools",
    ],
    publishedAt: UPDATED,
    updatedAt: UPDATED,
    intro: [
      "Cognitive behavioural therapy (CBT) is a structured approach that looks at how thoughts, feelings, body sensations and actions affect each other. Many CBT-informed exercises can be practised as self-help between everyday moments, or alongside support from a qualified professional.",
      "SereneMind CBT puts a practical set of these exercises in your browser. You can start immediately without an account, and your personal entries save on your device rather than being uploaded to our servers.",
    ],
    sections: [
      {
        heading: "What counts as a CBT-informed self-help tool?",
        paragraphs: [
          "A useful self-help tool gives you a clear structure to notice a pattern and try a different response. It is not just a mood emoji or a static article. Good tools help you record what happened, consider another view, and choose one small next step.",
        ],
        bullets: [
          "Mood and anxiety check-ins to notice patterns over time.",
          "Thought records to separate a situation from the story your mind tells about it.",
          "Coping cards and grounding exercises for difficult moments.",
          "Behavioural experiments and courage ladders to approach manageable fears.",
          "Goals, daily rituals and practice plans to turn intentions into small actions.",
        ],
      },
      {
        heading: "A simple first session in the browser",
        paragraphs: [
          "Start with a check-in. Rate your mood and anxiety, note what is influencing your day and save it on your device. If one thought keeps looping, open the Thought Journal and work through the three steps: notice, explore and reframe.",
          "If you feel physically activated, use the breathing timer or the 5-4-3-2-1 grounding exercise first. It is hard to examine a thought when your body is highly aroused. Choose one small action for the next hour rather than trying to solve everything.",
        ],
      },
      {
        heading: "How your progress is stored",
        paragraphs: [
          "Personal tool entries are saved in this browser using IndexedDB. No account is needed to use tools, save progress, view history or download and restore an encrypted backup. We do not upload your journals, check-ins, goals, fear ladders, coping cards, cycle notes or other personal entries to our servers.",
          "Progress belongs to this browser and device. Clearing site data or storage, losing the device or using private browsing can cause data loss. Clearing browser history or cached images alone does not necessarily delete this progress. Download an encrypted backup and keep the file somewhere you control.",
        ],
      },
      {
        heading: "What these tools cannot do",
        paragraphs: [
          "These tools are educational self-help. They do not diagnose conditions, provide clinician-delivered therapy or guarantee that symptoms will improve. CBT delivered by a trained professional is recommended in clinical guidelines for conditions such as generalised anxiety disorder and panic disorder, and self-help is not a replacement for that care.",
          "If you are in immediate danger or may harm yourself or someone else, contact local emergency services or a crisis line now.",
        ],
      },
    ],
    faq: [
      {
        question: "Are these CBT tools really free?",
        answer:
          "Yes. The personal CBT tools in the webapp are free to use. Subscription features are disabled in this release and are not needed for any personal tool.",
      },
      {
        question: "Do I need to create an account?",
        answer:
          "No. You can use tools, save progress on your device, review history and back up or restore without an account.",
      },
      {
        question: "Can I use these tools alongside therapy?",
        answer:
          "Many people use self-help exercises between sessions. Tell your clinician what you are trying and ask if a particular exercise fits your situation.",
      },
    ],
    relatedTools: ["check-in", "journal", "breathing", "fear-ladder", "backup"],
    relatedGuides: ["cbt-exercises-without-signup", "online-thought-records", "private-mood-tracking"],
    sources: [
      { label: "NHS Every Mind Matters — self-help CBT techniques", url: NHS_SELF_HELP },
      { label: "NHS — Cognitive behavioural therapy (CBT)", url: NHS_CBT },
      { label: "NICE CG113 — Generalised anxiety disorder and panic disorder in adults", url: NICE_GAD },
    ],
  },
  {
    slug: "cbt-exercises-without-signup",
    title: "CBT Exercises Without Signup: Start in Your Browser",
    description:
      "Try CBT exercises without signup or an account: thought records, grounding, breathing, coping cards and behavioural experiments. Progress saves locally on your device.",
    keywords: [
      "CBT exercises without signup",
      "CBT without account",
      "free CBT exercises no login",
      "online CBT exercises",
      "private CBT exercises",
    ],
    publishedAt: UPDATED,
    updatedAt: UPDATED,
    intro: [
      "A sign-up wall can stop you using a skill at the moment you need it. SereneMind CBT lets you open every personal tool without an account, and saves your entries in this browser on your device.",
      "This page explains which exercises to try first, how to use them safely, and how to keep a copy of your progress if you change devices or clear your browser.",
    ],
    sections: [
      {
        heading: "Why no signup matters",
        paragraphs: [
          "Personal CBT progress is sensitive. Requiring an account for basic tools creates another place where journals and check-ins are stored and another password to manage. Local-first storage keeps personal entries on your device and keeps the tools available immediately.",
          "No signup does not mean no backup. You can download an encrypted backup whenever you choose and restore it on another device with the same password. We never receive the password or backup contents, so we cannot recover a forgotten password.",
        ],
      },
      {
        heading: "Five exercises to try first",
        paragraphs: ["Pick one exercise that matches the moment rather than trying all of them at once."],
        bullets: [
          "Mood and anxiety check-in: name what is here and save a short record.",
          "Guided breathing: follow a gentle 4-6 or 4-7-8 timer with pause and reset.",
          "5-4-3-2-1 grounding: move through your senses when anxiety feels physical.",
          "Thought journal: describe a situation, notice a thinking trap and write a balanced thought.",
          "Coping cards: write one believable reminder to read in a hard moment.",
        ],
      },
      {
        heading: "How to keep progress across devices",
        paragraphs: [
          "Open Backup & Restore, choose and confirm a password, and download the encrypted file. Keep the file on your computer, a USB drive or personal cloud storage you control. On another device, choose the file, enter the password and preview the backup date and record counts before choosing merge or replace.",
          "A backup contains progress only up to the time it was created. A wrong password or damaged file leaves existing progress unchanged. A browser download only means the download started, so check that the file was saved where you expect.",
        ],
      },
      {
        heading: "Safety and limits",
        paragraphs: [
          "Self-help exercises are educational and can complement professional care, but they are not a diagnosis or a course of therapy. If symptoms are severe or persistent, contact a qualified health professional. If you are in immediate danger, contact local emergency services.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I save progress without an account?",
        answer:
          "Yes. Entries save automatically in this browser using IndexedDB. No login is required to save, view history, export or restore.",
      },
      {
        question: "What happens in private browsing?",
        answer:
          "Private or incognito windows may block storage or delete it when the window closes. Use a normal browser window and keep an encrypted backup if you want a copy you control.",
      },
      {
        question: "Does the webapp upload my entries?",
        answer:
          "No. Personal tool entries are not sent to our servers. Hosting requests for page files are separate. Optional AI and a future community module have different data flows and are explained before use.",
      },
    ],
    relatedTools: ["check-in", "breathing", "quick-relief", "coping-cards", "backup"],
    relatedGuides: ["free-online-cbt-tools", "private-mood-tracking", "cbt-journaling"],
    sources: [
      { label: "NHS Every Mind Matters — self-help CBT techniques", url: NHS_SELF_HELP },
      { label: "NHS — Cognitive behavioural therapy (CBT)", url: NHS_CBT },
    ],
  },
  {
    slug: "online-thought-records",
    title: "Online Thought Records: A Guided CBT Exercise",
    description:
      "Use a free online thought record to separate a situation from an anxious thought, spot thinking traps, examine evidence and write a balanced thought. Saves on your device.",
    keywords: [
      "online thought record",
      "CBT thought record",
      "thought record worksheet",
      "free thought record",
      "balanced thought exercise",
    ],
    publishedAt: UPDATED,
    updatedAt: UPDATED,
    intro: [
      "A thought record is a core CBT exercise. It helps you slow down an anxious moment and look at the difference between what happened, what you thought, and what else might be true.",
      "The goal is not to force positive thinking. It is to reach a fairer, more accurate perspective that leaves room for uncertainty and for your ability to cope.",
    ],
    sections: [
      {
        heading: "The three parts of a useful thought record",
        paragraphs: [
          "A full thought record can be long. For everyday use, three steps are enough: notice, explore and reframe. SereneMind's Thought Journal follows this structure and saves each entry in your browser.",
        ],
        bullets: [
          "Notice: describe the situation in facts and write the automatic thought. Rate anxiety from 0 to 10.",
          "Explore: name a thinking trap if one fits, then write facts that support the thought and facts that suggest another view.",
          "Reframe: write a balanced thought and rate anxiety again. Mark the record complete if you want to track finished entries.",
        ],
      },
      {
        heading: "An example",
        paragraphs: [
          "Situation: I sent a message and did not get a reply for two hours. Automatic thought: They are upset with me and I have done something wrong. Anxiety: 7/10.",
          "Thinking trap: mind-reading and fortune-telling. Evidence for: they usually reply quickly. Evidence against: they may be busy, driving or away from their phone; I do not know what they are thinking.",
          "Balanced thought: I do not know why they have not replied. Many things could be happening, and I can wait until I have more information. Anxiety after: 4/10.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "A balanced thought is not a cheerful slogan. If the thought feels unbelievable, it will not help. Try language you would use with a friend you care about. Also avoid treating feelings as facts: feeling certain does not make a prediction true.",
          "If anxiety is very high, use grounding or breathing first. A calmer body makes it easier to think flexibly.",
        ],
      },
      {
        heading: "Privacy of your thought records",
        paragraphs: [
          "Thought records contain personal details. In SereneMind CBT they save in this browser's IndexedDB and are not uploaded to our servers. You can delete individual entries or all local progress from My Progress. Download an encrypted backup if you want to keep a copy or move to another device.",
        ],
      },
    ],
    faq: [
      {
        question: "How many thought records should I do?",
        answer:
          "There is no required number. Some people complete one when a strong thought loops; others use one daily for a short period. Notice whether the exercise helps you feel clearer rather than more stuck.",
      },
      {
        question: "What if I cannot find evidence against the thought?",
        answer:
          "Start with what you do not know yet. Uncertainty is often the missing piece. You can also ask what you would say to a friend in the same situation.",
      },
      {
        question: "Is a thought record a diagnosis?",
        answer:
          "No. It is a self-help reflection exercise and does not diagnose any condition.",
      },
    ],
    relatedTools: ["journal", "thinking-traps", "coping-cards", "experiments"],
    relatedGuides: ["thinking-traps", "cbt-journaling", "free-online-cbt-tools"],
    sources: [
      { label: "NHS Every Mind Matters — self-help CBT techniques", url: NHS_SELF_HELP },
      { label: "NHS — Cognitive behavioural therapy (CBT)", url: NHS_CBT },
      { label: "NICE CG113 — Generalised anxiety disorder and panic disorder in adults", url: NICE_GAD },
    ],
  },
  {
    slug: "thinking-traps",
    title: "Thinking Traps and Cognitive Distortions: A Practical Guide",
    description:
      "Learn common thinking traps and cognitive distortions, see everyday examples, and practise a balanced response with a free browser tool that saves on your device.",
    keywords: [
      "thinking traps",
      "cognitive distortions",
      "cognitive distortions examples",
      "catastrophizing",
      "mind reading anxiety",
    ],
    publishedAt: UPDATED,
    updatedAt: UPDATED,
    intro: [
      "Thinking traps — also called cognitive distortions — are common patterns that make anxious thoughts feel more certain than they are. Everyone falls into them sometimes. Naming one can create enough distance to look at the evidence again.",
      "SereneMind's Thinking Traps tool lists nine common patterns with examples and a space to practise a balanced response. Your responses save only in your browser.",
    ],
    sections: [
      {
        heading: "Nine common thinking traps",
        paragraphs: ["These patterns are adapted from the thinking traps used in the SereneMind mobile app."],
        bullets: [
          "Fortune-telling: assuming you know the future will be negative.",
          "Over-estimating danger: treating an unlikely event as about to happen.",
          "Catastrophizing: imagining the worst outcome and that you will not cope.",
          "Mind-reading: assuming you know what others think and that it is negative.",
          "Black-and-white thinking: seeing situations as all good or all bad.",
          "Over-generalizing: making sweeping judgements from one or two events (always, never).",
          "Negative brain filter: focusing on the bad and ignoring good or neutral facts.",
          "Should statements: rigid rules about how you or others must feel or behave.",
          "Emotional reasoning: believing something is true because it feels true.",
        ],
      },
      {
        heading: "How to work with a thinking trap",
        paragraphs: [
          "First, name the pattern without judging yourself. Then ask the question that opens the trap: What else could happen? What is the evidence? What would I say to a friend? Finally, write a balanced thought that fits the facts you actually have.",
          "Naming a trap is not about proving your mind wrong. It is about giving yourself more than one possible explanation.",
        ],
      },
      {
        heading: "When thinking traps are not the whole story",
        paragraphs: [
          "Some difficult situations are real and need practical action, support or medical care. CBT-informed self-help does not ask you to reframe injustice, danger or illness into positivity. If a situation is unsafe, seek appropriate support.",
          "Persistent anxiety that interferes with daily life deserves professional assessment. Clinical guidelines recommend CBT and other evidence-based treatments delivered by trained professionals for conditions such as generalised anxiety disorder.",
        ],
      },
    ],
    faq: [
      {
        question: "Are thinking traps the same as cognitive distortions?",
        answer:
          "Yes, the terms are often used interchangeably. Both describe habitual patterns of thinking that can amplify distress.",
      },
      {
        question: "Can I save my balanced responses?",
        answer:
          "Yes. The Thinking Traps tool saves responses in this browser on your device. You can delete them from My Progress or include them in an encrypted backup.",
      },
      {
        question: "Does spotting a trap stop anxiety?",
        answer:
          "Not always. It can reduce the hold of a thought and make room for a more balanced view. Anxiety may still be present, and that is not a failure.",
      },
    ],
    relatedTools: ["thinking-traps", "journal", "coping-cards", "experiments"],
    relatedGuides: ["online-thought-records", "cbt-journaling", "fear-ladders-and-behavioural-experiments"],
    sources: [
      { label: "NHS Every Mind Matters — self-help CBT techniques", url: NHS_SELF_HELP },
      { label: "NHS — Cognitive behavioural therapy (CBT)", url: NHS_CBT },
    ],
  },
  {
    slug: "fear-ladders-and-behavioural-experiments",
    title: "Fear Ladders and Behavioural Experiments: A CBT Guide",
    description:
      "Learn how fear ladders and behavioural experiments work, how to build safe graded steps, and how to record predictions and outcomes in a private browser tool.",
    keywords: [
      "fear ladder",
      "behavioural experiments",
      "exposure ladder",
      "CBT exposure exercises",
      "graded exposure",
    ],
    publishedAt: UPDATED,
    updatedAt: UPDATED,
    intro: [
      "Avoidance can bring short-term relief and keep fear going in the long run. CBT uses gradual, planned approaches — often called graded exposure or fear ladders — and behavioural experiments to test what happens when you take a small step.",
      "These exercises are best done with care. Start with manageable steps, choose safe situations, and work with a qualified professional for overwhelming or trauma-related fears.",
    ],
    sections: [
      {
        heading: "What a fear ladder is",
        paragraphs: [
          "A fear ladder lists steps toward something you avoid, ordered from easier to harder. Each step gets an anxiety rating from 0 to 10. Early steps are usually around 3 to 4 out of 10, not 9 or 10.",
          "In SereneMind's Courage Ladders tool you can create a ladder, add steps with fear ratings, check off completed steps and save a reflection. Progress saves in your browser.",
        ],
      },
      {
        heading: "What a behavioural experiment is",
        paragraphs: [
          "A behavioural experiment treats a belief as a prediction to test. You write the belief, choose a small safe action, record what you predict will happen and rate how strongly you believe it. Afterwards you record what actually happened and what you learned.",
          "For example, a belief such as 'If I say no, they will hate me' can be tested with a small, polite refusal. The aim is to gather information, not to force a particular result.",
        ],
      },
      {
        heading: "Practising safely",
        paragraphs: [
          "Choose steps that are safe and within your control. Do not use these tools for situations that involve real danger, medical risk or trauma without professional support. It is normal for anxiety to rise during practice; the aim is to learn that you can stay with a manageable level and that predictions are not certainties.",
          "If a step feels overwhelming, make it smaller. Repetition at an easier level is more useful than forcing a hard step.",
        ],
      },
      {
        heading: "Keeping your records private",
        paragraphs: [
          "Fear ladders and experiment notes are personal. In SereneMind CBT they save in this browser's IndexedDB and are not uploaded to our servers. You can delete entries in My Progress or download an encrypted backup to keep a copy you control.",
        ],
      },
    ],
    faq: [
      {
        question: "Is a fear ladder the same as exposure therapy?",
        answer:
          "A fear ladder is a self-help planning tool based on graded exposure ideas. Exposure therapy is delivered by a trained professional and tailored to your situation. Self-help is not a replacement for therapy.",
      },
      {
        question: "How fast should I move up a ladder?",
        answer:
          "Move at your own pace. Many people repeat a step until it feels meaningfully easier before moving up. There is no prize for rushing.",
      },
      {
        question: "What if an experiment does not go as hoped?",
        answer:
          "Record what happened without judgement. A difficult outcome is still information, and it can help you make the next step smaller or ask for support.",
      },
    ],
    relatedTools: ["fear-ladder", "experiments", "challenges", "goals"],
    relatedGuides: ["thinking-traps", "free-online-cbt-tools", "online-thought-records"],
    sources: [
      { label: "NHS Every Mind Matters — self-help CBT techniques", url: NHS_SELF_HELP },
      { label: "NHS — Cognitive behavioural therapy (CBT)", url: NHS_CBT },
      { label: "NICE CG113 — Generalised anxiety disorder and panic disorder in adults", url: NICE_GAD },
    ],
  },
  {
    slug: "private-mood-tracking",
    title: "Private Mood Tracking in Your Browser: No Account Needed",
    description:
      "Track mood and anxiety privately in your browser. No account, no upload of personal entries, and an encrypted backup you control. Learn how local mood tracking works.",
    keywords: [
      "private mood tracker",
      "mood tracking without account",
      "anxiety tracker online",
      "local mood diary",
      "private anxiety check-in",
    ],
    publishedAt: UPDATED,
    updatedAt: UPDATED,
    intro: [
      "Mood and anxiety tracking can help you notice patterns, prepare for care conversations and see what helps over time. It also creates a record of sensitive personal information, so where it is stored matters.",
      "SereneMind's check-in saves mood, anxiety, body sensations and notes in this browser on your device. No account is needed, and personal entries are not uploaded to our servers.",
    ],
    sections: [
      {
        heading: "What a useful check-in records",
        paragraphs: [
          "A short check-in is easier to repeat than a long one. SereneMind asks for mood, anxiety from 0 to 10, optional sleep hours, body sensations, what is influencing your day, a short note and one small next step.",
          "Over time, the check-in history shows recent entries and a simple descriptive summary. Averages are descriptive only; they are not a diagnosis or a treatment score.",
        ],
      },
      {
        heading: "Where your check-ins live",
        paragraphs: [
          "Entries are stored in IndexedDB in this browser. They are specific to this browser and device. Clearing site data or storage, losing the device or using private browsing can cause data loss. Clearing browser history or cached images alone does not necessarily delete this progress.",
          "We cannot recover local entries. Download an encrypted backup whenever you want a copy you control, and keep the file on your computer, a USB drive or personal cloud storage.",
        ],
      },
      {
        heading: "What we do and do not claim",
        paragraphs: [
          "We do not claim that tracking alone treats anxiety or depression. Tracking is a way to notice patterns and prepare questions. If symptoms are persistent or disruptive, speak with a qualified professional.",
          "Hosting requests for page files may create standard server logs. Optional AI requests and a future community module have separate data flows and are explained before use. We do not use advertising trackers or session replay that capture personal tool content.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I track mood without signing up?",
        answer:
          "Yes. Open the check-in, save an entry and view your history without an account.",
      },
      {
        question: "Is my mood data uploaded?",
        answer:
          "No. Personal check-ins save in this browser's IndexedDB and are not sent to our servers.",
      },
      {
        question: "How do I move my check-ins to another device?",
        answer:
          "Download an encrypted backup, copy the file to the other device and restore it in Backup & Restore with the same password.",
      },
    ],
    relatedTools: ["check-in", "progress", "backup", "habits"],
    relatedGuides: ["cbt-exercises-without-signup", "free-online-cbt-tools", "cbt-journaling"],
    sources: [
      { label: "NHS Every Mind Matters — self-help CBT techniques", url: NHS_SELF_HELP },
      { label: "NHS — Cognitive behavioural therapy (CBT)", url: NHS_CBT },
    ],
  },
  {
    slug: "cbt-journaling",
    title: "CBT Journaling: Prompts and a Simple Structure",
    description:
      "Use CBT journaling to notice patterns, examine anxious thoughts and write balanced responses. Includes prompts and a private browser journal with no account needed.",
    keywords: [
      "CBT journaling",
      "CBT journal prompts",
      "anxiety journaling",
      "thought journal online",
      "private journal",
    ],
    publishedAt: UPDATED,
    updatedAt: UPDATED,
    intro: [
      "CBT journaling is more structured than free writing. It guides you from what happened to what you thought, what evidence exists and what a fairer perspective might be.",
      "You do not need to write a lot. A few clear sentences can be more useful than pages of rumination.",
    ],
    sections: [
      {
        heading: "A simple CBT journal structure",
        paragraphs: ["Use these prompts in order, or open the guided Thought Journal in the webapp."],
        bullets: [
          "What happened? Stick to observable facts.",
          "What was the automatic thought? Write it as it appeared.",
          "What did you feel in your body and how intense was it (0–10)?",
          "Which thinking trap might fit, if any?",
          "What evidence supports the thought, and what suggests another view?",
          "What is a balanced thought that fits the facts?",
          "What is one small action you can take next?",
        ],
      },
      {
        heading: "Prompts for different moments",
        paragraphs: ["Choose one or two prompts rather than answering every question."],
        bullets: [
          "What am I predicting will happen, and how certain am I?",
          "What would I say to a friend in this situation?",
          "What do I not know yet?",
          "What is in my control in the next ten minutes?",
          "What helped even slightly today?",
          "What boundary or support would reduce the load?",
        ],
      },
      {
        heading: "Keeping a private journal",
        paragraphs: [
          "SereneMind's Thought Journal saves entries in this browser's IndexedDB. No account is needed and personal entries are not uploaded to our servers. You can edit or delete entries from the journal or My Progress.",
          "Because progress is specific to this browser and device, download an encrypted backup if you want to keep a copy or restore on another device. We cannot recover local data or a forgotten backup password.",
        ],
      },
      {
        heading: "When journaling is not helping",
        paragraphs: [
          "If writing leaves you more stuck or distressed, stop and use a grounding or breathing exercise. Journaling is a self-help tool, not therapy. Persistent distress deserves support from a qualified professional.",
        ],
      },
    ],
    faq: [
      {
        question: "How long should a CBT journal entry be?",
        answer:
          "Short entries are fine. Three to five clear sentences that identify the thought and a balanced response can be enough.",
      },
      {
        question: "Can I journal during panic?",
        answer:
          "Start with breathing or grounding first. Once intensity lowers, journaling may help you process the moment.",
      },
      {
        question: "Is my journal private?",
        answer:
          "Your entries stay in this browser on your device and are not uploaded to our servers. Anyone with access to this browser profile or device may be able to open them, so use device security and encrypted backups.",
      },
    ],
    relatedTools: ["journal", "thinking-traps", "coping-cards", "progress"],
    relatedGuides: ["online-thought-records", "thinking-traps", "private-mood-tracking"],
    sources: [
      { label: "NHS Every Mind Matters — self-help CBT techniques", url: NHS_SELF_HELP },
      { label: "NHS — Cognitive behavioural therapy (CBT)", url: NHS_CBT },
    ],
  },
  {
    slug: "womens-wellbeing-and-cbt",
    title: "Women's Wellbeing and CBT: Life-Stage Support Tools",
    description:
      "Explore CBT-informed tools for women's wellbeing: cycle reflections, perimenopause and postpartum support, boundary scripts, appointment preparation and quick relief packs.",
    keywords: [
      "women's wellbeing CBT",
      "CBT for women",
      "perimenopause anxiety support",
      "postpartum anxiety tools",
      "cycle mood reflection",
    ],
    publishedAt: UPDATED,
    updatedAt: UPDATED,
    intro: [
      "Women's mental wellbeing can be shaped by many factors, including cycle changes, fertility treatment, pregnancy, postpartum recovery, perimenopause, caregiving load and work stress. A CBT-informed approach can help you notice patterns and prepare for conversations about care without assuming a single cause.",
      "SereneMind's Women+ tools are self-help reflections. They do not diagnose hormonal conditions, depression or anxiety disorders, and they do not replace care from a qualified professional.",
    ],
    sections: [
      {
        heading: "Cycle reflections without assumptions",
        paragraphs: [
          "Cycle experiences vary widely. SereneMind's Cycle Reflections tool lets you log a period start date, typical cycle length, mood and what you notice. A calendar estimate shows the day of the cycle, but it cannot confirm ovulation or a hormonal phase and must not be used for contraception.",
          "Use the log to notice your own patterns and prepare questions for a clinician, not to predict how you should feel.",
        ],
      },
      {
        heading: "Perimenopause and postpartum support",
        paragraphs: [
          "Perimenopause can bring changes in sleep, mood, anxiety, concentration and physical symptoms. The Perimenopause Toolkit helps you record focus areas, sleep, distress and questions for your provider. Persistent or disruptive symptoms deserve professional assessment.",
          "After birth, sleep strain, overwhelm and identity shifts are common, and persistent low mood or anxiety deserves professional attention. The Postpartum Pathway helps you name what is hard and draft a practical request for help. Seek urgent local help for immediate danger, confusion, or thoughts of harming yourself or a baby.",
        ],
      },
      {
        heading: "Boundaries, appointments and quick relief",
        paragraphs: [
          "Boundary Scripts offers example statements for work, family, friends and relationships, plus space to write your own. Appointment Preparation helps you summarise symptoms, triggers and questions to share only as you choose. Women's Quick Relief Packs give three-step sessions for hormonal anxiety, night spirals, work overwhelm and sleep protection.",
          "All of these entries save in this browser on your device. No account is needed, and personal entries are not uploaded to our servers. You can delete entries or download an encrypted backup whenever you choose.",
        ],
      },
      {
        heading: "What CBT can and cannot offer here",
        paragraphs: [
          "CBT-informed skills can help you notice thoughts, regulate your body and take small actions. They do not treat every cause of distress, and they are not a substitute for medical assessment, medication review or clinician-delivered therapy. Clinical guidelines recommend professional assessment and evidence-based care for menopause and perinatal mental health concerns.",
        ],
      },
    ],
    faq: [
      {
        question: "Can these tools diagnose perimenopause or postpartum depression?",
        answer:
          "No. They are reflection and preparation tools. Diagnosis requires assessment by a qualified health professional.",
      },
      {
        question: "Is the cycle estimate reliable for contraception?",
        answer:
          "No. Calendar estimates cannot confirm ovulation and must not be used for contraception.",
      },
      {
        question: "Do I need an account to use Women+ tools?",
        answer:
          "No. Every Women+ tool works without an account and saves entries in this browser on your device.",
      },
    ],
    relatedTools: ["cycle", "life-stage", "perimenopause", "postpartum", "boundary-scripts", "care-notes", "relief-packs"],
    relatedGuides: ["private-mood-tracking", "cbt-exercises-without-signup", "free-online-cbt-tools"],
    sources: [
      { label: "NHS — Menopause", url: NHS_MENOPAUSE },
      { label: "NICE NG23 — Menopause: identification and management", url: NICE_MENOPAUSE },
      { label: "NHS — Postnatal depression", url: NHS_POSTNATAL },
      { label: "NICE CG192 — Antenatal and postnatal mental health", url: NICE_PERINATAL },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
