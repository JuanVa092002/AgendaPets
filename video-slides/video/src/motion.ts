import { interpolate, spring } from 'remotion';
import { DS } from './design-system';

export const enter = (frame: number, fps: number, delay = 0) =>
  spring({
    frame: frame - delay,
    fps,
    config: {
      damping: DS.motion.damping,
      stiffness: DS.motion.stiffness,
      mass: DS.motion.mass,
    },
  });

export const fadeUp = (progress: number, from = 16) => ({
  opacity: interpolate(progress, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }),
  transform: `translateY(${interpolate(progress, [0, 1], [from, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })}px)`,
});

export const fade = (frame: number, inStart: number, inEnd: number) =>
  interpolate(frame, [inStart, inEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
