import React from 'react';
import { Caption } from '../components/Caption';
import { ClosingSequence } from '../components/prototype/ClosingSequence';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene11ClosingCTA: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '11-cta')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <ClosingSequence aspectRatio={aspectRatio} />
      {showCaptions && (
        <Caption text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
