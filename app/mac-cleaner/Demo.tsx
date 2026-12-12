'use client';

import { useEffect, useRef } from 'react';

/** Looping clip of the app. Stays on the poster (with controls) when the reader prefers reduced motion. */
export default function Demo({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) video.controls = true;
    else video.play().catch(() => { video.controls = true; });
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src="/mac-cleaner/clean.mp4"
      poster="/mac-cleaner/poster.jpg"
      width={1520}
      height={1066}
      muted
      loop
      playsInline
      preload="auto"
      aria-label="Free Space app: the Clean button sends 63 GB of junk to the Trash, and free space grows from 131 to 194 GB"
    />
  );
}
