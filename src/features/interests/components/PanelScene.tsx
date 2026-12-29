import type { ReactNode } from "react";
import type { InterestScene } from "../types";

const INK = "#0c0b0d";
const RED = "#ea4a30";
const INDIGO = "#2a3560";
const HAZE = "#cdc1ab";

/** Pieces of one landscape, 300 by 600. The far hills and the water meet at the same height on every panel. */
const SCENES: Record<InterestScene, ReactNode> = {
  wave: (
    <>
      <path d="M0 400 90 372 190 396 300 350V600H0Z" fill={HAZE} />
      <path
        d="M0 600V452C44 440 74 392 92 330 118 246 196 214 262 252 214 250 184 274 188 306 206 286 232 284 250 300 220 304 206 330 214 366 224 420 262 448 300 452V600Z"
        fill={INDIGO}
      />
      <path
        d="M18 470C76 452 104 400 122 340 138 290 168 262 206 252M52 496C116 466 140 410 152 352M110 508C160 474 176 430 178 384M262 252l-14-14M250 300l-16-10M236 246l-6-18M214 366l-14-12"
        fill="none"
        stroke="#f1e9da"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M0 540C60 520 110 556 170 536S270 520 300 534V600H0Z" fill={INK} />
    </>
  ),
  stars: (
    <>
      <path d="M0 350 80 300 170 344 300 268V600H0Z" fill={HAZE} />
      <path d="M0 452 120 424 300 440V600H0Z" fill={INDIGO} />
      <g stroke={INK} strokeWidth="2.5" fill={INK} transform="translate(0 40)">
        <path
          d="M56 268 118 196 196 232 250 158M118 196 132 292 196 232 232 316 132 292M132 292 88 360"
          fill="none"
        />
        <circle cx="56" cy="268" r="6" />
        <circle cx="196" cy="232" r="8" />
        <circle cx="250" cy="158" r="6" />
        <circle cx="132" cy="292" r="7" />
        <circle cx="232" cy="316" r="5" />
        <circle cx="88" cy="360" r="5" />
      </g>
      <circle cx="118" cy="236" r="15" fill={RED} />
      <path d="M0 534C70 520 130 552 200 536S280 526 300 534V600H0Z" fill={INK} />
    </>
  ),
  mountain: (
    <>
      <circle cx="176" cy="250" r="84" fill={RED} />
      <path d="M0 268 40 330 300 330V600H0Z" fill={HAZE} />
      <path d="M0 440 66 360 158 212 176 226 194 208 262 330 300 376V600H0Z" fill={INDIGO} />
      <path
        d="M158 212 176 226 194 208 230 272 208 262 194 292 176 264 156 294 142 268 120 274Z"
        fill="#f1e9da"
      />
      <path d="M0 534C60 548 120 500 190 508S280 540 300 534V600H0Z" fill={INK} />
      <path d="M30 540 48 470 66 540ZM62 536 76 486 92 536ZM232 536 248 474 266 540Z" fill={INK} />
    </>
  ),
  pixels: (
    <>
      <path d="M0 376H60V346H120V316H180V346H240V376H300V600H0Z" fill={HAZE} />
      <path d="M0 440H75V410H150V440H225V425H300V600H0Z" fill={INDIGO} />
      <path
        d="M60 232H80V212H120V192H180V212H200V232H220V252H60ZM150 300H170V290H210V300H230V320H150Z"
        fill="#fffaf0"
      />
      <path d="M190 128H230V138H240V178H230V188H190V178H180V138H190Z" fill={RED} />
      <path
        d="M120 484V464H110V444H120V424H130V444H150V424H160V444H170V464H160V484H150V474H130V484Z"
        fill="#f1e9da"
      />
      <path d="M0 534H60V524H120V544H200V524H260V534H300V600H0Z" fill={INK} />
    </>
  ),
  gate: (
    <>
      <path d="M0 376 110 316 210 352 300 300V600H0Z" fill={HAZE} />
      <path d="M0 425 150 446 300 420V600H0Z" fill={INDIGO} />
      <path
        d="M36 246C110 262 190 262 264 246L268 268C190 282 110 282 32 268ZM58 306H242V322H58ZM84 270H104L98 540H76ZM196 270H216L224 540H202ZM142 276H158V308H142Z"
        fill={RED}
      />
      <path d="M0 534C80 520 110 540 150 536S250 524 300 534V600H0Z" fill={INK} />
      <path d="M150 600C120 580 176 564 152 540L160 538C196 562 158 578 214 600Z" fill="#f1e9da" />
    </>
  ),
};

export function PanelScene({ scene }: { scene: InterestScene }) {
  return (
    <svg
      viewBox="0 0 300 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      {SCENES[scene]}
    </svg>
  );
}
