/**
 * Lesson-related type definitions for the LaLU platform.
 *
 * ELI5: These types describe the content of lessons and how
 * they appear in listings vs. when being read in detail.
 */

import { Lesson, StudentProgress } from './database';

/**
 * A lesson with its associated course title.
 * Used when displaying lessons in lists.
 */
export interface LessonWithCourse extends Lesson {
  courseTitle: string;
}

/**
 * A lesson with the current student's progress attached.
 * Used to show completion status in the UI.
 */
export interface LessonWithProgress extends Lesson {
  progress: StudentProgress | null;
}

/**
 * Metadata extracted from MDX lesson frontmatter.
 */
export interface LessonFrontmatter {
  title: string;
  description?: string;
  estimatedMinutes?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  tags?: string[];
}

/**
 * Complete lesson data including MDX content.
 */
export interface LessonContent {
  frontmatter: LessonFrontmatter;
  content: string;
}
