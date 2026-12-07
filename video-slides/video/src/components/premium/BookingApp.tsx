import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { DS } from '../../design-system';
import { DEMO, formatCop } from '../../demo-data';
import { enter, fadeUp } from '../../motion';
import { IconCheck, IconPaw } from '../icons';
import { ProductChrome, ProductHeader, Stepper } from './ProductChrome';
import { AspectRatioMode } from '../../types';
import { useLayout } from '../../layout';

const STEPS = ['Servicios', 'Mascota', 'Horario', 'Confirmar'];

export type BookingPhase =
  | 'reveal'
  | 'services'
  | 'pet'
  | 'calendar'
  | 'confirm'
  | 'appointments';

interface BookingAppProps {
  aspectRatio: AspectRatioMode;
  phase: BookingPhase;
}

const ServiceRow: React.FC<{
  name: string;
  duration: string;
  price: number;
  selected: boolean;
  appear: number;
}> = ({ name, duration, price, selected, appear }) => (
  <div
    style={{
      ...fadeUp(appear, 10),
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      borderRadius: DS.radius.md,
      border: selected ? DS.border.brand : DS.border.hairline,
      backgroundColor: selected ? DS.color.brandMist : DS.color.surfaceRaised,
      boxShadow: selected ? DS.shadow.focus : 'none',
    }}
  >
    <div
      style={{
        width: 18,
        height: 18,
        borderRadius: 5,
        border: selected ? '0' : DS.border.strong,
        backgroundColor: selected ? DS.color.brand : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {selected ? <IconCheck size={12} color="#fff" /> : null}
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div
        style={{
          fontFamily: DS.font.ui,
          fontWeight: 600,
          fontSize: 15,
          color: DS.color.ink,
        }}
      >
        {name}
      </div>
      <div style={{ fontSize: 12, color: DS.color.inkMuted, marginTop: 2 }}>
        {duration}
      </div>
    </div>
    <div
      style={{
        fontFamily: DS.font.ui,
        fontWeight: 700,
        fontSize: 15,
        color: DS.color.ink,
        whiteSpace: 'nowrap',
      }}
    >
      {formatCop(price)}
    </div>
  </div>
);

export const BookingApp: React.FC<BookingAppProps> = ({
  aspectRatio,
  phase,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isVertical } = useLayout(aspectRatio);

  const bathOn = phase === 'reveal' ? frame > 50 : true;
  const cutOn =
    phase === 'services' ? frame > 90 : phase === 'reveal' ? frame > 90 : true;

  const path =
    phase === 'appointments'
      ? '/citas-usuario.html'
      : phase === 'confirm'
        ? '/reservar.html?confirmado'
        : '/reservar.html';

  const stepIndex =
    phase === 'reveal' || phase === 'services'
      ? 0
      : phase === 'pet'
        ? 1
        : phase === 'calendar'
          ? 2
          : 3;

  return (
    <ProductChrome aspectRatio={aspectRatio} path={path}>
      <ProductHeader compact={isVertical} />
      {phase !== 'appointments' && (
        <Stepper steps={STEPS} active={stepIndex} />
      )}
      <div
        style={{
          display: 'flex',
          flex: 1,
          minHeight: 0,
          flexDirection: isVertical && phase === 'services' ? 'column' : 'row',
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: isVertical ? 14 : 20,
            overflow: 'hidden',
          }}
        >
          {(phase === 'reveal' || phase === 'services') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: DS.color.inkMuted,
                  marginBottom: 4,
                  fontFamily: DS.font.ui,
                }}
              >
                Servicios
              </div>
              <ServiceRow
                name={DEMO.services[0].name}
                duration={DEMO.services[0].duration}
                price={DEMO.services[0].price}
                selected={bathOn}
                appear={enter(frame, fps, 8)}
              />
              <ServiceRow
                name={DEMO.services[1].name}
                duration={DEMO.services[1].duration}
                price={DEMO.services[1].price}
                selected={cutOn}
                appear={enter(frame, fps, 22)}
              />
            </div>
          )}

          {phase === 'pet' && (
            <div
              style={{
                ...fadeUp(enter(frame, fps, 6), 12),
                border: DS.border.hairline,
                borderRadius: DS.radius.lg,
                padding: isVertical ? 16 : 22,
                backgroundColor: DS.color.surfaceRaised,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: DS.color.brandSoft,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <IconPaw />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: DS.font.display,
                      fontWeight: 700,
                      fontSize: 20,
                      color: DS.color.ink,
                    }}
                  >
                    {DEMO.pet.name}
                  </div>
                  <div style={{ fontSize: 13, color: DS.color.inkSecondary }}>
                    {DEMO.pet.breed} · {DEMO.pet.size}
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: DS.color.inkSecondary,
                  lineHeight: 1.45,
                  padding: 12,
                  backgroundColor: DS.color.brandMist,
                  borderRadius: DS.radius.sm,
                }}
              >
                Observación: {DEMO.pet.note}
              </div>
            </div>
          )}

          {phase === 'calendar' && (
            <CalendarBoard frame={frame} fps={fps} isVertical={isVertical} />
          )}

          {phase === 'confirm' && (
            <ConfirmCard frame={frame} fps={fps} />
          )}

          {phase === 'appointments' && (
            <AppointmentsCard frame={frame} fps={fps} />
          )}
        </div>

        {(phase === 'reveal' || phase === 'services') && (
          <SummaryRail
            appear={enter(frame, fps, 36)}
            ready={cutOn}
            isVertical={isVertical}
          />
        )}
      </div>
    </ProductChrome>
  );
};

