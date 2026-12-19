/**
 * Shared photo-film frame compositor for Wave 3–4 port cases.
 */

type PhotoAsset = { src: string; credit: string };

const MOTION = ["film-drift", "film-pulse", "film-knock"] as const;

function Shot({ href, x, y, width, height }: { href: string; x: number; y: number; width: number; height: number }) {
  return <image href={href} x={x} y={y} width={width} height={height} preserveAspectRatio="xMidYMid slice" />;
}

function Credit({ text }: { text: string }) {
  return (
    <text x="48" y="508" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
      {text}
    </text>
  );
}

export function PortPhotoBeat({
  index,
  photos,
  titleLines,
  bodyLines,
}: {
  index: number;
  photos: readonly PhotoAsset[];
  titleLines: readonly string[];
  bodyLines: readonly string[];
}) {
  const asset = photos[index] ?? photos[0];
  const motion = MOTION[index % MOTION.length];
  const title = titleLines[index] ?? titleLines[0] ?? "Story beat";
  const body = bodyLines[index] ?? bodyLines[0] ?? "";
  const bandY = index % 2 === 0 ? 0 : 350;
  return (
    <svg viewBox="0 0 960 540" className="film-svg" role="img">
      <g className={motion}>
        <Shot href={asset.src} x={0} y={0} width={960} height={540} />
      </g>
      <rect y={bandY} width={960} height={bandY === 0 ? 160 : 190} fill="#0f172a" opacity={0.86} />
      <text x={48} y={bandY + 44} fill="#f8fafc" fontSize={22} fontFamily="sans-serif" fontWeight="800">
        {title}
      </text>
      <text x={48} y={bandY + 80} fill="#cbd5e1" fontSize={16} fontFamily="sans-serif">
        {body}
      </text>
      <Credit text={asset.credit} />
    </svg>
  );
}