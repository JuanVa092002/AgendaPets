import React from 'react';
import { Caption } from '../components/Caption';
import { TensionSplit } from '../components/premium/NarrativeFrames';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene03Insight: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '03-insight')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <TensionSplit aspectRatio={aspectRatio} />
      {showCaptions && (
        <Caption tag="Conflicto" text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