const SummaryRail: React.FC<{
  appear: number;
  ready: boolean;
  isVertical: boolean;
}> = ({ appear, ready, isVertical }) => (
  <div
    style={{
      ...fadeUp(appear, 8),
      width: isVertical ? '100%' : 240,
      borderLeft: isVertical ? 'none' : DS.border.hairline,
      borderTop: isVertical ? DS.border.hairline : 'none',
      padding: isVertical ? 12 : 18,
      backgroundColor: DS.color.brandMist,
      display: 'flex',
      flexDirection: isVertical ? 'row' : 'column',
      justifyContent: 'space-between',
      gap: 12,
    }}
  >
    <div>
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: DS.color.inkMuted,
        }}
      >
        Resumen
      </div>
      <div
        style={{
          fontFamily: DS.font.ui,
          fontWeight: 700,
          fontSize: 22,
          color: DS.color.ink,
          marginTop: 6,
        }}
      >
        {formatCop(DEMO.total)}
      </div>
      <div style={{ fontSize: 12, color: DS.color.inkSecondary, marginTop: 4 }}>
        {DEMO.totalDuration}
      </div>
    </div>
    <div
      style={{
        alignSelf: isVertical ? 'center' : 'stretch',
        textAlign: 'center',
        backgroundColor: ready ? DS.color.brand : DS.color.occupied,
        color: ready ? '#fff' : DS.color.occupiedText,
        borderRadius: DS.radius.sm,
        padding: '10px 14px',
        fontSize: 13,
        fontWeight: 700,
        fontFamily: DS.font.ui,
      }}
    >
      Continuar
    </div>
  </div>
);

