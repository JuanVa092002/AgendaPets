import React from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';
import { FPS, TOTAL_DURATION_IN_FRAMES } from './timings';
import { LanguageFilm } from './language/LanguageFilm';
import { LANG_DURATION } from './language/timeline';

export const Root: React.FC = () => {
  return (
    <>
      {/* 16:9 Desktop / Pitch / Web Presentation (Main) */}
      <Composition
        id="AgendaPetsLaunch16x9"
        component={MainVideo}
        durationInFrames={TOTAL_DURATION_IN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          aspectRatio: '16:9',
          showCaptions: true,
          enableAudio: true,
        }}
      />

      {/* 9:16 Mobile / Social / Vertical Presentation (Adaptive) */}
      <Composition
        id="AgendaPetsLaunch9x16"
        component={MainVideo}
        durationInFrames={TOTAL_DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          aspectRatio: '9:16',
          showCaptions: true,
          enableAudio: true,
        }}
      />

      <Composition
        id="AgendaPetsLanguage16x9"
        component={LanguageFilm}
        durationInFrames={LANG_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          aspectRatio: '16:9',
          enableAudio: true,
        }}
      />

      <Composition
        id="AgendaPetsLanguage9x16"
        component={LanguageFilm}
        durationInFrames={LANG_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          aspectRatio: '9:16',
          enableAudio: true,
        }}
      />
    </>
  );
};
