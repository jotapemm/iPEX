/**
 * A marca da ive: "ive" desenhada, com o pingo roxo pulsando.
 *
 * Cópia do Marca.tsx da landing da IVE (landing-page-ive). São cinco formas,
 * então copiar custa menos que um pacote compartilhado. Se a marca mudar lá,
 * muda aqui também.
 */
export function MarcaIve({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 143 60" fill="currentColor" className={`block w-auto ${className}`} role="img" aria-label="ive">
      {/* #a08cff é o --acento-claro da ive, mais claro que o roxo da iPEX. */}
      <rect width="14" height="14" fill="#a08cff" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />
      <rect y="23" width="14" height="37" />
      <polygon points="24,0 39,0 53,40 67,0 82,0 60.5,60 45.5,60" />
      <path d="M136 30A23 23 0 1 0 130.6 44.8" fill="none" stroke="currentColor" strokeWidth="14" />
      <path d="M96 30H143" stroke="currentColor" strokeWidth="10" />
    </svg>
  );
}
