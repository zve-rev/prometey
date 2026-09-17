// AuroraBackground.jsx
// Фоновый aurora-эффект: несколько размытых цветных пятен,
// плавно и бесшовно движущихся на тёмной подложке.

import styled, { keyframes } from 'styled-components'

const organic = 'cubic-bezier(0.45, 0.05, 0.55, 0.95)'

// ВАЖНО: 0% и 100% совпадают — это делает цикл анимации
// бесшовным (без "телепорта" пятна в момент повтора loop'а,
// который и вызывал резкие скачки цвета).
const driftA = keyframes`
  0%   { transform: translate3d(0, 0, 0) scale(1); }
  20%  { transform: translate3d(9vmax, 4vmax, 0) scale(1.08); }
  40%  { transform: translate3d(12vmax, 10vmax, 0) scale(1.15); }
  60%  { transform: translate3d(2vmax, 14vmax, 0) scale(1.05); }
  80%  { transform: translate3d(-6vmax, 6vmax, 0) scale(0.96); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`

const driftB = keyframes`
  0%   { transform: translate3d(0, 0, 0) scale(1); }
  20%  { transform: translate3d(-9vmax, -3vmax, 0) scale(1.1); }
  40%  { transform: translate3d(-15vmax, -10vmax, 0) scale(1.2); }
  60%  { transform: translate3d(-6vmax, -14vmax, 0) scale(1.08); }
  80%  { transform: translate3d(4vmax, -6vmax, 0) scale(0.97); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`

const driftC = keyframes`
  0%   { transform: translate3d(0, 0, 0) scale(1); }
  20%  { transform: translate3d(6vmax, -6vmax, 0) scale(0.95); }
  40%  { transform: translate3d(8vmax, -14vmax, 0) scale(0.9); }
  60%  { transform: translate3d(-2vmax, -6vmax, 0) scale(1.02); }
  80%  { transform: translate3d(-10vmax, 4vmax, 0) scale(1.08); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`

const Wrap = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
  background: #05070d;
  contain: strict;
  isolation: isolate;

  @media (prefers-reduced-motion: reduce) {
    & > * { animation: none !important; }
  }
`

const Blob = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  mix-blend-mode: screen;
  will-change: transform;
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
  pointer-events: none;
`

const Blue = styled(Blob)`
  width: 70vmax;
  height: 70vmax;
  top: -25vmax;
  left: -15vmax;
  background: radial-gradient(circle,
    rgba(70, 120, 255, 0.85) 0%,
    rgba(70, 120, 255, 0.45) 35%,
    rgba(70, 120, 255, 0.12) 60%,
    rgba(70, 120, 255, 0) 80%);
  animation: ${driftA} 34s ${organic} infinite;
  opacity: 0.7;
`

const Purple = styled(Blob)`
  width: 55vmax;
  height: 55vmax;
  top: 10vmax;
  left: 30vmax;
  background: radial-gradient(circle,
    rgba(150, 80, 220, 0.7) 0%,
    rgba(150, 80, 220, 0.35) 35%,
    rgba(150, 80, 220, 0.1) 60%,
    rgba(150, 80, 220, 0) 80%);
  animation: ${driftB} 40s ${organic} infinite;
  animation-delay: -12s;
  opacity: 0.55;
`

const Orange = styled(Blob)`
  width: 60vmax;
  height: 60vmax;
  bottom: -25vmax;
  right: -15vmax;
  background: radial-gradient(circle,
    rgba(255, 140, 60, 0.7) 0%,
    rgba(255, 140, 60, 0.35) 35%,
    rgba(255, 140, 60, 0.1) 60%,
    rgba(255, 140, 60, 0) 80%);
  animation: ${driftC} 38s ${organic} infinite;
  opacity: 0.5;
`

const Teal = styled(Blob)`
  width: 45vmax;
  height: 45vmax;
  bottom: -10vmax;
  left: 10vmax;
  background: radial-gradient(circle,
    rgba(80, 210, 170, 0.55) 0%,
    rgba(80, 210, 170, 0.28) 35%,
    rgba(80, 210, 170, 0.08) 60%,
    rgba(80, 210, 170, 0) 80%);
  animation: ${driftA} 45s ${organic} infinite;
  animation-delay: -18s;
  opacity: 0.4;
`

const Magenta = styled(Blob)`
  width: 40vmax;
  height: 40vmax;
  top: 30vmax;
  right: 5vmax;
  background: radial-gradient(circle,
    rgba(230, 80, 180, 0.5) 0%,
    rgba(230, 80, 180, 0.25) 35%,
    rgba(230, 80, 180, 0.07) 60%,
    rgba(230, 80, 180, 0) 80%);
  animation: ${driftB} 36s ${organic} infinite;
  animation-delay: -8s;
  opacity: 0.45;
`

export default function AuroraBackground() {
  return (
    <Wrap aria-hidden="true">
      <Blue />
      <Purple />
      <Orange />
      <Teal />
      <Magenta />
    </Wrap>
  )
}