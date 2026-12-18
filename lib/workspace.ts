import type { ToolSlug } from "./local/types";

export type ToolCategory = "Mind Lab" | "Action Paths" | "Women+" | "Calm & Care";

export type WorkspaceTool = {
  slug: ToolSlug | "progress" | "backup" | "community" | "renne";
  title: string;
  category: ToolCategory;
  description: string;
  intro?: string;
  steps?: string[];
  related: string[];
  personal: boolean;
  indexable: boolean;
  womenOnly?: boolean;
};

export const CATEGORIES: ToolCategory[] = ["Mind Lab", "Action Paths", "Women+", "Calm & Care"];

export const workspaceTools: WorkspaceTool[] = [
  {
    slug: "check-in",
    title: "Mood & Anxiety Check-In",
    category: "Calm & Care",
    description: "Check in with your mood, anxiety, body sensations and what is affecting your day.",
    intro:
      "Notice what is here, without judging it. Saved check-ins stay in this browser and build a private history you can review at your own pace.",
    steps: ["Choose the mood that fits this moment.", "Rate anxiety and note body sensations.", "Add what is influencing your day, then save on this device."],
    related: ["breathing", "journal", "anchor-plan"],
    personal: true,
    indexable: true,
  },
  {
    slug: "journal",
    title: "Thought Journal",
    category: "Mind Lab",
    description: "Work through an anxious thought with a guided CBT thought record and a balanced thought.",
    intro:
      "A thought record helps separate an event from the story your mind tells about it. The goal is a fairer perspective, not forced positivity.",
    steps: ["Describe the situation and the automatic thought.", "Notice thinking traps and check the evidence.", "Write a balanced thought and rate how you feel again."],
    related: ["thinking-traps", "experiments", "coping-cards"],
    personal: true,
    indexable: true,
  },
  {
    slug: "coping-cards",
    title: "Coping Cards",
    category: "Mind Lab",
    description: "Create personal coping statements to read during difficult moments.",
    intro:
      "Prepare words you can return to when anxious thoughts are loud. Use language that feels believable and kind.",
    steps: ["Choose a category.", "Pick a prompt or write your own statement.", "Save the card and favourite the ones you want close."],
    related: ["quick-relief", "journal", "anchor-plan"],
    personal: true,
    indexable: true,
  },
  {
    slug: "experiments",
    title: "Belief Experiments",
    category: "Mind Lab",
    description: "Test an anxious belief with a small behavioural experiment, predictions and reflection.",
    intro:
      "Treat a belief as a prediction you can investigate. Choose a safe, everyday action, record what you expect and compare it with what actually happens.",
    steps: ["Name a testable belief and rate how strongly you believe it.", "Plan a small safe action and write a prediction.", "Record the outcome, what you learned and your new belief rating."],
    related: ["fear-ladder", "journal", "thinking-traps"],
    personal: true,
    indexable: true,
  },
  {
    slug: "fear-ladder",
    title: "Courage Ladders",
    category: "Action Paths",
    description: "Build a CBT fear ladder with small steps, anxiety ratings and step completion.",
    intro:
      "Gradual practice can help you approach things you avoid. Build a ladder from an easier step to a harder one and repeat each step at your pace.",
    steps: ["Name the fear and why facing it matters.", "Add steps from easiest to hardest with anxiety ratings.", "Mark completed steps and add a reflection."],
    related: ["experiments", "challenges", "breathing"],
    personal: true,
    indexable: true,
  },
  {
    slug: "challenges",
    title: "Comfort-Zone Challenges",
    category: "Action Paths",
    description: "Plan small comfort-zone challenges, compare predicted and actual anxiety, and reflect.",
    intro:
      "A small action can move you toward what matters, even while anxiety is present. Pick something achievable today.",
    steps: ["Choose a suggested challenge or write your own.", "Rate predicted anxiety before the action.", "Complete it, rate actual anxiety and record what you learned."],
    related: ["fear-ladder", "goals", "experiments"],
    personal: true,
    indexable: true,
  },
  {
    slug: "goals",
    title: "Goals",
    category: "Action Paths",
    description: "Set meaningful goals, choose target dates and track small steps toward completion.",
    intro:
      "A useful goal describes something you can do, rather than a feeling you must achieve. Keep the first step small.",
    steps: ["Name one goal that matters to you.", "Add why it matters and a target date.", "Break it into small steps and mark progress."],
    related: ["habits", "challenges", "anxiety-plan"],
    personal: true,
    indexable: true,
  },
  {
    slug: "habits",
    title: "Daily Rituals",
    category: "Action Paths",
    description: "Build repeatable routines for sleep, movement, nourishment and connection.",
    intro:
      "Small routines can support your day. Choose flexible habits that fit your health, energy and circumstances.",
    steps: ["Pick a default ritual or add your own.", "Make the action specific and manageable.", "Check off today's practice and return tomorrow."],
    related: ["goals", "check-in", "breathing"],
    personal: true,
    indexable: true,
  },
  {
    slug: "anchor-plan",
    title: "Personal Anchor Plan",
    category: "Calm & Care",
    description: "Write a personal support and safety plan with warning signs, coping actions and trusted contacts.",
    intro:
      "Prepare a plan while you have space to think. Keep another accessible copy and share it with people you trust if that helps. This tool is not an emergency service.",
    steps: ["Notice your early warning signs.", "List coping actions and trusted people you can contact.", "Add professional support and ways to make your surroundings safer."],
    related: ["quick-relief", "coping-cards", "breathing"],
    personal: true,
    indexable: true,
  },
  {
    slug: "anxiety-plan",
    title: "Anxiety Practice Plan",
    category: "Calm & Care",
    description: "Create a personal CBT practice plan with next-hour actions and weekly goals.",
    intro:
      "Start with what would help most today. Your plan is a flexible practice guide, not a diagnosis or treatment prescription.",
    steps: ["Choose your focus.", "Edit a gentle action for the next hour.", "Set one manageable practice for this week."],
    related: ["journal", "habits", "fear-ladder"],
    personal: true,
    indexable: true,
  },
  {
    slug: "cycle",
    title: "Cycle Reflections",
    category: "Women+",
    description: "Log period dates and reflect on mood alongside your cycle, without assuming how you should feel.",
    intro:
      "Cycle experiences vary. Logging your own patterns can help you prepare questions for a clinician. Calendar estimates cannot confirm ovulation and must not be used for contraception.",
    steps: ["Log the start of your last period and typical cycle length.", "Record how you actually feel instead of assuming a phase decides your mood.", "Review your entries and seek care for persistent or disruptive symptoms."],
    related: ["life-stage", "care-notes", "check-in"],
    personal: true,
    indexable: true,
  },
  {
    slug: "life-stage",
    title: "Life-Stage Check-In",
    category: "Women+",
    description: "Reflect on wellbeing across cycle changes, fertility, postpartum, perimenopause and caregiving.",
    intro:
      "Your experience deserves attention. Use this check-in to name what you need, without trying to diagnose the cause of symptoms.",
    steps: ["Choose the life stage that fits.", "Select the areas affecting you today.", "Choose a supportive next step or prepare questions for care."],
    related: ["cycle", "perimenopause", "postpartum", "care-notes"],
    personal: true,
    indexable: true,
  },
  {
    slug: "perimenopause",
    title: "Perimenopause Toolkit",
    category: "Women+",
    description: "Track mood, sleep and concerns during perimenopause and prepare for a care conversation.",
    intro:
      "Life transitions can bring unfamiliar experiences. Record what you notice, use practical supports and discuss persistent changes with a qualified clinician.",
    steps: ["Name what feels hardest today.", "Note sleep, distress and concerns.", "Pick a calming action and write questions for your provider."],
    related: ["breathing", "care-notes", "habits"],
    personal: true,
    indexable: true,
  },
  {
    slug: "postpartum",
    title: "Postpartum Pathway",
    category: "Women+",
    description: "Name your support needs after birth and draft a practical request for help.",
    intro:
      "You do not have to manage everything alone. This reflection can help you ask for practical support. Persistent low mood or anxiety deserves professional attention. Seek urgent local help for immediate danger, confusion, or thoughts of harming yourself or a baby.",
    steps: ["Name what is hardest right now.", "Choose someone who can help with a concrete task.", "Write a specific request and one way to care for yourself today."],
    related: ["care-notes", "anchor-plan", "check-in"],
    personal: true,
    indexable: true,
  },
  {
    slug: "care-notes",
    title: "Appointment Preparation",
    category: "Women+",
    description: "Prepare an appointment summary with symptoms, triggers and questions for a healthcare provider.",
    intro:
      "A short summary can help you explain what has been happening and what you want from an appointment. Share only the information you choose. Your notes stay on this device unless you choose to print them.",
    steps: ["Describe symptoms and how they affect your day.", "Note triggers and what you have already tried.", "Write your most important questions, then print or copy your summary."],
    related: ["cycle", "life-stage", "perimenopause"],
    personal: true,
    indexable: true,
  },
  {
    slug: "boundary-scripts",
    title: "Boundary Scripts",
    category: "Women+",
    description: "Practise clear boundary statements for work, family, friends and relationships.",
    intro:
      "Boundaries can be brief, respectful and specific. Adapt a phrase to fit your situation. If a relationship is unsafe, seek appropriate support rather than practising confrontation.",
    steps: ["Choose a situation where you need space.", "Start from an example or write your own script.", "Save the scripts you want to practise."],
    related: ["coping-cards", "journal", "goals"],
    personal: true,
    indexable: true,
  },
  {
    slug: "breathing",
    title: "Guided Breathing",
    category: "Calm & Care",
    description: "Follow a gentle breathing timer with optional 4-7-8 pacing, pause and reset.",
    intro:
      "Breathe comfortably. There is no need to fill your lungs or match the timer perfectly. Stop and breathe normally if you feel dizzy or uncomfortable.",
    steps: ["Pick gentle 4-6 breathing or 4-7-8 pacing.", "Press begin and follow the timer at your own pace.", "Pause or reset whenever you need to."],
    related: ["quick-relief", "relief-packs", "check-in"],
    personal: true,
    indexable: true,
  },
  {
    slug: "quick-relief",
    title: "Quick Relief",
    category: "Calm & Care",
    description: "A guided 5-4-3-2-1 grounding exercise and calming tools for an overwhelming moment.",
    intro:
      "If your anxiety is peaking right now, start here. Move through the grounding steps slowly, or open a breathing exercise.",
    steps: ["Move through the five senses one at a time.", "Notice what you can see, feel, hear, smell and taste.", "Choose one small next action."],
    related: ["breathing", "anchor-plan", "coping-cards"],
    personal: true,
    indexable: true,
  },
  {
    slug: "relief-packs",
    title: "Women's Quick Relief Packs",
    category: "Women+",
    description: "Step-by-step sessions for hormonal anxiety, night spirals, work overwhelm and sleep protection.",
    intro:
      "Short guided sessions for moments when it is hard to decide what to do first. Each pack has three steps and an optional pacing timer.",
    steps: ["Choose the pack that matches this moment.", "Complete one step at a time.", "Save the completed session if you want a record."],
    related: ["breathing", "boundary-scripts", "habits"],
    personal: true,
    indexable: true,
  },
  {
    slug: "thinking-traps",
    title: "Thinking Traps",
    category: "Mind Lab",
    description: "Explore thinking traps and cognitive distortions, with examples and a balanced response practice.",
    intro:
      "Thinking traps are common patterns that can make anxious thoughts feel more certain than they are. Naming one can create a little distance.",
    steps: ["Read through the traps or filter to the one that fits.", "Read the question and example.", "Write a balanced response and save it if helpful."],
    related: ["journal", "experiments", "coping-cards"],
    personal: true,
    indexable: true,
  },
  {
    slug: "life-stage-circles",
    title: "Life-Stage Circles",
    category: "Women+",
    description: "Private conversation prompts for fertility, postpartum, perimenopause and caregiver load.",
    intro:
      "Prepare a private reflection for a life-stage conversation. Community posting is not enabled yet, so prompts and writing stay on this device.",
    steps: ["Choose a life-stage prompt.", "Write a private reflection or adapt it as a message to someone you trust.", "Save it locally if you want to return to it."],
    related: ["life-stage", "boundary-scripts", "community"],
    personal: true,
    indexable: true,
  },
  {
    slug: "learn",
    title: "Learn Library",
    category: "Mind Lab",
    description: "Read practical CBT lessons on anxiety, panic, sleep, relationships and work.",
    intro:
      "Short, practical lessons based on CBT ideas. They are educational and do not replace care from a qualified professional.",
    steps: ["Choose a category or browse all lessons.", "Open a lesson and read at your pace.", "Try the linked tool when you are ready."],
    related: ["journal", "thinking-traps", "breathing"],
    personal: true,
    indexable: true,
  },
  {
    slug: "renne",
    title: "Optional AI Practice Companion",
    category: "Calm & Care",
    description: "Ask for a small CBT practice step with an optional AI conversation. Nothing is sent until you agree.",
    intro:
      "Renne is optional. Before any message is sent, this page explains what leaves your browser and to whom. Your journals, check-ins and other local progress are never attached automatically.",
    steps: ["Read what is sent and to whom.", "Type only what you are comfortable sending.", "Use the guided tools if AI is unavailable."],
    related: ["journal", "thinking-traps", "quick-relief"],
    personal: false,
    indexable: false,
  },
  {
    slug: "progress",
    title: "My Progress",
    category: "Action Paths",
    description: "Review, export or delete the exercises saved locally on this device, and manage backups.",
    intro:
      "Everything here comes from this browser's local storage. Nothing on this page is uploaded to a server.",
    steps: ["Filter saved entries by tool.", "Open an entry to read or delete it.", "Export a plain CSV or open Backup & Restore."],
    related: ["backup", "check-in", "journal"],
    personal: true,
    indexable: false,
  },
  {
    slug: "backup",
    title: "Encrypted Backup & Restore",
    category: "Calm & Care",
    description: "Download an encrypted backup of your local progress, or restore one entirely in your browser.",
    intro:
      "Backups are encrypted in your browser with a password you choose. We never receive the password, the key, or the backup contents.",
    steps: ["Choose a password and download the encrypted file.", "Keep the file somewhere you control.", "Restore it here or on another device with the same password."],
    related: ["progress", "check-in", "journal"],
    personal: true,
    indexable: false,
  },
  {
    slug: "community",
    title: "Support Circle",
    category: "Calm & Care",
    description: "A planned peer-support space. Not enabled yet while participation rules are being decided.",
    intro:
      "Community is a separate module from personal progress. Personal journals and saved entries are never included in a post.",
    steps: ["Read the planned participation rules below.", "Personal tools stay available with no sign-in.", "Check back when community participation is enabled."],
    related: ["life-stage-circles", "progress"],
    personal: false,
    indexable: false,
  },
];

export const allWorkspaceTools = workspaceTools;

export function findTool(slug: string): WorkspaceTool | undefined {
  return workspaceTools.find((tool) => tool.slug === slug);
}

export function toolsByCategory(category: ToolCategory): WorkspaceTool[] {
  return workspaceTools.filter((tool) => tool.category === category);
}

export const PRIVATE_TOOL_SLUGS = new Set(["progress", "backup", "community", "renne"]);

export const DISABLED_SUBSCRIPTION_FEATURES = [
  "SereneMind Plus subscription checkout",
  "Subscription-only guided programs",
  "Subscription-only AI plan generation",
];
