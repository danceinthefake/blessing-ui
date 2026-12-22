export const moods = { light: "Daylight", golden: "Golden Hour", dark: "Night" } as const;
export type Mood = keyof typeof moods;
