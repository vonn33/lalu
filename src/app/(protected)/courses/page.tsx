/**
 * Course Catalog Page
 *
 * ELI5: This page shows all available courses as a grid of cards.
 * Students can browse and click on a course to see its lessons.
 */

import { getCourses } from '@/services/supabaseService';
import { CourseCard } from '@/components/lessons/CourseCard';
import Link from 'next/link';

export default async function CoursesPage() {
  const courses = await getCourses();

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
              className="text-white font-medium"
            >
              Courses
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            📚 Course Catalog
          </h1>
          <p className="text-purple-200">
            Browse our courses and start learning!
          </p>
        </div>

        {/* Course Grid */}
        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-xl font-semibold text-white mb-2">
              No courses available yet
            </h2>
            <p className="text-purple-200">
              Check back soon! We&apos;re adding new content.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
