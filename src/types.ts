export interface ToyTelemetry {
  id: string;
  timestamp: string;
  durationMinutes: number;
  totalTaps: number;
  peakShakeIntensity: number; // in G-force
  orientationTransitionsCount: number; // spatial face-flips
  squeezePressureAvg: number; // in Newtons
  vocalizationCount: number; // sounds cooed/babbled during play
  oralExplorationDuration: number; // in seconds
  colorMatches: string[]; // dominant sensory colors activated
  toySensationProfile: string; // descriptive nickname of the play style
}

export interface MetricRating {
  score: number;
  label: string;
  description: string;
}

export interface PlaySynthesis {
  summary: string;
  cognitiveRating: MetricRating;
  motorRating: MetricRating;
  sensoryRating: MetricRating;
  recommendations: string[];
  isDemoMode?: boolean;
}

export interface CommunityPost {
  id: string;
  author: string;
  babyAgeRange: string;
  avatarColor: string;
  title: string;
  content: string;
  tags: string[];
  likes: number;
  commentsCount: number;
  hasLiked?: boolean;
  timestamp: string;
}

export interface PediatricVisit {
  id: string;
  visitAge: string; // e.g. "6 Months Checkup", "9 Months Checkup"
  date: string;
  doctorName: string;
  heightPercentile: string;
  weightPercentile: string;
  notes: string;
  completedChecklists: string[];
  upcomingTopics: string[];
}
