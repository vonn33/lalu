/**
 * Supabase Database Service
 *
 * ELI5: This is the "messenger" between our app and the database.
 * Instead of pages talking directly to Supabase, they ask this
 * service to fetch or save data. This keeps our code organized.
 *
 * RULE: All database calls go through this file or lessonService.
 * UI components should NEVER import Supabase directly.
 */

import { createClient } from '@/lib/supabase/server';
import type { Course, Lesson, Profile, StudentProgress } from '@/types/database';

/**
 * Fetches the current user's profile.
 *
 * @returns The profile or null if not found
 */
export async function getProfile(): Promise<Profile | null> {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      console.error('Error fetching profile:', error.message);
      return null;
    }

    return mapProfileFromDatabase(data);
  } catch (unexpectedError) {
    console.error('Unexpected error fetching profile:', unexpectedError);
    return null;
  }
}

/**
 * Updates the current user's profile.
 *
 * @param updates - Partial profile data to update
 * @returns Success status
 */
export async function updateProfile(
  updates: Partial<Pick<Profile, 'displayName' | 'avatarUrl'>>
): Promise<boolean> {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { error } = await supabase
      .from('profiles')
      .update({
        display_name: updates.displayName,
        avatar_url: updates.avatarUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);

    if (error) {
      console.error('Error updating profile:', error.message);
      return false;
    }

    return true;
  } catch (unexpectedError) {
    console.error('Unexpected error updating profile:', unexpectedError);
    return false;
  }
}

/**
 * Fetches all published courses.
 *
 * @returns Array of courses sorted by order_index
 */
export async function getCourses(): Promise<Course[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('is_published', true)
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching courses:', error.message);
      return [];
    }

    return data.map(mapCourseFromDatabase);
  } catch (unexpectedError) {
    console.error('Unexpected error fetching courses:', unexpectedError);
    return [];
  }
}

/**
 * Fetches a single course by ID.
 *
 * @param courseId - The course UUID
 * @returns The course or null if not found
 */
export async function getCourseById(courseId: string): Promise<Course | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('id', courseId)
      .eq('is_published', true)
      .single();

    if (error) {
      console.error('Error fetching course:', error.message);
      return null;
    }

    return mapCourseFromDatabase(data);
  } catch (unexpectedError) {
    console.error('Unexpected error fetching course:', unexpectedError);
    return null;
  }
}

/**
 * Fetches all lessons for a course.
 *
 * @param courseId - The course UUID
 * @returns Array of lessons sorted by order_index
 */
export async function getLessonsByCourse(courseId: string): Promise<Lesson[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('course_id', courseId)
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching lessons:', error.message);
      return [];
    }

    return data.map(mapLessonFromDatabase);
  } catch (unexpectedError) {
    console.error('Unexpected error fetching lessons:', unexpectedError);
    return [];
  }
}

/**
 * Fetches a single lesson by ID.
 *
 * @param lessonId - The lesson UUID
 * @returns The lesson or null if not found
 */
export async function getLessonById(lessonId: string): Promise<Lesson | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('id', lessonId)
      .single();

    if (error) {
      console.error('Error fetching lesson:', error.message);
      return null;
    }

    return mapLessonFromDatabase(data);
  } catch (unexpectedError) {
    console.error('Unexpected error fetching lesson:', unexpectedError);
    return null;
  }
}

// ============================================================
// Database Mappers (snake_case → camelCase)
// ============================================================

interface DatabaseProfile {
  id: string;
  display_name: string;
  avatar_url: string | null;
  current_level: number;
  total_xp: number;
  created_at: string;
  updated_at: string;
}

interface DatabaseCourse {
  id: string;
  title: string;
  description: string | null;
  difficulty_level: 'beginner' | 'intermediate' | 'advanced';
  thumbnail_url: string | null;
  is_published: boolean;
  created_at: string;
}

interface DatabaseLesson {
  id: string;
  course_id: string;
  title: string;
  description?: string | null;
  content_path: string;
  order_index: number;
  xp_reward: number;
  estimated_minutes: number | null;
  created_at: string;
}

function mapProfileFromDatabase(row: DatabaseProfile): Profile {
  return {
    id: row.id,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    currentLevel: row.current_level,
    totalXp: row.total_xp,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapCourseFromDatabase(row: DatabaseCourse): Course {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    difficultyLevel: row.difficulty_level,
    thumbnailUrl: row.thumbnail_url,
    isPublished: row.is_published,
    createdAt: row.created_at,
  };
}

function mapLessonFromDatabase(row: DatabaseLesson): Lesson {
  return {
    id: row.id,
    courseId: row.course_id,
    title: row.title,
    contentPath: row.content_path,
    orderIndex: row.order_index,
    xpReward: row.xp_reward,
    estimatedMinutes: row.estimated_minutes,
    createdAt: row.created_at,
  };
}
