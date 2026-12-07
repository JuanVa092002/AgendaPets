import { Easing, interpolate } from 'remotion';

/** Ease-out cinematográfico. Sin overshoot ni rebote. */
export const filmEase = Easing.bezier(0.22, 1, 0.36, 1);

export const progress = (frame: number, from: number, to: number): number =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: filmEase,
  });

export const mix = (t: number, a: number, b: number): number => a + (b - a) * t;
