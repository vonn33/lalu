/**
 * Course Card Component
 *
 * ELI5: This is a clickable card that shows a course's title,
 * description, and difficulty. Students click it to see the lessons inside.
 */

import Link from 'next/link';
import type { Course } from '@/types/database';

interface CourseCardProps {
  course: Course;
  lessonCount?: number;
  completedLessons?: number;
}

/**
 * Displays a course as a clickable card in the catalog.
 */
export function CourseCard({
  course,
  lessonCount = 0,
  completedLessons = 0,
}: CourseCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-500/20 text-green-300 border-green-500/30',
    intermediate: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    advanced: 'bg-red-500/20 text-red-300 border-red-500/30',
  };

  const difficultyEmoji = {
    beginner: '🌱',
    intermediate: '🌿',
    advanced: '🌳',
  };

  const progressPercent =
    lessonCount > 0 ? Math.round((completedLessons / lessonCount) * 100) : 0;

  return (
    <Link
      href={`/courses/${course.id}`}
      className="block group"
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-purple-500/50 hover:bg-white/15 transition-all duration-300">
        {/* Thumbnail placeholder */}
        <div className="h-32 bg-gradient-to-br from-purple-600/30 to-indigo-600/30 rounded-lg mb-4 flex items-center justify-center">
          <span className="text-5xl group-hover:scale-110 transition-transform">
            📚
          </span>
        </div>

        {/* Difficulty badge */}
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${difficultyColors[course.difficultyLevel]}`}
        >
          {difficultyEmoji[course.difficultyLevel]} {course.difficultyLevel}
        </span>

        {/* Title */}
        <h3 className="text-xl font-semibold text-white mt-3 group-hover:text-purple-300 transition-colors">
          {course.title}
        </h3>

        {/* Description */}
        {course.description && (
          <p className="text-purple-200/70 text-sm mt-2 line-clamp-2">
            {course.description}
          </p>
        )}

        {/* Progress bar */}
        {lessonCount > 0 && (
          <div className="mt-4">
            <div className="flex justify-between text-xs text-purple-300 mb-1">
              <span>
                {completedLessons}/{lessonCount} lessons
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
