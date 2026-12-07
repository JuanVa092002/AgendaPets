import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { FONT_IMPORT, T } from '../design/tokens';
import { progress } from '../design/easing';
import { DEMO } from '../demo-data';
import { AspectRatioMode } from '../types';
import { poseAt } from './camera';
import {
  BrandMark,
  ConfirmControl,
  DayBoard,
  GroundPlane,
  IdentityChip,
  IntentEntity,
  IntentFeedMark,
  MessageFragment,
  ServiceRow,
  SlotBridge,
  SlotStrip,
  SummaryPanel,
  TransitChip,
} from './objects';
import { LANG_TIMELINE, langBeat } from './timeline';

interface LanguageFilmProps {
  aspectRatio?: AspectRatioMode;
  enableAudio?: boolean;
}

export const LanguageFilm: React.FC<LanguageFilmProps> = ({
  aspectRatio = '16:9',
  enableAudio = true,
}) => {
  const frame = useCurrentFrame();
  const vertical = aspectRatio === '9:16';
  const camera = poseAt(frame, aspectRatio);

  const message = langBeat('message');
  const intent = langBeat('intent');
  const service = langBeat('service');
  const slot = langBeat('slot');
  const reserve = langBeat('reserve');

  const m = frame - message.from;
  const i = frame - intent.from;
  const s = frame - service.from;
  const h = frame - slot.from;
  const r = frame - reserve.from;

  const occupy = progress(m, 18, 70);
  const recede = occupy;
  const morph = frame >= intent.from ? progress(i, 0, 36) : 0;

  const intentAppear = progress(i, 12, 40);
  const petT = progress(i, 30, 78);
  const serviceT = progress(i, 80, 128);
  const durationT = progress(i, 100, 140);
  const prefT = progress(i, 130, 178);
  const compactIntent = progress(s, 0, 28);
  const quote = frame >= intent.from ? 1 - progress(i, 8, 40) : 0;
  const feed = servicesOnFlag(frame, service.from, s);

  const servicesOn = frame >= service.from;
  const bathOn = servicesOn && s >= 40;
  const cutOn = servicesOn && s >= 100;
  const continueReady = cutOn;
  const row1 = servicesOn ? progress(s, 8, 36) : 0;
  const row2 = servicesOn ? progress(s, 18, 46) : 0;
  const summaryIn = servicesOn ? progress(s, 12, 40) : 0;
  const bathPulse = bathOn ? 1 - progress(s, 40, 70) : 0;
  const cutPulse = cutOn ? 1 - progress(s, 100, 130) : 0;
  const totalPulse = Math.max(bathPulse, cutPulse);

  const slotsOn = frame >= slot.from;
  const slotSelected = slotsOn && h >= 120;
  const slotIn = slotsOn ? progress(h, 8, 40) : 0;
  const boardIn = slotsOn ? progress(h, 90, 140) : 0;
  const linkIn = slotSelected ? progress(h, 120, 160) : 0;

  const confirmOn = frame >= reserve.from;
  const confirmPhase: 'ready' | 'confirming' | 'confirmed' = !confirmOn
    ? 'ready'
    : r < 50
      ? 'ready'
      : r < 90
        ? 'confirming'
        : 'confirmed';
  const occupyCell = confirmOn ? progress(r, 90, 160) : 0;
  const transit = confirmOn ? progress(r, 50, 145) : 0;
  const confirmAppear = confirmOn
    ? progress(r, 0, 20)
    : slotsOn
      ? progress(h, 168, 200)
      : 0;

  const showIntent = frame >= intent.from && frame < slot.from;
  const showServices = frame >= service.from && frame < slot.from;
  const showSlots = frame >= slot.from;
  const showBoard = frame >= slot.from + 90;
  const showConfirm = confirmAppear > 0.02;
  const ground = frame < intent.from ? 0.35 : frame < slot.from ? 0.45 : 0.55;
  const stackJustify =
    vertical && frame < service.from ? 'center' : vertical ? 'flex-start' : 'center';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.color.ivory,
        fontFamily: T.font.ui,
        color: T.color.charcoal,
        overflow: 'hidden',
      }}
    >
      <style>{FONT_IMPORT}</style>

      {/* background — campo, no pantalla de producto */}
      <AbsoluteFill
        style={{
          backgroundColor: frame < intent.from ? T.color.ivoryDeep : T.color.ivory,
        }}
      />

      {/* ambient — plano de suelo, separación de profundidad */}
      <AbsoluteFill style={{ zIndex: 1 }}>
        <GroundPlane opacity={ground} />
      </AbsoluteFill>

      {/* interface — objetos de trabajo, bajo cámara */}
      <AbsoluteFill
        style={{
          zIndex: 3,
          padding: vertical ? '72px 40px 140px' : '56px 88px 96px',
          transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`,
          transformOrigin: 'center center',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: stackJustify,
            gap: vertical ? 14 : 16,
            position: 'relative',
          }}
        >
          <BrandMark receded={recede} vertical={vertical} />

          {showSlots ? (
            <IdentityChip appear={progress(h, 0, 16)} dim={transit} />
          ) : null}

          {occupy > 0.02 && morph < 0.98 ? (
            <MessageFragment occupy={occupy} morph={morph} vertical={vertical} />
          ) : null}

          {showIntent ? (
            <IntentEntity
              appear={intentAppear}
              petT={petT}
              serviceT={serviceT}
              durationT={durationT}
              prefT={prefT}
              compact={compactIntent}
              quote={quote}
              feed={feed}
              vertical={vertical}
            />
          ) : null}

          {showServices ? <IntentFeedMark appear={progress(s, 0, 22)} vertical={vertical} /> : null}

          {showServices ? (
            <div
              style={{
                width: '100%',
                maxWidth: vertical ? '100%' : 1100,
                display: 'flex',
                flexDirection: vertical ? 'column' : 'row',
                gap: 14,
                alignItems: 'stretch',
              }}
            >
              <div
                style={{
                  flex: 1.4,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <ServiceRow
                  name={DEMO.services[0].name}
                  duration={DEMO.services[0].duration}
                  price={DEMO.services[0].price}
                  selected={bathOn}
                  appear={row1}
                  pulse={bathPulse}
                />
                <ServiceRow
                  name={DEMO.services[1].name}
                  duration={DEMO.services[1].duration}
                  price={DEMO.services[1].price}
                  selected={cutOn}
                  appear={row2}
                  pulse={cutPulse}
                />
              </div>
              <div style={{ flex: 0.9, minWidth: vertical ? 0 : 220 }}>
                <SummaryPanel
                  bathOn={bathOn}
                  cutOn={cutOn}
                  ready={continueReady}
                  appear={summaryIn}
                  totalPulse={totalPulse}
                />
              </div>
            </div>
          ) : null}

          {showSlots ? (
            <div
              style={{
                width: '100%',
                maxWidth: vertical ? '100%' : 1180,
                display: 'flex',
                flexDirection: vertical ? 'column' : 'row',
                gap: 18,
                alignItems: vertical ? 'stretch' : 'flex-start',
                position: 'relative',
              }}
            >
              <div style={{ flex: 1, minWidth: 0, width: '100%', maxWidth: vertical ? '100%' : 560 }}>
                <SlotStrip
                  selected={slotSelected}
                  appear={slotIn}
                  vertical={vertical}
                />
                {showConfirm ? (
                  <div style={{ marginTop: 14 }}>
                    <ConfirmControl phase={confirmPhase} appear={confirmAppear} />
                  </div>
                ) : null}
              </div>
              {slotSelected && showBoard ? (
                <SlotBridge
                  appear={linkIn}
                  vertical={vertical}
                  done={occupyCell > 0.5}
                />
              ) : null}
              {showBoard ? (
                <DayBoard
                  appear={boardIn}
                  occupy={occupyCell}
                  target={slotSelected}
                  vertical={vertical}
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>

      {/* foreground — solo dirige la mirada en el tránsito */}
      <AbsoluteFill style={{ zIndex: 12, pointerEvents: 'none' }}>
        <TransitChip t={transit} vertical={vertical} />
      </AbsoluteFill>

      {enableAudio
        ? LANG_TIMELINE.map((beat) => (
            <Sequence
              key={beat.beat}
              from={beat.from}
              durationInFrames={beat.durationInFrames}
              name={beat.beat}
            >
              <Audio src={staticFile(beat.audioFile)} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};

function servicesOnFlag(frame: number, from: number, s: number): number {
  if (frame < from) {
    return 0;
  }
  return progress(s, 0, 36);
}
