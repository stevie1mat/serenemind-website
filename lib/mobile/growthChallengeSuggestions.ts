export type SuggestedChallenge = {
    category: string;
    title: string;
    anxietyLevel: number; // 1-10 estimate
};

export const SUGGESTED_CHALLENGES: SuggestedChallenge[] = [
    // Social / Assertiveness
    { category: 'Social', title: 'Give a compliment to a stranger', anxietyLevel: 4 },
    { category: 'Social', title: 'Ask a store clerk for help finding an item', anxietyLevel: 3 },
    { category: 'Social', title: 'Send a text to a friend you haven\'t seen in a while', anxietyLevel: 3 },
    { category: 'Social', title: 'Say "no" to a small request without over-explaining', anxietyLevel: 6 },
    { category: 'Social', title: 'Make a phone call instead of texting', anxietyLevel: 5 },
    { category: 'Social', title: 'Go to a coffee shop alone and sit for 15 minutes', anxietyLevel: 4 },

    // Perfectionism / Self-Compassion
    { category: 'Perfectionism', title: 'Leave the bed unmade for one morning', anxietyLevel: 3 },
    { category: 'Perfectionism', title: 'Send an email with a minor typo (and don\'t fix it)', anxietyLevel: 5 },
    { category: 'Perfectionism', title: 'Post a photo without a filter', anxietyLevel: 4 },
    { category: 'Perfectionism', title: 'Do a hobby just for fun, not to be "good" at it', anxietyLevel: 2 },
    { category: 'Perfectionism', title: 'Rest for 20 minutes without guilt', anxietyLevel: 4 },

    // Independence / Courage
    { category: 'Independence', title: 'Try a new workout class alone', anxietyLevel: 7 },
    { category: 'Independence', title: 'Drive to a new place without GPS (if safe/close)', anxietyLevel: 5 },
    { category: 'Independence', title: 'Wear an outfit you love but usually "save" for later', anxietyLevel: 3 },
    { category: 'Independence', title: 'Buy yourself flowers just because', anxietyLevel: 2 },
    { category: 'Independence', title: 'Speak up first in a meeting or group chat', anxietyLevel: 6 },
];
