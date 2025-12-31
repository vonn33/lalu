/**
 * Lesson Player Page
 *
 * ELI5: This is where students actually read the lesson content.
 * It shows the lesson text, images, and exercises. There's also
 * navigation to go to the next/previous lesson.
 */

import { getLessonById, getLessonsByCourse, getCourseById } from '@/services/supabaseService';
import { getLessonContent } from '@/lib/mdx';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { serialize } from 'next-mdx-remote/serialize';
import { MdxRenderer } from '@/components/lessons/MdxRenderer';

interface LessonPageProps {
  params: Promise<{ courseId: string; lessonId: string }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { courseId, lessonId } = await params;

  // Fetch lesson data
  const lesson = await getLessonById(lessonId);

  if (!lesson) {
    notFound();
  }

  // Fetch course and all lessons for navigation
  const course = await getCourseById(courseId);
  const allLessons = await getLessonsByCourse(courseId);

  // Get MDX content
  const lessonContent = getLessonContent(lesson.contentPath);

  // Find prev/next lessons
  const currentIndex = allLessons.findIndex((l) => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  // Compile MDX if content exists
  let mdxSource = null;
  if (lessonContent) {
    mdxSource = await serialize(lessonContent.content);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link
            href={`/courses/${courseId}`}
            className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors"
          >
            ← Back to {course?.title || 'Course'}
          </Link>
          <div className="flex items-center gap-2 text-purple-200">
            <span>⭐</span>
            <span className="font-medium">{lesson.xpReward} XP</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress indicator */}
        <div className="mb-6 flex items-center gap-3 text-sm text-purple-300">
          <span>
            Lesson {lesson.orderIndex} of {allLessons.length}
          </span>
          <div className="flex-1 h-1 bg-white/10 rounded-full">
            <div
              className="h-full bg-purple-500 rounded-full"
              style={{
                width: `${(lesson.orderIndex / allLessons.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Lesson content card */}
        <article className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
          {mdxSource ? (
            <MdxRenderer source={mdxSource} />
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h2 className="text-xl font-semibold text-white mb-2">
                {lesson.title}
              </h2>
              <p className="text-purple-200">
                Content for this lesson is coming soon!
              </p>
              <p className="text-purple-300/60 text-sm mt-2">
                (Looking for: content/lessons/{lesson.contentPath}.mdx)
              </p>
            </div>
          )}
        </article>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          {prevLesson ? (
            <Link
              href={`/courses/${courseId}/lessons/${prevLesson.id}`}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-purple-200 hover:text-white transition-colors"
            >
              ← {prevLesson.title}
            </Link>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <Link
              href={`/courses/${courseId}/lessons/${nextLesson.id}`}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition-colors"
            >
              {nextLesson.title} →
            </Link>
          ) : (
            <Link
              href={`/courses/${courseId}`}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white transition-colors"
            >
              🎉 Finish Course
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
