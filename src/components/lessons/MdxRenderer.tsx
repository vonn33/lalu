/**
 * MDX Content Renderer Component
 *
 * ELI5: This component takes the raw MDX content and turns it
 * into beautiful HTML that students can read. It's the "translator"
 * between our lesson files and the screen.
 */

'use client';

import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';

interface MdxRendererProps {
  source: MDXRemoteSerializeResult;
}

/**
 * Custom components for MDX content.
 * These replace default HTML elements with styled versions.
 */
const mdxComponents = {
  // Headings
  h1: (props: React.HTMLProps<HTMLHeadingElement>) => (
    <h1
      className="text-3xl font-bold text-white mt-8 mb-4 first:mt-0"
      {...props}
    />
  ),
  h2: (props: React.HTMLProps<HTMLHeadingElement>) => (
    <h2
      className="text-2xl font-semibold text-white mt-6 mb-3 border-b border-white/10 pb-2"
      {...props}
    />
  ),
  h3: (props: React.HTMLProps<HTMLHeadingElement>) => (
    <h3 className="text-xl font-medium text-purple-200 mt-5 mb-2" {...props} />
  ),

  // Paragraphs
  p: (props: React.HTMLProps<HTMLParagraphElement>) => (
    <p className="text-purple-100 leading-relaxed mb-4" {...props} />
  ),

  // Lists
  ul: (props: React.HTMLProps<HTMLUListElement>) => (
    <ul className="list-disc list-inside space-y-2 mb-4 text-purple-100" {...props} />
  ),
  ol: (props: React.HTMLProps<HTMLOListElement>) => (
    <ol className="list-decimal list-inside space-y-2 mb-4 text-purple-100" {...props} />
  ),
  li: (props: React.HTMLProps<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),

  // Emphasis
  strong: (props: React.HTMLProps<HTMLElement>) => (
    <strong className="text-purple-300 font-semibold" {...props} />
  ),
  em: (props: React.HTMLProps<HTMLElement>) => (
    <em className="text-purple-200 italic" {...props} />
  ),

  // Code
  code: (props: React.HTMLProps<HTMLElement>) => (
    <code
      className="bg-purple-500/20 text-purple-200 px-1.5 py-0.5 rounded text-sm font-mono"
      {...props}
    />
  ),
  pre: (props: React.HTMLProps<HTMLPreElement>) => (
    <pre
      className="bg-black/30 rounded-lg p-4 overflow-x-auto mb-4 text-sm"
      {...props}
    />
  ),

  // Blockquote
  blockquote: (props: React.HTMLProps<HTMLQuoteElement>) => (
    <blockquote
      className="border-l-4 border-purple-500 pl-4 italic text-purple-200 my-4"
      {...props}
    />
  ),

  // Horizontal rule
  hr: () => <hr className="border-white/10 my-6" />,

  // Tables
  table: (props: React.HTMLProps<HTMLTableElement>) => (
    <div className="overflow-x-auto mb-4">
      <table
        className="w-full border-collapse border border-white/20 rounded-lg"
        {...props}
      />
    </div>
  ),
  th: (props: React.HTMLProps<HTMLTableCellElement>) => (
    <th
      className="bg-purple-500/20 border border-white/20 px-4 py-2 text-left text-white font-semibold"
      {...props}
    />
  ),
  td: (props: React.HTMLProps<HTMLTableCellElement>) => (
    <td
      className="border border-white/20 px-4 py-2 text-purple-100"
      {...props}
    />
  ),

  // Details/Summary (for interactive practice sections)
  details: (props: React.HTMLProps<HTMLDetailsElement>) => (
    <details
      className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 my-4 group"
      {...props}
    />
  ),
  summary: (props: React.HTMLProps<HTMLElement>) => (
    <summary
      className="cursor-pointer text-purple-300 font-medium hover:text-purple-200"
      {...props}
    />
  ),
};

/**
 * Renders compiled MDX content with custom styling.
 */
export function MdxRenderer({ source }: MdxRendererProps) {
  return (
    <div className="prose prose-invert max-w-none">
      <MDXRemote {...source} components={mdxComponents} />
    </div>
  );
}
