import React from 'react';
import { AspectRatioMode } from '../types';
import { CTAFrame } from '../components/CTAFrame';

interface SceneProps {
  aspectRatio: AspectRatioMode;
}

export const Scene8CTA: React.FC<SceneProps> = ({ aspectRatio }) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <CTAFrame aspectRatio={aspectRatio} />
    </div>
  );
};
