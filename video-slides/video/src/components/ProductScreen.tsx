import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

interface ProductScreenProps {
  src: string;
  alt: string;
  zoom?: boolean;
  panY?: number;
  initialScale?: number;
  targetScale?: number;
}

export const ProductScreen: React.FC<ProductScreenProps> = ({
  src,
  alt,
  zoom = true,
  panY = 0,
  initialScale = 1.0,
  targetScale = 1.04,
}) => {
  const frame = useCurrentFrame();

  const scale = zoom
    ? interpolate(frame, [0, 180], [initialScale, targetScale], {
        extrapolateRight: 'clamp',
      })
    : initialScale;

  const translateY = panY !== 0
    ? interpolate(frame, [0, 180], [0, panY], {
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
      }}
    >
      <Img
        src={staticFile(src)}
        alt={alt}
        style={{
          width: '100%',
          height: 'auto',
          minHeight: '100%',
          objectFit: 'cover',
          objectPosition: 'top center',
          transform: `scale(${scale}) translateY(${translateY}px)`,
          transformOrigin: 'top center',
          transition: 'transform 0.1s ease-out',
        }}
      />
    </div>
  );
};
