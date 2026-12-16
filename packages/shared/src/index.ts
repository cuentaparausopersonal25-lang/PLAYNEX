export type Platform = "pc" | "console";
export type ModuleKey = "home" | "discover" | "play" | "library" | "rank" | "quests" | "tournaments" | "social" | "profile" | "inventory" | "premium" | "settings" | "live";
export interface GameEntry { id: string; title: string; platform: Platform; officialUrl: string; verifiedAt?: string; }
