
export interface InstagramUser {
  handle: string;
  name: string;
  bio?: string;
  followerCount?: string;
  isPublic: boolean;
  category?: string;
  relevance: number; // 0-100 score for how local they are
}

export interface Neighborhood {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  tags: string[];
}

export interface ScanLog {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface SearchResult {
  users: InstagramUser[];
  sources: { title: string; uri: string }[];
}
