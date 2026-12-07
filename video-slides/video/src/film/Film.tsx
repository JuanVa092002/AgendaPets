import React, { useRef } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { mix } from '../design/easing';
import { FONT_IMPORT, T } from '../design/tokens';
import { DEMO, formatCop } from '../demo-data';
import { AspectRatioMode } from '../types';
import {
  BrandMark,
  ConfirmControl,
  IntentEntity,
  IntentFeedMark,
  ServiceRow,
  SlotBridge,
  SummaryPanel,
} from '../language/objects';
import { filmPoseAt } from './camera';
import {
  AdminList,
  AppointmentRow,
  AvailabilityStrip,
  CatalogMini,
  EditPanel,
  FilmDayBoard,
  FilmTransitChip,
  FlowSteps,
  HeritageChip,
  IncompleteRing,
  PetRecord,
  ScheduleRow,
  SeekingLines,
  CloseLockup,
  ThreadCard,
} from './cast';
import { FILM, MSG, worldAt } from './world';

interface FilmProps {
  aspectRatio?: AspectRatioMode;
}

const FilmGround: React.FC<{ opacity: number; compact: boolean }> = ({
  opacity,
  compact,
}) => (
  <div
    style={{
      position: 'absolute',
      left: compact ? '16%' : '8%',
      right: compact ? '16%' : '8%',
      top: compact ? '30%' : undefined,
      bottom: compact ? '30%' : '10%',
      height: compact ? '40%' : '38%',
      borderRadius: '50%',
      backgroundColor: T.color.ivoryDeep,
      opacity: compact ? opacity * 0.45 : opacity,
      pointerEvents: 'none',
    }}
  />
);