const CalendarBoard: React.FC<{
  frame: number;
  fps: number;
  isVertical: boolean;
}> = ({ frame, fps, isVertical }) => {
  const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
  const times = ['09:00', '10:00', '11:30', '12:00', '15:00', '16:30'];
  const selectedDay = 2;
  const selectedTime = '10:00';
  const pick = interpolate(frame, [18, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={fadeUp(enter(frame, fps, 4), 10)}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 6,
          marginBottom: 14,
        }}
      >
        {days.map((d, i) => (
          <div
            key={d}
            style={{
              textAlign: 'center',
              padding: '8px 0',
              borderRadius: DS.radius.sm,
              backgroundColor:
                i === selectedDay ? DS.color.brand : DS.color.surfaceRaised,
              color: i === selectedDay ? '#fff' : DS.color.inkSecondary,
              fontSize: isVertical ? 12 : 13,
              fontWeight: 600,
              fontFamily: DS.font.ui,
              border: i === selectedDay ? 'none' : DS.border.hairline,
            }}
          >
            {d}
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isVertical ? '1fr 1fr' : '1fr 1fr 1fr',
          gap: 8,
        }}
      >
        {times.map((t) => {
          const occupied = (DEMO.occupiedTimes as readonly string[]).includes(t);
          const selected = t === selectedTime;
          return (
            <div
              key={t}
              style={{
                padding: '10px 8px',
                textAlign: 'center',
                borderRadius: DS.radius.sm,
                fontFamily: DS.font.ui,
                fontSize: 13,
                fontWeight: 600,
                backgroundColor: selected
                  ? DS.color.brand
                  : occupied
                    ? DS.color.occupied
                    : DS.color.surfaceRaised,
                color: selected
                  ? '#fff'
                  : occupied
                    ? DS.color.occupiedText
                    : DS.color.ink,
                border: selected ? 'none' : DS.border.hairline,
                textDecoration: occupied ? 'line-through' : 'none',
                transform: selected ? `scale(${0.96 + pick * 0.04})` : 'none',
                boxShadow: selected ? DS.shadow.focus : 'none',
              }}
            >
              {t}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ConfirmCard: React.FC<{ frame: number; fps: number }> = ({
  frame,
  fps,
}) => {
  const check = enter(frame, fps, 16);
  return (
    <div
      style={{
        ...fadeUp(enter(frame, fps, 4), 10),
        borderRadius: DS.radius.lg,
        border: DS.border.hairline,
        padding: 22,
        backgroundColor: DS.color.surfaceRaised,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 16,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 99,
            backgroundColor: DS.color.brandSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${Math.max(0.4, check)})`,
          }}
        >
          <IconCheck />
        </div>
        <div
          style={{
            fontFamily: DS.font.display,
            fontWeight: 700,
            fontSize: 20,
            color: DS.color.ink,
          }}
        >
          Cita registrada
        </div>
      </div>
      {[
        ['Servicio', `${DEMO.services[0].name} + ${DEMO.services[1].name}`],
        ['Mascota', DEMO.pet.name],
        ['Cuando', `${DEMO.slot.weekday} · ${DEMO.slot.time}`],
        ['Total', formatCop(DEMO.total)],
      ].map(([k, v]) => (
        <div
          key={k}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 12,
            padding: '8px 0',
            borderTop: DS.border.hairline,
            fontFamily: DS.font.ui,
            fontSize: 14,
          }}
        >
          <span style={{ color: DS.color.inkMuted }}>{k}</span>
          <span style={{ color: DS.color.ink, fontWeight: 600 }}>{v}</span>
        </div>
      ))}
    </div>
  );
};

const AppointmentsCard: React.FC<{ frame: number; fps: number }> = ({
  frame,
  fps,
}) => (
  <div
    style={{
      ...fadeUp(enter(frame, fps, 4), 10),
      borderRadius: DS.radius.lg,
      border: DS.border.hairline,
      padding: 18,
      backgroundColor: DS.color.surfaceRaised,
    }}
  >
    <div
      style={{
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: DS.color.inkMuted,
        marginBottom: 12,
      }}
    >
      Mis citas
    </div>
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 12,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: DS.font.ui,
            fontWeight: 700,
            fontSize: 16,
            color: DS.color.ink,
          }}
        >
          {DEMO.pet.name}
        </div>
        <div style={{ fontSize: 13, color: DS.color.inkSecondary, marginTop: 4 }}>
          {DEMO.slot.weekday} · {DEMO.slot.time}
        </div>
        <div style={{ fontSize: 13, color: DS.color.inkMuted, marginTop: 4 }}>
          {formatCop(DEMO.total)} · {DEMO.totalDuration}
        </div>
      </div>
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: DS.color.brandDark,
          backgroundColor: DS.color.brandSoft,
          padding: '4px 8px',
          borderRadius: DS.radius.full,
        }}
      >
        Confirmada
      </div>
    </div>
    <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
      {['Reprogramar', 'Cancelar'].map((label) => (
        <div
          key={label}
          style={{
            flex: 1,
            textAlign: 'center',
            padding: '9px 8px',
            borderRadius: DS.radius.sm,
            border: DS.border.hairline,
            fontSize: 13,
            fontWeight: 600,
            fontFamily: DS.font.ui,
            color: DS.color.ink,
          }}
        >
          {label}
        </div>
      ))}
    </div>
  </div>
);
