import Link from "next/link";
import { Badge, getButtonClasses } from "@/components/ui";

export interface GardenPreviewProps {
  season: string;
  plantsBlooming: number;
  plantsGrowing: number;
  completionPercent: number;
}

export function GardenPreview({
  season,
  plantsBlooming,
  plantsGrowing,
  completionPercent,
}: GardenPreviewProps) {
  return (
    <section
      aria-label="Virtual garden preview"
      className="group relative overflow-hidden rounded-[var(--radius-xl)] border border-muted-green/50 bg-pale-sage shadow-soft transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-lifted"
    >
      {/* Top subtle floating header inside garden frame */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-start justify-between gap-3 p-5 sm:p-7">
        <div className="pointer-events-auto flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              tone="sage"
              dot
              className="bg-surface/90 shadow-soft backdrop-blur-sm"
            >
              {season} Sanctuary
            </Badge>
            <Badge
              tone="outline"
              className="border-forest/15 bg-surface/80 text-forest backdrop-blur-sm"
            >
              {plantsBlooming} blooming · {plantsGrowing} sprouting
            </Badge>
          </div>
          <h2 className="font-serif text-2xl leading-tight text-forest drop-shadow-[0_1px_8px_rgba(248,246,239,0.9)] sm:text-3xl">
            Your Quiet Garden
          </h2>
        </div>

        <Link
          href="/garden"
          className={getButtonClasses({
            variant: "forest",
            size: "md",
            className: "pointer-events-auto shadow-lifted",
          })}
        >
          Visit My Garden
          <span aria-hidden="true" className="ml-0.5 text-sm">
            →
          </span>
        </Link>
      </div>

      {/* Layered botanical SVG illustration */}
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/8.2]">
        <svg
          viewBox="0 0 1200 620"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Illustrated sunlit botanical garden with blooming camellia, cherry blossom tree, lavender, tulips, winding stone path, terracotta pots, and gentle floating petals"
          className="h-full w-full"
        >
          <defs>
            {/* Sky & warmth gradients */}
            <linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8F6EF" />
              <stop offset="48%" stopColor="#EDF2E8" />
              <stop offset="100%" stopColor="#E1EBDC" />
            </linearGradient>

            <radialGradient id="sunGlow" cx="78%" cy="22%" r="36%">
              <stop offset="0%" stopColor="#F9DFC7" stopOpacity="0.95" />
              <stop offset="38%" stopColor="#EBC6A8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#F8F6EF" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="farHill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D5E2CF" />
              <stop offset="100%" stopColor="#C1D2BA" />
            </linearGradient>

            <linearGradient id="midHill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8CAAF" />
              <stop offset="100%" stopColor="#9AB292" />
            </linearGradient>

            <linearGradient id="foregroundLawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A9BBA2" />
              <stop offset="52%" stopColor="#8CA486" />
              <stop offset="100%" stopColor="#66866A" />
            </linearGradient>

            <linearGradient id="stonePath" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5F0E4" />
              <stop offset="100%" stopColor="#DDD6C4" />
            </linearGradient>

            <linearGradient id="terracotta" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EBC6A8" />
              <stop offset="100%" stopColor="#CF9B78" />
            </linearGradient>

            <linearGradient id="woodBox" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C9B29A" />
              <stop offset="100%" stopColor="#9F866F" />
            </linearGradient>
          </defs>

          {/* Sky backdrop */}
          <rect width="1200" height="620" fill="url(#gardenSky)" />
          <rect width="1200" height="620" fill="url(#sunGlow)" />

          {/* Soft morning sun disc */}
          <circle cx="942" cy="134" r="56" fill="#F8E7D2" opacity="0.88" />
          <circle cx="942" cy="134" r="82" fill="#EBC6A8" opacity="0.18" />

          {/* Soft clouds */}
          <g fill="#FFFDF8" opacity="0.72">
            <path d="M180 172c0-20 18-34 40-34 10-20 34-34 62-34 33 0 60 22 65 50 18 4 31 16 31 31 0 18-17 31-38 31H214c-19 0-34-14-34-31 0-5 0-9 0-13Z" />
            <path d="M620 132c0-13 12-23 28-23 8-14 25-23 44-23 24 0 43 16 47 36 12 3 22 12 22 23 0 12-12 21-27 21h-89c-14 0-25-10-25-22 0-4 0-8 0-12Z" opacity="0.75" />
          </g>

          {/* Far rolling hills */}
          <path
            d="M0 320 C220 250, 410 275, 620 315 C840 355, 1020 265, 1200 295 L1200 620 L0 620 Z"
            fill="url(#farHill)"
          />

          {/* Distant botanical cypress & rounded trees */}
          <g opacity="0.6">
            <ellipse cx="118" cy="275" rx="34" ry="44" fill="#8AA486" />
            <ellipse cx="152" cy="288" rx="22" ry="30" fill="#A1B89A" />
            <ellipse cx="1058" cy="252" rx="46" ry="56" fill="#8CA687" />
            <ellipse cx="1108" cy="270" rx="28" ry="38" fill="#7D9979" />
            <rect x="115" y="305" width="6" height="32" rx="3" fill="#6F7A65" />
            <rect x="1055" y="294" width="7" height="44" rx="3" fill="#6F7A65" />
          </g>

          {/* Low garden wooden picket fence */}
          <g fill="#F3EFE4" stroke="#D5D0C1" strokeWidth="1.5" opacity="0.9">
            <rect x="0" y="338" width="1200" height="8" rx="2" />
            <rect x="0" y="366" width="1200" height="8" rx="2" />
            {Array.from({ length: 24 }).map((_, i) => (
              <path
                key={i}
                d={`M${18 + i * 50} 326 l10 -12 l10 12 v68 h-20 Z`}
              />
            ))}
          </g>

          {/* Mid hill */}
          <path
            d="M0 378 C190 330, 440 398, 690 360 C910 326, 1080 356, 1200 342 L1200 620 L0 620 Z"
            fill="url(#midHill)"
          />

          {/* Cozy glass greenhouse silhouette in background right */}
          <g transform="translate(810 250)">
            <polygon
              points="18,62 96,12 174,62"
              fill="#F8F6EF"
              fillOpacity="0.72"
              stroke="#66866A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect
              x="24"
              y="62"
              width="144"
              height="92"
              rx="4"
              fill="#E8EFE3"
              fillOpacity="0.78"
              stroke="#66866A"
              strokeWidth="2.5"
            />
            <path
              d="M72 62v92M120 62v92M24 108h144M96 12v50"
              stroke="#66866A"
              strokeWidth="1.8"
              opacity="0.65"
            />
            {/* Arch doorway */}
            <path
              d="M80 154v-36a16 16 0 0 1 32 0v36"
              fill="#F8F6EF"
              fillOpacity="0.65"
              stroke="#66866A"
              strokeWidth="2"
            />
            {/* Tiny interior foliage */}
            <circle cx="52" cy="134" r="14" fill="#66866A" opacity="0.45" />
            <circle cx="142" cy="136" r="16" fill="#304B3A" opacity="0.3" />
          </g>

          {/* Foreground lush lawn */}
          <path
            d="M0 432 C260 392, 560 448, 860 404 C1010 382, 1110 395, 1200 412 L1200 620 L0 620 Z"
            fill="url(#foregroundLawn)"
          />

          {/* Winding cobblestone path */}
          <path
            d="M525 620 C515 545, 585 495, 635 450 C675 415, 745 408, 855 404 C790 422, 710 440, 680 486 C646 538, 668 575, 685 620 Z"
            fill="url(#stonePath)"
            opacity="0.92"
          />

          {/* Stepping stones */}
          <g fill="#F8F6EF" opacity="0.88">
            <ellipse cx="610" cy="585" rx="34" ry="11" />
            <ellipse cx="602" cy="535" rx="28" ry="9.5" />
            <ellipse cx="635" cy="492" rx="25" ry="8" />
            <ellipse cx="695" cy="456" rx="22" ry="7" />
            <ellipse cx="762" cy="428" rx="18" ry="5.5" />
          </g>

          {/* Blooming cherry blossom tree on left */}
          <g transform="translate(150 225)">
            {/* Trunk */}
            <path
              d="M78 242 C82 188, 72 140, 56 108 C70 116, 82 128, 92 146 C100 116, 112 94, 130 78 C118 112, 108 150, 112 242 Z"
              fill="#6C5A4B"
            />
            {/* Blossom canopy layers */}
            <ellipse cx="42" cy="108" rx="64" ry="44" fill="#E9C7C4" />
            <ellipse cx="142" cy="96" rx="68" ry="46" fill="#F1DAD8" />
            <ellipse cx="94" cy="64" rx="74" ry="48" fill="#F6E5E3" />
            <ellipse cx="98" cy="102" rx="64" ry="38" fill="#F1DAD8" />
            {/* Tiny deep blush accents */}
            <circle cx="52" cy="86" r="10" fill="#DFB2AE" opacity="0.55" />
            <circle cx="132" cy="70" r="12" fill="#DFB2AE" opacity="0.45" />
            <circle cx="102" cy="42" r="9" fill="#FFFDF8" opacity="0.7" />
            <circle cx="164" cy="98" r="11" fill="#FFFDF8" opacity="0.65" />
          </g>

          {/* Raised wooden garden bed (left foreground) */}
          <g transform="translate(180 462)">
            <ellipse cx="138" cy="84" rx="152" ry="18" fill="#304B3A" opacity="0.2" />
            <rect x="0" y="34" width="276" height="48" rx="10" fill="url(#woodBox)" />
            <rect x="0" y="24" width="276" height="16" rx="6" fill="#D5C1AC" />
            <ellipse cx="138" cy="30" rx="126" ry="9" fill="#5D4B3D" opacity="0.82" />

            {/* Lavender spikes */}
            <g transform="translate(56 26)">
              <path d="M0 0 C-4 -24, -10 -44, -14 -64" stroke="#66866A" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M12 0 C12 -28, 12 -52, 12 -74" stroke="#5C7A60" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M24 0 C28 -26, 36 -46, 40 -66" stroke="#66866A" strokeWidth="3" fill="none" strokeLinecap="round" />
              <ellipse cx="-14" cy="-64" rx="6" ry="14" fill="#B6ABD9" />
              <ellipse cx="12" cy="-76" rx="7" ry="16" fill="#DDD8EE" />
              <ellipse cx="12" cy="-72" rx="4.5" ry="12" fill="#A99DCC" opacity="0.7" />
              <ellipse cx="40" cy="-66" rx="6" ry="14" fill="#B6ABD9" />
            </g>

            {/* Camellia bush */}
            <g transform="translate(154 24)">
              <ellipse cx="0" cy="-22" rx="34" ry="26" fill="#304B3A" opacity="0.88" />
              <ellipse cx="14" cy="-28" rx="26" ry="22" fill="#4A6B52" />
              <ellipse cx="-12" cy="-16" rx="22" ry="18" fill="#66866A" />
              {/* Soft blush blooms */}
              <circle cx="-12" cy="-30" r="9.5" fill="#F1DAD8" />
              <circle cx="-12" cy="-30" r="4" fill="#EBC6A8" />
              <circle cx="18" cy="-36" r="10.5" fill="#F6E5E3" />
              <circle cx="18" cy="-36" r="4.5" fill="#EBC6A8" />
              <circle cx="6" cy="-14" r="8" fill="#F1DAD8" />
              <circle cx="6" cy="-14" r="3.2" fill="#EBC6A8" />
            </g>

            {/* Young sprout */}
            <g transform="translate(232 28)">
              <path d="M0 0v-30" stroke="#4D6D53" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M0 -18 C-18 -20, -24 -36, -6 -38 C-2 -34, 0 -26, 0 -18 Z" fill="#A9BBA2" />
              <path d="M0 -22 C18 -24, 24 -40, 6 -42 C2 -38, 0 -30, 0 -22 Z" fill="#66866A" />
            </g>
          </g>

          {/* Right foreground terracotta pots & sunlit tulips */}
          <g transform="translate(835 452)">
            {/* Shadow */}
            <ellipse cx="122" cy="96" rx="142" ry="16" fill="#304B3A" opacity="0.22" />

            {/* Large terracotta pot with fern */}
            <g transform="translate(150 18)">
              {/* Fern fronds */}
              <path d="M22 10 C-18 -14, -36 -54, -22 -94 C-2 -64, 14 -30, 22 10 Z" fill="#304B3A" opacity="0.88" />
              <path d="M28 8 C24 -36, 36 -82, 62 -106 C64 -62, 50 -22, 28 8 Z" fill="#4D6F55" />
              <path d="M32 10 C62 -18, 92 -32, 114 -26 C88 -4, 62 10, 32 10 Z" fill="#66866A" />
              {/* Pot body */}
              <path d="M-8 10 h66 l-10 62 a6 6 0 0 1 -6 5 H8 a6 6 0 0 1 -6 -5 Z" fill="url(#terracotta)" />
              <rect x="-14" y="0" width="78" height="14" rx="6" fill="#F0CFAD" />
            </g>

            {/* Smaller pot with peach tulips */}
            <g transform="translate(56 42)">
              <path d="M22 4 C14 -24, 8 -46, 8 -64" stroke="#4F6E54" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M28 4 C34 -22, 42 -42, 44 -58" stroke="#66866A" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M20 -4 C2 -10, -4 -28, 6 -40 C12 -28, 16 -16, 20 -4 Z" fill="#8AA486" />
              {/* Tulip cups */}
              <path d="M-2 -66 C-2 -82, 8 -86, 8 -74 C8 -86, 18 -82, 18 -66 C18 -56, 8 -54, 8 -54 C8 -54, -2 -56, -2 -66 Z" fill="#EBC6A8" />
              <path d="M34 -60 C34 -74, 44 -78, 44 -68 C44 -78, 54 -74, 54 -60 C54 -51, 44 -49, 44 -49 C44 -49, 34 -51, 34 -60 Z" fill="#F1DAD8" />
              {/* Pot */}
              <path d="M0 6 h52 l-7 44 a5 5 0 0 1 -5 4 H12 a5 5 0 0 1 -5 -4 Z" fill="#DFC0AC" />
              <rect x="-4" y="-2" width="60" height="11" rx="5" fill="#F1D9C6" />
            </g>

            {/* Small sage watering can */}
            <g transform="translate(-32 48)">
              <path d="M40 16 C56 8, 66 18, 64 34" fill="none" stroke="#304B3A" strokeWidth="4" strokeLinecap="round" />
              <path d="M4 22 L-16 8" stroke="#304B3A" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="-18" cy="7" rx="5" ry="7" transform="rotate(-35 -18 7)" fill="#66866A" />
              <rect x="4" y="14" width="40" height="32" rx="8" fill="#66866A" />
              <rect x="8" y="18" width="12" height="24" rx="4" fill="#A9BBA2" opacity="0.35" />
            </g>
          </g>

          {/* Soft grass tufts & tiny wildflowers */}
          <g stroke="#304B3A" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.45">
            <path d="M78 522 q4 -16 -2 -26 M84 524 q8 -14 14 -22 M72 524 q-8 -12 -14 -18" />
            <path d="M486 488 q3 -12 -2 -20 M492 490 q7 -10 12 -16" />
            <path d="M744 548 q4 -14 -2 -22 M752 550 q8 -12 14 -18" />
            <path d="M1110 518 q4 -14 -2 -22 M1118 520 q8 -12 14 -18" />
          </g>

          {/* Scattered tiny blossoms */}
          <g>
            <circle cx="96" cy="492" r="4.5" fill="#F1DAD8" />
            <circle cx="498" cy="472" r="4" fill="#FFFDF8" />
            <circle cx="520" cy="492" r="4" fill="#DDD8EE" />
            <circle cx="762" cy="528" r="5" fill="#EBC6A8" />
            <circle cx="790" cy="512" r="4" fill="#FFFDF8" />
            <circle cx="1126" cy="496" r="4.5" fill="#F1DAD8" />
          </g>

          {/* Floating spring petals */}
          <g fill="#F1DAD8" opacity="0.9">
            <ellipse cx="364" cy="242" rx="7" ry="4" transform="rotate(-24 364 242)" />
            <ellipse cx="446" cy="298" rx="6" ry="3.5" transform="rotate(18 446 298)" />
            <ellipse cx="562" cy="236" rx="5.5" ry="3" transform="rotate(-38 562 236)" />
            <ellipse cx="678" cy="276" rx="6.5" ry="3.5" transform="rotate(28 678 276)" />
            <ellipse cx="492" cy="378" rx="6" ry="3" transform="rotate(-14 492 378)" />
          </g>

          {/* Delicate warm-cream butterfly */}
          <g transform="translate(596 312) rotate(-12)">
            <ellipse cx="-8" cy="-4" rx="9" ry="6" fill="#EBC6A8" opacity="0.92" />
            <ellipse cx="8" cy="-4" rx="9" ry="6" fill="#F1DAD8" opacity="0.95" />
            <ellipse cx="-6" cy="4" rx="6" ry="4.5" fill="#EBC6A8" opacity="0.82" />
            <ellipse cx="6" cy="4" rx="6" ry="4.5" fill="#F1DAD8" opacity="0.85" />
            <line x1="0" y1="-8" x2="0" y2="8" stroke="#304B3A" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Subtle glass caption bar along bottom */}
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-t from-forest/45 via-forest/15 to-transparent px-5 pt-10 pb-4 text-cream sm:px-7 sm:pb-5">
        <p className="text-xs font-medium tracking-wide text-cream/95 sm:text-sm">
          {completionPercent >= 100
            ? "Every ritual is tended today — your garden is glowing."
            : completionPercent >= 60
              ? "Morning mist has lifted. Your blossoms are thriving."
              : "Water a ritual below to watch new sprouts open."}
        </p>
        <span className="rounded-full border border-cream/30 bg-forest/35 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur-sm">
          Preview illustration
        </span>
      </div>
    </section>
  );
}