export const Film: React.FC<FilmProps> = ({ aspectRatio = '16:9' }) => {
  const frame = useCurrentFrame();
  const vertical = aspectRatio === '9:16';
  const w = worldAt(frame);
  const camera = filmPoseAt(frame, aspectRatio);

  const frictionStageRef = useRef<HTMLDivElement>(null);
  const msg1Ref = useRef<HTMLDivElement>(null);
  const msg2Ref = useRef<HTMLDivElement>(null);
  const msg3Ref = useRef<HTMLDivElement>(null);
  const hour09Ref = useRef<HTMLDivElement>(null);
  const apptRef = useRef<HTMLDivElement>(null);
  const slot10Ref = useRef<HTMLDivElement>(null);
  const e9Ref = useRef<HTMLDivElement>(null);

  const friction = frame < FILM.e4.from;
  const signing = frame >= FILM.e11.from;
  const originHold = frame >= FILM.e4.from && w.msg3.visible;
  const f5Scene =
    vertical &&
    ((frame >= FILM.e2.from && frame < FILM.e5.from) ||
      (frame >= FILM.e7.from && frame < FILM.e9.from));
  const stackJustify =
    vertical && frame >= FILM.e10.from && frame < FILM.e11.from
      ? 'flex-start'
      : f5Scene || !vertical || frame < FILM.e2.from || signing
        ? 'center'
        : 'flex-start';

  const ground = signing
    ? mix(w.close.lines, 0.5, 0.32)
    : frame < FILM.e4.from
      ? 0.38
      : frame < FILM.e9.from
        ? 0.48
        : 0.56;

  const cameraPad = vertical
    ? signing
      ? '88px 44px 120px'
      : frame >= FILM.e10.from
        ? '120px 40px 200px'
        : f5Scene
          ? '88px 40px 88px'
          : '120px 40px 160px'
    : signing
      ? '48px 88px 72px'
      : '56px 88px 96px';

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

      <AbsoluteFill
        style={{
          backgroundColor: frame < FILM.e4.from ? T.color.ivoryDeep : T.color.ivory,
        }}
      />

      <AbsoluteFill style={{ zIndex: 1 }}>
        <FilmGround opacity={ground} compact={f5Scene || (signing && vertical)} />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          zIndex: 3,
          padding: cameraPad,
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
          <div
            style={{
              width: '100%',
              maxWidth: f5Scene ? (vertical ? '100%' : 1180) : undefined,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              gap: vertical ? 14 : 16,
              position: 'relative',
            }}
          >
          {w.brand.visible > 0.02 && !signing ? (
            <div style={{ opacity: w.brand.visible }}>
              <BrandMark receded={w.brand.receded} vertical={vertical} />
            </div>
          ) : null}

          {friction ? (
            <div
              ref={frictionStageRef}
              style={{
                width: '100%',
                maxWidth: vertical ? '100%' : 1180,
                display: 'flex',
                flexDirection: vertical ? 'column' : 'row',
                gap: vertical ? 18 : 28,
                alignItems: vertical ? 'stretch' : 'flex-start',
                position: 'relative',
                overflow: 'visible',
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  maxWidth: vertical ? '100%' : 480,
                  margin: w.sched.row09 < 0.04 ? '0 auto' : undefined,
                  alignItems: w.sched.row09 < 0.04 ? 'center' : 'stretch',
                  width: '100%',
                }}
              >
                {w.msg1.visible ? (
                  <div ref={msg1Ref} style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
                    <ThreadCard
                      text={MSG.cupo}
                      appear={w.msg1.occupy}
                      extracted={w.msg1.extracted}
                      frozen={w.msg1.frozen}
                      rotate={-0.4}
                    />
                  </div>
                ) : null}
                {w.msg2.visible ? (
                  <div ref={msg2Ref} style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
                    <ThreadCard
                      text={MSG.precio}
                      appear={w.msg2.appear}
                      extracted={w.msg2.extracted}
                      frozen={w.msg2.frozen}
                      rotate={0.5}
                    />
                  </div>
                ) : null}
                {w.msg3.visible ? (
                  <div ref={msg3Ref} style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
                    <ThreadCard
                      text={MSG.firulais}
                      appear={w.msg3.appear}
                      extracted={w.msg3.extracted}
                      frozen={w.msg3.frozen}
                      rotate={-0.2}
                      weight
                    />
                  </div>
                ) : null}
              </div>

              {w.sched.visible && w.sched.row09 > 0.02 ? (
                <div style={{ flex: 1, position: 'relative', width: '100%' }}>
                  <div ref={hour09Ref}>
                    <ScheduleRow
                      hour="09:00"
                      status="Cupo sin confirmar"
                      appear={w.sched.row09}
                      failed={w.broken > 0.4}
                    />
                  </div>
                  <ScheduleRow
                    hour="10:00"
                    status="Superpuesto"
                    appear={w.sched.expand}
                    failed={w.ringFail > 0.3}
                    focus={w.ringFail > 0.2}
                  />
                  <ScheduleRow
                    hour="11:30"
                    status="Sin respuesta"
                    appear={w.sched.expand}
                    failed={w.broken > 0.5}
                  />
                  <ScheduleRow
                    hour="15:00"
                    status="Cancelación verbal"
                    appear={w.sched.expand}
                    failed={w.broken > 0.5}
                  />
                  <IncompleteRing fail={w.ringFail} />
                </div>
              ) : null}

              <SeekingLines
                t={w.seek}
                broken={w.broken}
                vertical={vertical}
                stageRef={frictionStageRef}
                origin1Ref={msg1Ref}
                origin2Ref={msg2Ref}
                origin3Ref={msg3Ref}
                targetRef={hour09Ref}
              />
            </div>
          ) : null}

          {originHold || w.intent.visible ? (
            <div
              style={{
                width: '100%',
                maxWidth: vertical ? '100%' : 1100,
                display: 'flex',
                flexDirection: vertical ? 'column' : 'row',
                gap: 18,
                alignItems: vertical ? 'stretch' : 'center',
              }}
            >
              {originHold ? (
                <div style={{ flex: vertical ? undefined : 0.9, width: '100%', maxWidth: vertical ? '100%' : 440 }}>
                  <ThreadCard
                    text={MSG.firulais}
                    appear={1}
                    extracted={w.msg3.extracted}
                    frozen={0}
                    rotate={-0.2}
                    weight
                  />
                </div>
              ) : null}
              {w.intent.visible ? (
                <div style={{ flex: 1.2, width: '100%' }}>
                  <IntentEntity
                    appear={w.intent.appear}
                    petT={w.intent.petT}
                    serviceT={w.intent.serviceT}
                    durationT={w.intent.durationT}
                    prefT={w.intent.prefT}
                    compact={w.intent.compact}
                    quote={0}
                    feed={w.intent.feed}
                    vertical={vertical}
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {frame >= FILM.e5.from && frame < FILM.e6.from ? (
            <FlowSteps appear={w.flow} active="servicios" />
          ) : null}

          {w.servicesAppear > 0.02 ? (
            <IntentFeedMark appear={w.intent.feed} vertical={vertical} />
          ) : null}

          {w.servicesAppear > 0.02 ? (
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
              <div style={{ flex: 1.4, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <ServiceRow
                  name={DEMO.services[0].name}
                  duration={DEMO.services[0].duration}
                  price={DEMO.services[0].price}
                  selected={w.bathOn}
                  appear={w.servicesAppear}
                  pulse={w.bathPulse}
                />
                <ServiceRow
                  name={DEMO.services[1].name}
                  duration={DEMO.services[1].duration}
                  price={DEMO.services[1].price}
                  selected={w.cutOn}
                  appear={w.servicesAppear}
                  pulse={w.cutPulse}
                />
              </div>
              <div style={{ flex: 0.9, minWidth: vertical ? 0 : 220 }}>
                <SummaryPanel
                  bathOn={w.bathOn}
                  cutOn={w.cutOn}
                  ready={w.continueReady}
                  appear={w.servicesAppear}
                  totalPulse={Math.max(w.bathPulse, w.cutPulse)}
                  cutProgress={w.cutProgress}
                />
              </div>
            </div>
          ) : null}

          {w.pet.visible ? (
            <div
              style={{
                width: '100%',
                maxWidth: vertical ? '100%' : 1180,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                alignItems: vertical ? 'stretch' : 'flex-start',
              }}
            >
              <FlowSteps appear={w.flow} active="horario" />
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: vertical ? 'column' : 'row',
                  gap: 18,
                  alignItems: vertical ? 'stretch' : 'flex-start',
                }}
              >
                <PetRecord
                  appear={w.pet.appear}
                  nameT={w.pet.nameT}
                  breedT={w.pet.breedT}
                  sizeT={w.pet.sizeT}
                  noteT={w.pet.noteT}
                  vertical={vertical}
                />
                <div style={{ flex: 1, width: '100%' }}>
                  <AvailabilityStrip
                    selected={w.slotSelected}
                    appear={w.slotsAppear}
                    vertical={vertical}
                    scan={w.slotScan}
                  />
                </div>
              </div>
            </div>
          ) : null}

          {frame >= FILM.e7.from && frame < FILM.e8.from ? (
            <div
              style={{
                width: '100%',
                maxWidth: vertical ? '100%' : 720,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                alignSelf: 'center',
              }}
            >
              <FlowSteps appear={w.flow} active="confirmar" />
              {w.appt.appear < 0.55 ? (
                <div
                  style={{
                    opacity: w.confirmAppear,
                    backgroundColor: T.color.warmWhite,
                    border: `1px solid ${T.color.line}`,
                    borderRadius: T.radius.lg,
                    boxShadow: T.shadow.contact,
                    padding: '16px 18px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: T.font.ui,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: T.color.charcoal3,
                      marginBottom: 8,
                    }}
                  >
                    Resumen
                  </div>
                  <div
                    style={{
                      fontFamily: T.font.ui,
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    {DEMO.pet.name} · Baño + Corte
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: T.font.ui,
                      fontSize: 13,
                      color: T.color.charcoal2,
                    }}
                  >
                    {DEMO.slot.weekday} {DEMO.slot.timeShort} · {DEMO.totalDuration} ·{' '}
                    {formatCop(DEMO.total)}
                  </div>
                </div>
              ) : null}
              <ConfirmControl phase={w.confirmPhase} appear={w.confirmAppear} />
              {w.appt.visible ? (
                <AppointmentRow
                  appear={w.appt.appear}
                  dim={0}
                  actions={w.appt.actions}
                />
              ) : null}
            </div>
          ) : null}

          {w.admin.visible ? (
            <div
              style={{
                width: '100%',
                maxWidth: vertical ? '100%' : 980,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                alignSelf: 'center',
              }}
            >
              <HeritageChip appear={w.heritage} />
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: vertical ? 'column' : 'row',
                  gap: 16,
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ flex: 1.1, width: '100%' }}>
                  <AdminList
                    appear={w.admin.appear}
                    selected={w.admin.selected}
                    saved={w.admin.saved}
                    fresh={w.admin.fresh}
                  />
                </div>
                <div style={{ flex: 0.9, width: '100%' }}>
                  <EditPanel
                    appear={w.admin.editor}
                    saving={w.admin.saving}
                    saved={w.admin.saved}
                  />
                </div>
              </div>
            </div>
          ) : null}

          {frame >= FILM.e9.from && frame < FILM.e10.from ? (
            <div
              ref={e9Ref}
              style={{
                width: '100%',
                maxWidth: vertical ? '100%' : 1100,
                display: 'flex',
                flexDirection: vertical ? 'column' : 'row',
                gap: 18,
                alignItems: vertical ? 'stretch' : 'center',
                position: 'relative',
                overflow: 'visible',
                alignSelf: 'center',
              }}
            >
              {w.appt.visible ? (
                <div ref={apptRef} style={{ flex: vertical ? 1 : '0 1 440px', width: vertical ? '100%' : undefined }}>
                  <AppointmentRow appear={1} dim={w.appt.dim} />
                </div>
              ) : null}
              {w.slotSelected ? (
                <SlotBridge appear={w.board.appear} vertical={vertical} done={w.occupyCell > 0.5} />
              ) : null}
              {w.board.visible ? (
                <FilmDayBoard
                  appear={w.board.appear}
                  occupy={w.occupyCell}
                  reduce={0}
                  vertical={vertical}
                  targetRef={slot10Ref}
                />
              ) : null}
              <FilmTransitChip
                t={w.transit}
                overlayRef={e9Ref}
                fromRef={apptRef}
                toRef={slot10Ref}
                vertical={vertical}
              />
            </div>
          ) : null}

          {frame >= FILM.e10.from && frame < FILM.e11.from ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                width: '100%',
              }}
            >
              <FilmDayBoard
                appear={1}
                occupy={1}
                reduce={0}
                vertical={vertical}
                settle={w.board.settle}
              />
              <CatalogMini appear={Math.max(0.4, w.dissolve)} />
            </div>
          ) : null}
          </div>
          {signing ? (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: vertical ? 'flex-start' : 'center',
                paddingTop: vertical ? '20%' : 0,
                pointerEvents: 'none',
              }}
            >
              {w.close.boardOut < 0.92 ? (
                <div
                  style={{
                    position: 'absolute',
                    top: vertical ? '36%' : '48%',
                    left: '50%',
                    width: vertical ? 360 : 380,
                    transform: `translate(-50%, -50%) scale(${mix(w.close.boardOut, 1, 0.72)})`,
                    opacity: 1 - w.close.boardOut,
                  }}
                >
                  <FilmDayBoard
                    appear={1}
                    occupy={1}
                    reduce={w.close.boardOut}
                    vertical={vertical}
                  />
                </div>
              ) : null}
              <CloseLockup
                logo={w.close.logo}
                proof={w.close.proof}
                proofOut={w.close.proofOut}
                lines={w.close.lines}
                url={w.close.url}
                vertical={vertical}
              />
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
