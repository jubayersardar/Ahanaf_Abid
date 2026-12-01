import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-100 via-slate-100 to-blue-50/70 p-6 text-center text-slate-600 dark:from-zinc-900 dark:via-zinc-900 dark:to-blue-950/40 dark:text-zinc-300 ${className}`}
      >
        <Code2
          className="h-7 w-7 text-blue-600/70 dark:text-blue-400/80"
          aria-hidden="true"
        />
        <span className="max-w-xs text-sm font-medium text-slate-700 dark:text-zinc-200">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
