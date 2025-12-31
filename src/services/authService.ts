/**
 * Authentication Service
 *
 * ELI5: This file handles all login/logout/signup operations.
 * It's the "bouncer" of our app - it checks if people are allowed in
 * and manages their identity cards (sessions).
 *
 * IMPORTANT: All auth operations go through this file.
 * The UI components should never call Supabase auth directly.
 */

import { createClient } from '@/lib/supabase/client';

/**
 * Result of an authentication operation.
 * Either succeeds with user data or fails with an error message.
 */
export interface AuthResult {
  success: boolean;
  error?: string;
  userId?: string;
}

/**
 * Signs up a new user with email and password.
 *
 * This creates both an auth account AND a profile record.
 * The profile stores gamification data like XP and level.
 *
 * @param email - User's email address
 * @param password - User's chosen password (min 6 characters)
 * @param displayName - Name shown in the app
 * @returns AuthResult indicating success or failure
 */
export async function signUpWithEmail(
  email: string,
  password: string,
  displayName: string
): Promise<AuthResult> {
  try {
    const supabase = createClient();

    // Step 1: Create the auth account
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName,
        },
      },
    });

    if (error) {
      return {
        success: false,
        error: getFriendlyErrorMessage(error.message),
      };
    }

    if (!data.user) {
      return {
        success: false,
        error: 'Something went wrong. Please try again.',
      };
    }

    return {
      success: true,
      userId: data.user.id,
    };
  } catch (unexpectedError) {
    console.error('Signup error:', unexpectedError);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}

/**
 * Signs in an existing user with email and password.
 *
 * @param email - User's email address
 * @param password - User's password
 * @returns AuthResult indicating success or failure
 */
export async function signInWithEmail(
  email: string,
  password: string
): Promise<AuthResult> {
  try {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return {
        success: false,
        error: getFriendlyErrorMessage(error.message),
      };
    }

    if (!data.user) {
      return {
        success: false,
        error: 'Something went wrong. Please try again.',
      };
    }

    return {
      success: true,
      userId: data.user.id,
    };
  } catch (unexpectedError) {
    console.error('Signin error:', unexpectedError);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}

/**
 * Signs out the current user.
 *
 * This clears the session and redirects to the login page.
 *
 * @returns AuthResult indicating success or failure
 */
export async function signOut(): Promise<AuthResult> {
  try {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      return {
        success: false,
        error: 'Failed to sign out. Please try again.',
      };
    }

    return { success: true };
  } catch (unexpectedError) {
    console.error('Signout error:', unexpectedError);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}

/**
 * Gets the current logged-in user (if any).
 *
 * @returns The user object or null if not logged in
 */
export async function getCurrentUser() {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}

/**
 * Converts technical Supabase errors into friendly messages.
 *
 * ELI5: When Supabase says "Invalid login credentials",
 * we translate it to something nicer for our students.
 *
 * @param technicalMessage - The error from Supabase
 * @returns A user-friendly error message
 */
function getFriendlyErrorMessage(technicalMessage: string): string {
  const errorMap: Record<string, string> = {
    'Invalid login credentials':
      'Oops! That email or password doesn\'t look right. Please double-check and try again.',
    'User already registered':
      'This email is already registered. Try logging in instead!',
    'Password should be at least 6 characters':
      'Your password needs to be at least 6 characters long.',
    'Email not confirmed':
      'Please check your email and click the confirmation link first.',
  };

  return errorMap[technicalMessage] || technicalMessage;
}
