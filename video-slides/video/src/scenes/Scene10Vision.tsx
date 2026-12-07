import React from 'react';
import { Caption } from '../components/Caption';
import { VisionSystem } from '../components/premium/CloseFrames';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene10Vision: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '10-vision')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <VisionSystem aspectRatio={aspectRatio} />
      {showCaptions && (
        <Caption tag="Visión" text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
