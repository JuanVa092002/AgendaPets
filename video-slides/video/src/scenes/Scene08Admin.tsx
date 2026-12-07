import React from 'react';
import { Caption } from '../components/Caption';
import { AdminSequence } from '../components/prototype/AdminSequence';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene08Admin: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '08-admin')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <AdminSequence aspectRatio={aspectRatio} />
      {showCaptions && (
        <Caption text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
