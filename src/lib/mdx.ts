/**
 * MDX Content Utilities
 *
 * ELI5: MDX is like Markdown but with superpowers - you can add
 * React components inside your text! This file reads MDX files
 * and turns them into content our app can display.
 *
 * We use the "gray-matter" library to read the metadata at the
 * top of each file (like title, description) and "next-mdx-remote"
 * to render the actual content.
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

/**
 * The directory where lesson MDX files are stored.
 */
const CONTENT_DIR = path.join(process.cwd(), 'content', 'lessons');

/**
 * Metadata extracted from MDX frontmatter.
 */
export interface LessonMdxMeta {
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedMinutes: number;
  tags: string[];
}

/**
 * Complete lesson content including metadata and raw MDX.
 */
export interface LessonMdxContent {
  meta: LessonMdxMeta;
  content: string;
  readingTime: string;
}

/**
 * Gets the content of a lesson by its content path (slug).
 *
 * @param contentPath - The lesson slug (e.g., "present-simple")
 * @returns The lesson content or null if not found
 */
export function getLessonContent(contentPath: string): LessonMdxContent | null {
  try {
    const filePath = path.join(CONTENT_DIR, `${contentPath}.mdx`);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.warn(`Lesson file not found: ${filePath}`);
      return null;
    }

    // Read the file
    const fileContents = fs.readFileSync(filePath, 'utf8');

    // Parse frontmatter and content
    const { data, content } = matter(fileContents);

    // Calculate reading time
    const readingStats = readingTime(content);

    return {
      meta: {
        title: data.title || 'Untitled Lesson',
        description: data.description || '',
        difficulty: data.difficulty || 'easy',
        estimatedMinutes: data.estimatedMinutes || Math.ceil(readingStats.minutes),
        tags: data.tags || [],
      },
      content,
      readingTime: readingStats.text,
    };
  } catch (error) {
    console.error(`Error reading lesson content for "${contentPath}":`, error);
    return null;
  }
}

/**
 * Gets all available lesson slugs (for static generation).
 *
 * @returns Array of content paths (slugs)
 */
export function getAllLessonSlugs(): string[] {
  try {
    // Ensure content directory exists
    if (!fs.existsSync(CONTENT_DIR)) {
      return [];
    }

    const files = fs.readdirSync(CONTENT_DIR);

    return files
      .filter((file) => file.endsWith('.mdx'))
      .map((file) => file.replace('.mdx', ''));
  } catch (error) {
    console.error('Error reading lesson directory:', error);
    return [];
  }
}

/**
 * Checks if a lesson content file exists.
 *
 * @param contentPath - The lesson slug
 * @returns True if the file exists
 */
export function lessonContentExists(contentPath: string): boolean {
  const filePath = path.join(CONTENT_DIR, `${contentPath}.mdx`);
  return fs.existsSync(filePath);
}
