import React from 'react';
import { Caption } from '../components/Caption';
import { RevealSequence } from '../components/prototype/RevealSequence';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene04ProductIntro: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '04-product')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <RevealSequence aspectRatio={aspectRatio} />
      {showCaptions && (
        <Caption text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
