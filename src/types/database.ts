/**
 * Database type definitions for the LaLU English Learning Platform.
 *
 * ELI5: These types describe the shape of our data tables.
 * Think of them like a template that tells TypeScript what
 * columns each table has and what type of data they hold.
 */

/**
 * Represents a user profile extending Supabase auth.users.
 * Stores student display info and gamification progress.
 */
export interface Profile {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  currentLevel: number;
  totalXp: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Represents a course containing multiple lessons.
 * Courses can be filtered by difficulty level.
 */
export interface Course {
  id: string;
  title: string;
  description: string | null;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  thumbnailUrl: string | null;
  isPublished: boolean;
  createdAt: string;
}

/**
 * Represents a single lesson within a course.
 * Lessons are MDX content files with XP rewards.
 */
export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  contentPath: string;
  orderIndex: number;
  xpReward: number;
  estimatedMinutes: number | null;
  createdAt: string;
}

/**
 * Tracks a student's progress through lessons.
 * Each record represents one student's status on one lesson.
 */
export interface StudentProgress {
  id: string;
  studentId: string;
  lessonId: string;
  isCompleted: boolean;
  completedAt: string | null;
  score: number | null;
  timeSpentSeconds: number | null;
  createdAt: string;
}

/**
 * Records XP transactions for gamification tracking.
 * Every XP gain/loss is logged here for history.
 */
export interface XpTransaction {
  id: string;
  studentId: string;
  amount: number;
  source: 'lesson_complete' | 'quiz_bonus' | 'streak_bonus' | 'daily_login';
  sourceId: string | null;
  createdAt: string;
}

/**
 * Helper type for inserting new rows (excludes auto-generated fields).
 */
export type InsertProfile = Omit<Profile, 'id' | 'createdAt' | 'updatedAt'> & {
  id: string; // Must match auth.users id
};

export type InsertCourse = Omit<Course, 'id' | 'createdAt'>;
export type InsertLesson = Omit<Lesson, 'id' | 'createdAt'>;
export type InsertStudentProgress = Omit<StudentProgress, 'id' | 'createdAt'>;
export type InsertXpTransaction = Omit<XpTransaction, 'id' | 'createdAt'>;
