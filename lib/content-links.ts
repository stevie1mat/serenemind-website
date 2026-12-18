/** Intent-based links keep related exercises and reading connected. */
export const toolReading: Record<string, { href: string; label: string }[]> = {
  "check-in": [{href:"/articles/daily-mood-check-in-for-women",label:"How to do a daily mood check-in"},{href:"/cbt/private-mood-tracking",label:"Private mood tracking"}],
  "cycle": [{href:"/articles/pms-anxiety-overwhelm-journal",label:"PMS anxiety and overwhelm"},{href:"/cbt/womens-wellbeing-and-cbt",label:"CBT for women across life stages"}],
  "cycle-mood-insight-check": [{href:"/articles/pms-anxiety-overwhelm-journal",label:"A gentle premenstrual reflection"},{href:"/app/cycle",label:"Save your cycle reflections"}],
  "pms-overwhelm-reset": [{href:"/articles/pms-anxiety-overwhelm-journal",label:"PMS anxiety: reflection and support"},{href:"/app/relief-packs",label:"Women’s quick relief packs"}],
  "period-pain-stress-check": [{href:"/articles/pms-anxiety-overwhelm-journal",label:"Cycle notes and when to seek support"},{href:"/app/care-notes",label:"Prepare notes for an appointment"}],
  "journal": [{href:"/cbt/online-thought-records",label:"How a thought record works"},{href:"/articles/anxiety-journal-prompts-that-help",label:"Anxiety journal prompts"}],
  "breathing": [{href:"/articles/breathing-exercises-for-panic-and-anxiety",label:"Gentle breathing exercises"}],
  "quick-relief": [{href:"/cbt/womens-wellbeing-and-cbt",label:"Women’s wellbeing and CBT"}],
};

export const toolSearchCopy: Record<string, {title:string;description:string}> = {
  "check-in": {title:"Mood Check-In for Women — Free & Private",description:"Name your mood, rate anxiety and note what might help next. A free check-in tool for women, saved on your device without an account."},
  "cycle": {title:"Cycle & Mood Journal for Women",description:"Keep period dates, mood and cycle reflections together in a private browser journal. Record your own experience without predicting how you should feel."},
  "journal": {title:"CBT Thought Journal — Free Online Tool",description:"Work through an anxious thought with a guided CBT thought record. Explore evidence, name thinking traps and write a fairer response privately."},
  "breathing": {title:"Guided Breathing Timer — Free Online",description:"Follow a gentle breathing exercise with a visual timer, pause and reset. Choose a comfortable pace and use the guide without an account."},
  "pms-overwhelm-reset": {title:"PMS Overwhelm Check — Free Reflection Tool",description:"Pause with a short PMS overwhelm check and choose one manageable next step. No account or saved answers. Self-help, not a PMS or PMDD diagnosis."},
  "cycle-mood-insight-check": {title:"Cycle Mood Check — A Gentle Self-Reflection",description:"Reflect on mood, stress and your cycle with a short private check. Explore next steps without assuming hormones explain every feeling."},
  "period-pain-stress-check": {title:"Period Pain & Stress Check — Self-Reflection",description:"Reflect on the stress around period pain and prepare a practical next step. This check cannot tell you whether pain is normal or diagnose its cause."},
};
