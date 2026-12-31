export interface Summary {
  totalMoods: number;
  totalJournals: number;
  totalGoals: number;
  completedGoals: number;
  pendingGoals: number;
  completionPercentage: number;
}

export interface Mood {
  id: number;
  mood: string;
  intensity: number;
  energy: number;
  sleep_hours: number;
  mood_trigger: string;
  created_at: string;
}

export interface Journal {
  journal_id: number;
  title: string;
  content: string;
  created_at: string;
}

export interface Goal {
  goal_id: number;
  title: string;
  description: string;
  status: string;
  target_date: string;
}

export interface MoodStat {
  mood: string;
  count: number;
}

export interface DashboardData {
  summary: Summary;
  recentMoods: Mood[];
  recentJournals: Journal[];
  recentGoals: Goal[];
  moodStats: MoodStat[];
}