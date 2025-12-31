/**
 * Lesson Card Component
 *
 * ELI5: This card shows a single lesson with its title, XP reward,
 * and whether the student has completed it. Clicking opens the lesson.
 */

import Link from 'next/link';
import type { Lesson } from '@/types/database';

interface LessonCardProps {
  lesson: Lesson;
  courseId: string;
  isCompleted?: boolean;
  isLocked?: boolean;
}

/**
 * Displays a lesson as a clickable card in the lesson list.
 */
export function LessonCard({
  lesson,
  courseId,
  isCompleted = false,
  isLocked = false,
}: LessonCardProps) {
  const baseClasses =
    'block p-4 rounded-xl border transition-all duration-300';

  const stateClasses = isLocked
    ? 'bg-white/5 border-white/10 cursor-not-allowed opacity-50'
    : isCompleted
    ? 'bg-green-500/10 border-green-500/30 hover:border-green-500/50'
    : 'bg-white/10 border-white/20 hover:border-purple-500/50 hover:bg-white/15';

  const content = (
    <div className={`${baseClasses} ${stateClasses}`}>
      <div className="flex items-start gap-4">
        {/* Status icon */}
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
            isCompleted
              ? 'bg-green-500/20'
              : isLocked
              ? 'bg-white/10'
              : 'bg-purple-500/20'
          }`}
        >
          {isCompleted ? '✓' : isLocked ? '🔒' : lesson.orderIndex}
        </div>

        {/* Content */}
        <div className="flex-1">
          <h4
            className={`font-semibold ${
              isCompleted ? 'text-green-300' : 'text-white'
            }`}
          >
            {lesson.title}
          </h4>

          <div className="flex items-center gap-4 mt-2 text-sm text-purple-200/70">
            {/* Estimated time */}
            {lesson.estimatedMinutes && (
              <span className="flex items-center gap-1">
                ⏱️ {lesson.estimatedMinutes} min
              </span>
            )}

            {/* XP reward */}
            <span className="flex items-center gap-1">
              ⭐ {lesson.xpReward} XP
            </span>
          </div>
        </div>

        {/* Arrow */}
        {!isLocked && (
          <div className="text-purple-400 group-hover:translate-x-1 transition-transform">
            →
          </div>
        )}
      </div>
    </div>
  );

  if (isLocked) {
    return content;
  }

  return (
    <Link
      href={`/courses/${courseId}/lessons/${lesson.id}`}
      className="group"
    >
      {content}
    </Link>
  );
}
