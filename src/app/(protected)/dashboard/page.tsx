/**
 * Student Dashboard Page
 *
 * ELI5: This is the student's home base after logging in.
 * They can see their XP, level, recent progress, and quick
 * links to continue learning.
 */

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';

/**
 * Dashboard component showing student progress and quick actions.
 * This is a Server Component - data is fetched on the server.
 */
export default async function DashboardPage() {
  const supabase = await createClient();

  // Get the current user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // This shouldn't happen (middleware should catch it), but just in case
  if (!user) {
    redirect('/login');
  }

  // Get display name from user metadata
  const displayName =
    user.user_metadata?.display_name || user.email?.split('@')[0] || 'Student';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">
            LaLU <span className="text-purple-400">Learning</span>
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-purple-200">{displayName}</span>
            <form action="/api/auth/signout" method="post">
              <button
                type="submit"
                className="px-4 py-2 text-sm text-purple-300 hover:text-white transition-colors"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome back, {displayName}! 👋
          </h2>
          <p className="text-purple-200">
            Ready to continue your learning journey?
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* XP Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <span className="text-2xl">⭐</span>
              </div>
              <div>
                <p className="text-purple-200 text-sm">Total XP</p>
                <p className="text-2xl font-bold text-white">0</p>
              </div>
            </div>
          </div>

          {/* Level Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <p className="text-purple-200 text-sm">Level</p>
                <p className="text-2xl font-bold text-white">1</p>
              </div>
            </div>
          </div>

          {/* Lessons Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <span className="text-2xl">📚</span>
              </div>
              <div>
                <p className="text-purple-200 text-sm">Lessons Completed</p>
                <p className="text-2xl font-bold text-white">0</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/courses"
              className="flex items-center gap-4 p-4 bg-purple-600/20 hover:bg-purple-600/30 rounded-lg border border-purple-500/30 transition-colors group"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">
                📖
              </span>
              <div>
                <p className="font-medium text-white">Browse Courses</p>
                <p className="text-sm text-purple-200">
                  Explore available lessons
                </p>
              </div>
            </Link>

            <Link
              href="/profile"
              className="flex items-center gap-4 p-4 bg-indigo-600/20 hover:bg-indigo-600/30 rounded-lg border border-indigo-500/30 transition-colors group"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">
                👤
              </span>
              <div>
                <p className="font-medium text-white">Your Profile</p>
                <p className="text-sm text-purple-200">
                  View achievements & settings
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Setup Notice */}
        <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <p className="font-medium text-yellow-200">Getting Started</p>
              <p className="text-sm text-yellow-200/70 mt-1">
                This is your student dashboard! As you complete lessons, your
                XP and level will increase. Check back here to track your
                progress.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
