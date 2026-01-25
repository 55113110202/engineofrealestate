'use client';

import { useState, useEffect } from 'react';
import DOMPurify from 'dompurify';

interface FormattedDescriptionProps {
  content: string;
  className?: string;
}

export function FormattedDescription({ content, className = '' }: FormattedDescriptionProps) {
  const [sanitizedHtml, setSanitizedHtml] = useState<string>('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (content) {
      const sanitized = DOMPurify.sanitize(content, {
        ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'blockquote', 'span', 'div'],
        ALLOWED_ATTR: ['href', 'target', 'rel', 'class', 'style']
      });
      setSanitizedHtml(sanitized);
    }
  }, [content]);

  const baseStyles = `${className} [&_p]:mb-3 [&_p:last-child]:mb-0 [&_h1]:text-xl [&_h1]:font-medium [&_h1]:text-[#2d2d2d] [&_h1]:mb-2 [&_h1]:mt-4 [&_h2]:text-lg [&_h2]:font-medium [&_h2]:text-[#2d2d2d] [&_h2]:mb-2 [&_h2]:mt-4 [&_h3]:text-base [&_h3]:font-medium [&_h3]:text-[#2d2d2d] [&_h3]:mb-2 [&_h3]:mt-3 [&_strong]:font-semibold [&_strong]:text-[#2d2d2d] [&_em]:italic [&_u]:underline [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:mb-3 [&_li]:mb-1 [&_a]:text-[#D89E28] [&_a]:underline [&_a:hover]:text-[#C28E23] [&_blockquote]:border-l-4 [&_blockquote]:border-[#D89E28] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600`;

  // During SSR and initial hydration, render empty div to match server
  if (!isMounted) {
    return <div className={className} />;
  }

  return (
    <div 
      className={baseStyles}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
}
