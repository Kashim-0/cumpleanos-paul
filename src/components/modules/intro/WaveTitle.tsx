import { TEXTOS } from '@/data/textos';

/**
 * Ola cromática letra por letra. Las letras se agrupan por palabra
 * para que en celular una palabra nunca se parta en dos líneas.
 */
export function WaveTitle({ text = TEXTOS.titulo }: { text?: string }) {
  let index = 0;
  return (
    <h1 className="wave-title" aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} aria-hidden>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, c) => (
              <span key={c} className="wave-letter" style={{ animationDelay: `${index++ * 0.12 - 4.8}s` }}>
                {char}
              </span>
            ))}
          </span>{' '}
        </span>
      ))}
    </h1>
  );
}
