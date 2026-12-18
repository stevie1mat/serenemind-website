const defaultSiteUrl = "https://serenemindcbt.com";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl;
const normalizedSiteUrl = configuredSiteUrl
  .trim()
  .replace(/^https?:\/\/www\.serenemindcbt\.com/i, "https://serenemindcbt.com")
  .replace(/\/+$/, "");

export const siteConfig = {
  name: "SereneMind CBT",
  shortName: "SereneMind",
  defaultTitle: "SereneMind CBT for Women — Free Anxiety & Mood Tools",
  description:
    "Free CBT tools for women: anxiety check-ins, mood tracking, thought journaling and cycle-aware reflections. No account needed. Your entries stay on your device.",
  positioning: "Your mind. Your progress. Your device.",
  supportingMessage:
    "CBT tools designed for women, with mood tracking, anxiety check-ins, thought reframing and cycle-aware reflection. Private progress, no account needed.",
  url: normalizedSiteUrl || defaultSiteUrl,
  email: "support@serenemindcbt.com",
  appStoreUrl:
    process.env.NEXT_PUBLIC_APP_STORE_URL ||
    "https://apps.apple.com/us/search?term=SereneMind%20CBT",
  playStoreUrl:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
    "https://play.google.com/store/apps/details?id=com.steviemat.serenemindcbt",
  keywords: [
    "SereneMind CBT",
    "SereneMind CBT for Women",
    "CBT app for women",
    "women CBT app",
    "CBT tools for women",
    "anxiety tools for women",
    "mood tracking for women",
    "cycle-aware mood tracking",
    "PMS mood journal",
    "thought reframing for overthinking",
    "women's mental wellbeing",

    "free online CBT tools",
    "CBT exercises without signup",
    "online thought record",
    "thinking traps",
    "cognitive distortions",
    "fear ladder",
    "behavioural experiments",
    "private mood tracker",
    "CBT journaling",
    "women's wellbeing CBT",
    "CBT webapp",
    "encrypted backup",
  ],
} as const;
