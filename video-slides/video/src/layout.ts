import { DS } from './design-system';
import { AspectRatioMode } from './types';

export const useLayout = (aspectRatio: AspectRatioMode = '16:9') => {
  const isVertical = aspectRatio === '9:16';
  const isLandscape = !isVertical;

  const responsiveX = (landscape: number, portrait: number) =>
    isVertical ? portrait : landscape;

  const responsiveY = (landscape: number, portrait: number) =>
    isVertical ? portrait : landscape;

  const responsiveFont = (landscape: number, portrait?: number) =>
    isVertical ? portrait ?? Math.round(landscape * 1.06) : landscape;

  return {
    isVertical,
    isLandscape,
    responsiveX,
    responsiveY,
    responsiveFont,
    contentPadTop: isVertical ? 64 : 44,
    contentPadBottom: isVertical ? 196 : 118,
    contentPadX: isVertical ? 36 : 64,
    productMaxWidth: isVertical ? 980 : 1280,
    productHeight: isVertical ? '78%' : '74%',
    chromeUrl: isVertical ? 11 : 12,
    uiFont: DS.font.ui,
    displayFont: DS.font.display,
  };
};
