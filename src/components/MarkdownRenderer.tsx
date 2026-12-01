'use client';

import React from 'react';

export default function MarkdownRenderer({ content }: { content: string }) {
  if (!content) return null;

  // Split content by double line breaks to create paragraphs/blocks
  const blocks = content.split(/\n\n+/);

  return (
    <div className="space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
      {blocks.map((block, blockIndex) => {
        // 1. Handle Headers
        if (block.startsWith('## ')) {
          return (
            <h2 key={blockIndex} className="mt-8 mb-3 text-2xl font-extrabold text-slate-900">
              {parseInline(block.replace('## ', ''))}
            </h2>
          );
        }
        if (block.startsWith('### ')) {
          return (
            <h3 key={blockIndex} className="mt-6 mb-2 text-xl font-bold text-slate-900">
              {parseInline(block.replace('### ', ''))}
            </h3>
          );
        }
        // 2. Handle Blockquotes
        if (block.startsWith('> ')) {
          return (
            <blockquote key={blockIndex} className="border-l-4 border-indigo-200 pl-4 italic text-slate-600">
              {parseInline(block.replace('> ', ''))}
            </blockquote>
          );
        }
        
        // 3. Handle Lists (Bullet points)
        if (block.startsWith('- ') || block.startsWith('* ')) {
          const items = block.split('\n');
          return (
            <ul key={blockIndex} className="mb-4 list-disc pl-6 space-y-1">
              {items.map((item, i) => (
                <li key={i}>{parseInline(item.replace(/^[-*]\s/, ''))}</li>
              ))}
            </ul>
          );
        }

        // 4. Handle Standard Paragraphs
        return (
          <p key={blockIndex} className="mb-4 whitespace-pre-wrap">
            {parseInline(block)}
          </p>
        );
      })}
    </div>
  );
}

// Helper function to parse inline styles (Bold, Italic, Links)
function parseInline(text: string) {
  // Split text by Markdown symbols to keep the symbols in the array
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|\[.*?\]\(.*?\))/g);

  return parts.map((part, i) => {
    // Bold **text**
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    // Italic *text*
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i} className="italic">{part.slice(1, -1)}</em>;
    }
    // Links [text](url)
    const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
    if (linkMatch) {
      return (
        <a key={i} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 hover:underline">
          {linkMatch[1]}
        </a>
      );
    }
    // Return standard text
    return part;
  });
}