import React from 'react';
import { Caption } from '../components/Caption';
import { OpeningSequence } from '../components/prototype/OpeningSequence';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene01LogoCategory: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '01-logo-category')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <OpeningSequence aspectRatio={aspectRatio} />
      {showCaptions && (
        <Caption
          density="compact"
          text={scene.captionText}
          aspectRatio={aspectRatio}
        />
      )}
    </div>
  );
};
