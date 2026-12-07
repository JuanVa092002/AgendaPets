import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { DS } from '../../design-system';
import { DEMO, formatCop } from '../../demo-data';
import { enter, fadeUp } from '../../motion';
import { useLayout } from '../../layout';
import { AspectRatioMode } from '../../types';

export const ValueSplit: React.FC<{ aspectRatio: AspectRatioMode }> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isVertical } = useLayout(aspectRatio);

  const thread = interpolate(frame, [20, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: isVertical ? 'column' : 'row',
        alignItems: 'stretch',
        gap: isVertical ? 14 : 0,
        position: 'relative',
      }}
    >
      <Panel
        appear={enter(frame, fps, 6)}
        kicker="Cliente"
        title="Menos espera"
        detail={`${DEMO.pet.name} · ${DEMO.slot.time}`}
      />
      {!isVertical && (
        <div
          style={{
            width: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              height: 2,
              width: `${thread * 100}%`,
              backgroundColor: DS.color.brand,
              borderRadius: 99,
            }}
          />
        </div>
      )}
      <Panel
        appear={enter(frame, fps, 18)}
        kicker="Peluquería"
        title="Menos coordinación manual"
        detail={`${formatCop(DEMO.total)} · ${DEMO.totalDuration}`}
      />
    </div>
  );
};

const Panel: React.FC<{
  appear: number;
  kicker: string;
  title: string;
  detail: string;
}> = ({ appear, kicker, title, detail }) => (
  <div
    style={{
      ...fadeUp(appear, 10),
      flex: 1,
      backgroundColor: DS.color.surfaceRaised,
      borderRadius: DS.radius.lg,
      border: DS.border.hairline,
      padding: 24,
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
      {kicker}
    </div>
    <div
      style={{
        fontFamily: DS.font.display,
        fontWeight: 700,
        fontSize: 26,
        color: DS.color.ink,
        letterSpacing: '-0.02em',
      }}
    >
      {title}
    </div>
    <div style={{ fontSize: 14, color: DS.color.inkSecondary }}>{detail}</div>
  </div>
);

export const VisionSystem: React.FC<{ aspectRatio: AspectRatioMode }> = ({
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
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 18,
      }}
    >
      <div
        style={{
          ...fadeUp(enter(frame, fps, 4), 10),
          fontFamily: DS.font.display,
          fontWeight: 700,
          fontSize: isVertical ? 22 : 26,
          color: DS.color.ink,
          maxWidth: isVertical ? '100%' : '70%',
          letterSpacing: '-0.02em',
        }}
      >
        Un sistema para peluquerías pequeñas.
      </div>
      <div
        style={{
          ...fadeUp(enter(frame, fps, 16), 10),
          display: 'grid',
          gridTemplateColumns: isVertical ? '1fr' : '1.4fr 0.8fr',
          gap: 14,
        }}
      >
        <div
          style={{
            backgroundColor: DS.color.surfaceRaised,
            borderRadius: DS.radius.lg,
            border: DS.border.hairline,
            padding: 18,
            minHeight: isVertical ? 180 : 220,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: DS.color.inkMuted,
              marginBottom: 12,
            }}
          >
            Operación de hoy
          </div>
          {['10:00  Firulais · Baño + Corte', '12:00  Cupo libre', '16:30  Cupo libre'].map(
            (row) => (
              <div
                key={row}
                style={{
                  padding: '10px 0',
                  borderTop: DS.border.hairline,
                  fontSize: 14,
                  fontFamily: DS.font.ui,
                  color: DS.color.ink,
                }}
              >
                {row}
              </div>
            ),
          )}
        </div>
        <div
          style={{
            backgroundColor: DS.color.brandMist,
            borderRadius: DS.radius.lg,
            border: '1px dashed rgba(91,117,52,0.35)',
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            justifyContent: 'center',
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
            Próximamente
          </div>
          {['Recordatorios', 'Pagos', 'Historial'].map((item) => (
            <div
              key={item}
              style={{
                fontSize: 15,
                fontFamily: DS.font.ui,
                color: DS.color.inkSecondary,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ClosingMark: React.FC<{ aspectRatio: AspectRatioMode }> = ({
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
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
      }}
    >
      <Img
        src={staticFile('assets/logo.png')}
        alt="AgendaPets"
        style={{
          ...fadeUp(enter(frame, fps, 2), 8),
          height: isVertical ? 84 : 80,
          width: 'auto',
        }}
      />
      <div
        style={{
          ...fadeUp(enter(frame, fps, 10), 10),
          fontFamily: DS.font.display,
          fontWeight: 700,
          fontSize: isVertical ? 22 : 26,
          color: DS.color.ink,
          textAlign: 'center',
          letterSpacing: '-0.02em',
        }}
      >
        AgendaPets
      </div>
      <div
        style={{
          ...fadeUp(enter(frame, fps, 18), 8),
          width: isVertical ? '78%' : '52%',
          height: isVertical ? 120 : 140,
          borderRadius: DS.radius.lg,
          border: DS.border.hairline,
          backgroundColor: DS.color.surfaceRaised,
          overflow: 'hidden',
          opacity: 0.9,
        }}
      >
        <div
          style={{
            height: 28,
            backgroundColor: DS.color.brandMist,
            borderBottom: DS.border.hairline,
          }}
        />
        <div
          style={{
            padding: 14,
            fontSize: 12,
            color: DS.color.inkMuted,
            fontFamily: DS.font.ui,
          }}
        >
          Reserva · {DEMO.pet.name} · {DEMO.slot.time}
        </div>
      </div>
    </div>
  );
};
