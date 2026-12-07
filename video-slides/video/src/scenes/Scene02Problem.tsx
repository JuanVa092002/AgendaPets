import React from 'react';
import { Caption } from '../components/Caption';
import { FrictionBoard } from '../components/premium/NarrativeFrames';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene02Problem: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '02-problem')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <FrictionBoard aspectRatio={aspectRatio} />
      {showCaptions && (
        <Caption tag="El problema" text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
