import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { DS } from '../../design-system';
import { enter, fade, fadeUp } from '../../motion';
import { useLayout } from '../../layout';
import { AspectRatioMode } from '../../types';
import { BookingApp } from './BookingApp';

export const OpeningMark: React.FC<{ aspectRatio: AspectRatioMode }> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isVertical } = useLayout(aspectRatio);
  const revealUi = interpolate(frame, [78, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: isVertical ? 24 : 8,
      }}
    >
      <div
        style={{
          ...fadeUp(enter(frame, fps, 4), 12),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          opacity: interpolate(revealUi, [0, 1], [1, 0.92]),
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: DS.color.brandDark,
            fontFamily: DS.font.ui,
          }}
        >
          Plataforma web de reservas
        </div>
        <Img
          src={staticFile('assets/logo.png')}
          alt="AgendaPets"
          style={{
            height: isVertical ? 92 : 88,
            width: 'auto',
          }}
        />
        <div
          style={{
            fontFamily: DS.font.display,
            fontWeight: 700,
            fontSize: isVertical ? 22 : 24,
            color: DS.color.ink,
            letterSpacing: '-0.02em',
          }}
        >
          AgendaPets
        </div>
      </div>

      <div
        style={{
          width: isVertical ? '92%' : '78%',
          height: isVertical ? '42%' : '46%',
          marginTop: interpolate(revealUi, [0, 1], [28, 18]),
          opacity: revealUi,
          transform: `translateY(${interpolate(revealUi, [0, 1], [36, 0])}px)`,
          pointerEvents: 'none',
        }}
      >
        <BookingApp aspectRatio={aspectRatio} phase="reveal" />
      </div>
    </div>
  );
};

export const FrictionBoard: React.FC<{ aspectRatio: AspectRatioMode }> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isVertical } = useLayout(aspectRatio);

  const channels = [
    { t: 'Llamada', d: '¿Tienen cupo hoy?', delay: 8 },
    { t: 'Mensaje', d: '¿Cuánto sale el baño?', delay: 28 },
    { t: 'Solicitud', d: '¿A qué hora pueden?', delay: 48 },
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: isVertical ? 'column' : 'row',
        gap: isVertical ? 16 : 28,
        alignItems: 'stretch',
        justifyContent: 'center',
        padding: isVertical ? '8px 0 20px' : '8px 8px 12px',
      }}
    >
      <div
        style={{
          flex: isVertical ? '0 0 auto' : 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          justifyContent: 'center',
        }}
      >
        {channels.map((c) => (
          <div
            key={c.t}
            style={{
              ...fadeUp(enter(frame, fps, c.delay), 10),
              padding: '12px 14px',
              borderRadius: DS.radius.md,
              backgroundColor: DS.color.surfaceRaised,
              border: DS.border.hairline,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: DS.color.inkMuted,
              }}
            >
              {c.t}
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: DS.font.ui,
                fontSize: 15,
                color: DS.color.ink,
                fontWeight: 500,
              }}
            >
              {c.d}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          ...fadeUp(enter(frame, fps, 20), 12),
          flex: 1.2,
          backgroundColor: DS.color.surfaceRaised,
          borderRadius: DS.radius.lg,
          border: DS.border.hairline,
          padding: isVertical ? 14 : 18,
          display: 'flex',
          flexDirection: 'column',
          minHeight: isVertical ? 280 : 0,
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
          Agenda del día
        </div>
        {['09:00  Cupo sin confirmar', '10:00  Superpuesto', '11:30  Sin respuesta', '15:00  Cancelación verbal'].map(
          (row, i) => (
            <div
              key={row}
              style={{
                opacity: fade(frame, 40 + i * 12, 55 + i * 12),
                padding: '10px 0',
                borderTop: i === 0 ? 'none' : DS.border.hairline,
                fontFamily: DS.font.ui,
                fontSize: 14,
                color: i % 2 === 1 ? DS.color.ink : DS.color.inkSecondary,
              }}
            >
              {row}
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export const TensionSplit: React.FC<{ aspectRatio: AspectRatioMode }> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isVertical } = useLayout(aspectRatio);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: isVertical ? 'column' : 'row',
        gap: 16,
        alignItems: 'stretch',
        justifyContent: 'center',
      }}
    >
      {[
        {
          k: 'Cliente',
          t: 'Busca claridad',
          d: 'Precio, duración y un horario concreto.',
        },
        {
          k: 'Peluquería',
          t: 'Necesita concentración',
          d: 'Cuidar al animal sin interrumpir el servicio.',
        },
      ].map((side, i) => (
        <React.Fragment key={side.k}>
          <div
            style={{
              ...fadeUp(enter(frame, fps, 6 + i * 14), 12),
              flex: 1,
              backgroundColor: DS.color.surfaceRaised,
              borderRadius: DS.radius.lg,
              border: DS.border.hairline,
              padding: isVertical ? 18 : 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: DS.color.brandDark,
              }}
            >
              {side.k}
            </div>
            <div
              style={{
                fontFamily: DS.font.display,
                fontWeight: 700,
                fontSize: isVertical ? 22 : 24,
                color: DS.color.ink,
              }}
            >
              {side.t}
            </div>
            <div style={{ fontSize: 14, color: DS.color.inkSecondary, lineHeight: 1.45 }}>
              {side.d}
            </div>
          </div>
          {i === 0 && !isVertical ? (
            <div
              style={{
                ...fadeUp(enter(frame, fps, 20), 8),
                width: 120,
                alignSelf: 'center',
                textAlign: 'center',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: DS.color.inkMuted,
                lineHeight: 1.4,
              }}
            >
              Coordinación manual
            </div>
          ) : null}
        </React.Fragment>
      ))}
    </div>
  );
};
