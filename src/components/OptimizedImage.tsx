import { useState, useEffect } from 'react';
import { Smartphone } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  darkFallback?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  darkFallback = false,
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(()=>{setLoaded(false);setHasError(false);},[src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 select-none ${
          darkFallback
            ? 'bg-zinc-900 text-zinc-400'
            : 'bg-zinc-100 text-zinc-500'
        } ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Smartphone className="h-7 w-7 stroke-[1.5] opacity-60" aria-hidden="true" />
        <span className="max-w-[14rem] truncate px-3 text-center text-xs font-medium opacity-75">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            darkFallback ? 'bg-zinc-900' : 'bg-zinc-100'
          }`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
