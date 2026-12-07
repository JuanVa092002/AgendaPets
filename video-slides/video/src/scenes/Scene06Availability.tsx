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

export const Scene06Availability: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '06-availability')!;
  const frame = useCurrentFrame();
  const phase = frame < 130 ? 'pet' : 'calendar';

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <BookingApp aspectRatio={aspectRatio} phase={phase} />
      {showCaptions && (
        <Caption tag="Reserva" text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
