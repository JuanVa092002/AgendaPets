import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Caption } from '../components/Caption';
import { BookingApp } from '../components/premium/BookingApp';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene07Booking: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '07-booking')!;
  const frame = useCurrentFrame();
  const phase = frame < 110 ? 'confirm' : 'appointments';

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <BookingApp aspectRatio={aspectRatio} phase={phase} />
      {showCaptions && (
        <Caption tag="Confirmación" text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
