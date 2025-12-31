/**
 * Single Course Page
 *
 * ELI5: This page shows a single course with all its lessons.
 * Students can see their progress and click on lessons to start.
 */

import { getCourseById, getLessonsByCourse } from '@/services/supabaseService';
import { LessonCard } from '@/components/lessons/LessonCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface CoursePageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { courseId } = await params;

  const course = await getCourseById(courseId);

  if (!course) {
    notFound();
  }

  const lessons = await getLessonsByCourse(courseId);

  const difficultyEmoji = {
    beginner: '🌱',
    intermediate: '🌿',
    advanced: '🌳',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold text-white">
            LaLU <span className="text-purple-400">Learning</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-purple-200 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/courses"
              className="text-purple-200 hover:text-white transition-colors"
            >
              Courses
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <Link href="/courses" className="text-purple-300 hover:text-white">
            Courses
          </Link>
          <span className="text-purple-500 mx-2">/</span>
          <span className="text-white">{course.title}</span>
        </nav>

        {/* Course Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-3xl">
              📚
            </div>
            <div className="flex-1">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-2">
                {difficultyEmoji[course.difficultyLevel]} {course.difficultyLevel}
              </span>
              <h1 className="text-2xl font-bold text-white">{course.title}</h1>
              {course.description && (
                <p className="text-purple-200 mt-2">{course.description}</p>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 mt-6 pt-4 border-t border-white/10">
            <div>
              <span className="text-2xl font-bold text-white">
                {lessons.length}
              </span>
              <span className="text-purple-300 ml-2">lessons</span>
            </div>
            <div>
              <span className="text-2xl font-bold text-white">
                {lessons.reduce((sum, l) => sum + l.xpReward, 0)}
              </span>
              <span className="text-purple-300 ml-2">total XP</span>
            </div>
          </div>
        </div>

        {/* Lessons List */}
        <h2 className="text-xl font-semibold text-white mb-4">Lessons</h2>

        {lessons.length > 0 ? (
          <div className="space-y-3">
            {lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                courseId={courseId}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10">
            <div className="text-4xl mb-3">📝</div>
            <p className="text-purple-200">
              No lessons available in this course yet.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
