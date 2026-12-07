import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { SCENES } from './timings';
import { VideoProps } from './types';
import { Film } from './film/Film';

/** Active ElevenLabs voice. Canonical MP3s in audio/voiceover/ are unused here. */
const VOICE: Record<string, { file: string; playbackRate: number }> = {
  '01-logo-category': {
    file: 'audio/elevenlabs-review/scene01-elevenlabs.mp3',
    playbackRate: 1,
  },
  '02-problem': {
    file: 'audio/elevenlabs-tuned/scene02-elevenlabs-tuned.mp3',
    playbackRate: 1,
  },
  '03-insight': {
    file: 'audio/elevenlabs-review/scene03-elevenlabs.mp3',
    playbackRate: 1,
  },
  '04-product': {
    file: 'audio/elevenlabs-review/scene04-elevenlabs.mp3',
    playbackRate: 1,
  },
  '05-services': {
    file: 'audio/elevenlabs-review/scene05-elevenlabs.mp3',
    playbackRate: 1,
  },
  '06-availability': {
    file: 'audio/elevenlabs-review/scene06-elevenlabs.mp3',
    playbackRate: 1,
  },
  '07-booking': {
    file: 'audio/elevenlabs-review/scene07-elevenlabs.mp3',
    playbackRate: 1,
  },
  '08-admin': {
    file: 'audio/elevenlabs-review/scene08-elevenlabs.mp3',
    playbackRate: 1,
  },
  '09-value': {
    file: 'audio/elevenlabs-review/scene09-elevenlabs.mp3',
    playbackRate: 1,
  },
  '10-vision': {
    file: 'audio/elevenlabs-review/scene10-elevenlabs.mp3',
    playbackRate: 1,
  },
  '11-cta': {
    file: 'audio/elevenlabs-review/scene11-elevenlabs.mp3',
    playbackRate: 1,
  },
};

/**
 * Corte de 85 s. Un solo mundo continuo (no 11 pantallas).
 * Audio por Sequence según timings.ts. Sin captions inferiores.
 * Las escenas legacy en src/scenes siguen en el repo, sin usarse aquí.
 */
export const MainVideo: React.FC<VideoProps> = ({
  aspectRatio = '16:9',
  enableAudio = false,
}) => {
  return (
    <>
      <Film aspectRatio={aspectRatio} />
      {enableAudio
        ? SCENES.map((scene) => {
            const voice = VOICE[scene.id];
            return (
              <Sequence
                key={scene.id}
                from={scene.from}
                durationInFrames={scene.durationInFrames}
                name={scene.title}
              >
                <Audio
                  src={staticFile(voice.file)}
                  playbackRate={voice.playbackRate}
                />
              </Sequence>
            );
          })
        : null}
    </>
  );
};
