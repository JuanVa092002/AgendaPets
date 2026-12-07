export type AspectRatioMode = '16:9' | '9:16';

export interface VideoProps {
  aspectRatio?: AspectRatioMode;
  showCaptions?: boolean;
  enableAudio?: boolean;
}
