'use client';

import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

/** Foto con indicador de carga y aviso elegante si el archivo no existe. */
export function SafeImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setStatus(img.naturalWidth ? 'ok' : 'error');
  }, []);

  return (
    <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
      {status === 'loading' && <div className="shimmer absolute inset-0" aria-hidden />}
      {status === 'error' ? (
        <div className="grid h-full w-full place-items-center text-slate-500">
          <ImageOff size={28} aria-label="Foto no disponible" />
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={src}
          alt={alt}
          onLoad={() => setStatus('ok')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-cover transition-opacity duration-500 ${status === 'ok' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}
