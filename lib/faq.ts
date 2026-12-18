export const webFaq = [
  {
    question: "Do I need an account to use the CBT tools?",
    answer:
      "No. Open the webapp and use every personal tool without signing in. Your check-ins, journals, goals, fear ladders, coping cards and other entries save automatically in this browser on your device.",
  },
  {
    question: "Where is my personal progress stored?",
    answer:
      "In this browser's IndexedDB storage on this device. We do not upload your journals, check-ins, goals, fear ladders, coping cards, cycle notes or other personal tool entries to our servers. Hosting requests for the pages themselves are separate from your saved progress.",
  },
  {
    question: "What happens if I clear my browser data or lose my device?",
    answer:
      "Progress is specific to this browser and device. Clearing site data or storage, losing the device, or using private browsing can cause data loss. Clearing browser history or cached images alone does not necessarily delete this progress. Download an encrypted backup and keep it somewhere you control.",
  },
  {
    question: "How do encrypted backups work?",
    answer:
      "You choose and confirm a password. Your browser encrypts your progress with Web Crypto using a password-based key (PBKDF2-HMAC-SHA-256 with a random salt) and authenticated encryption (AES-256-GCM with a fresh random IV). The file downloads to your device. We never receive your password, key, backup contents or decrypted progress, so we cannot recover a forgotten backup password.",
  },
  {
    question: "Can I restore a backup on another device?",
    answer:
      "Yes. Open Backup & Restore in another browser or device, choose the backup file, enter the same password and preview the backup date and record counts. You can merge entries or replace progress on that device. A wrong password or damaged file leaves existing progress unchanged.",
  },
  {
    question: "Does a browser download mean my backup is safe?",
    answer:
      "No. A download only means your browser started saving the file. Check your Downloads folder and copy the file to a computer, USB drive or personal cloud storage you control. A reminder appears when progress changes after your last successful backup in this browser.",
  },
  {
    question: "Is SereneMind CBT a replacement for therapy?",
    answer:
      "No. These are educational CBT-informed self-help exercises. They do not diagnose conditions, provide clinician-delivered therapy or guarantee outcomes. A qualified professional can help you decide what support fits your needs. If you are in immediate danger, contact local emergency services.",
  },
  {
    question: "What about the Support Circle community and optional AI?",
    answer:
      "The Support Circle is not enabled yet. Community posting would be intentionally shared data and is separate from personal progress; personal entries are never included automatically. Renne, the optional AI companion, explains what text is sent and to whom before anything is sent, and never reads your saved progress. Personal tools work without AI.",
  },
];
