export interface LearnerProgress {
  userId: string;
  courseId: string;
  completedLessons: number;
  totalLessons: number;
  lastUpdated: string;
}

export interface TicketTwoState {
  isLoading: boolean;
  error: string | null;
  progressData: LearnerProgress | null;
}