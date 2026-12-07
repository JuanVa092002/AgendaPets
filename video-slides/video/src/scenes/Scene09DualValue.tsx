import React from 'react';
import { Caption } from '../components/Caption';
import { ValueSplit } from '../components/premium/CloseFrames';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene09DualValue: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '09-value')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <ValueSplit aspectRatio={aspectRatio} />
      {showCaptions && (
        <Caption tag="Valor" text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
