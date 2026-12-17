export type Platform = "pc" | "console";
export type ModuleKey =
  | "HOME" | "DISCOVER" | "PLAY" | "LIBRARY" | "RANK" | "QUESTS"
  | "TOURNAMENTS" | "SOCIAL" | "PROFILE" | "INVENTORY" | "PREMIUM" | "SETTINGS"
  | "PLAYNEX LIVE";

export interface GameEntry {
  id: string;
  title: string;
  platforms: Platform[];
  genres: string[];
  officialUrl: string;
  officialSource: string;
  verifiedAt: string;
  verificationStatus: "verified";
}

export interface CatalogResponse {
  items: GameEntry[];
  total: number;
  status: "ready" | "catalogue_under_construction";
}

export interface ApiHealth {
  service: string;
  status: "ok";
  stage: "development";
}
