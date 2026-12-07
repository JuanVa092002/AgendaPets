import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { THEME } from '../styles/theme';
import { AspectRatioMode } from '../types';

interface ProblemFrameProps {
  aspectRatio: AspectRatioMode;
}

export const ProblemFrame: React.FC<ProblemFrameProps> = ({ aspectRatio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isVertical = aspectRatio === '9:16';

  const card1Spring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const card2Spring = spring({
    frame: frame - 35,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const card3Spring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Micro vibration for incoming call / alert
  const ringShake =
    frame > 30 && frame < 180 ? Math.sin(frame * 1.2) * 3 : 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: isVertical ? '95%' : '1100px',
        margin: '0 auto',
      }}
    >
      {/* Problem Tag */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'rgba(217, 139, 123, 0.18)',
          color: '#B24531',
          padding: isVertical ? '8px 18px' : '10px 22px',
          borderRadius: THEME.borderRadius.full,
          fontSize: isVertical ? '20px' : '16px',
          fontWeight: 700,
          fontFamily: THEME.fonts.body,
          marginBottom: isVertical ? '28px' : '20px',
          border: '1px solid rgba(217, 139, 123, 0.35)',
        }}
      >
        <span>⚠️</span>
        <span>EL CUELLO DE BOTELLA OPERATIVO</span>
      </div>

      {/* Main Headline */}
      <div
        style={{
          fontFamily: THEME.fonts.heading,
          fontSize: isVertical ? '38px' : '42px',
          fontWeight: 800,
          color: THEME.colors.ink,
          textAlign: 'center',
          lineHeight: 1.25,
          marginBottom: isVertical ? '32px' : '36px',
          maxWidth: '850px',
        }}
      >
        ¿Tu peluquería todavía coordina citas por llamadas y mensajes manuales?
      </div>

      {/* Visual Crisis Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isVertical ? '1fr' : 'repeat(3, 1fr)',
          gap: isVertical ? '18px' : '24px',
          width: '100%',
        }}
      >
        {/* Card 1: Mensajes pendientes */}
        <div
          style={{
            transform: `translateY(${interpolate(
              card1Spring,
              [0, 1],
              [40, 0]
            )}px) scale(${Math.max(0, card1Spring)})`,
            backgroundColor: THEME.colors.white,
            padding: isVertical ? '24px 20px' : '28px 24px',
            borderRadius: THEME.borderRadius.lg,
            border: `1px solid ${THEME.colors.border}`,
            boxShadow: '0 12px 32px rgba(43, 43, 43, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              backgroundColor: '#FFE4E0',
              color: '#C83B24',
              fontSize: '13px',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: THEME.borderRadius.full,
            }}
          >
            12 chats sin leer
          </div>
          <div style={{ fontSize: '32px' }}>💬</div>
          <div
            style={{
              fontFamily: THEME.fonts.heading,
              fontSize: isVertical ? '24px' : '20px',
              fontWeight: 700,
              color: THEME.colors.ink,
            }}
          >
            Mensajes pendientes
          </div>
          <div
            style={{
              fontSize: isVertical ? '18px' : '15px',
              color: THEME.colors.inkMuted,
              lineHeight: 1.45,
            }}
          >
            Clientes esperando respuesta mientras atiendes a una mascota en la mesa de baño.
          </div>
        </div>

        {/* Card 2: Horarios inciertos */}
        <div
          style={{
            transform: `translateY(${interpolate(
              card2Spring,
              [0, 1],
              [40, 0]
            )}px) scale(${Math.max(0, card2Spring)}) translateX(${ringShake}px)`,
            backgroundColor: THEME.colors.white,
            padding: isVertical ? '24px 20px' : '28px 24px',
            borderRadius: THEME.borderRadius.lg,
            border: `1.5px solid ${ringShake !== 0 ? '#E88B77' : THEME.colors.border}`,
            boxShadow: '0 12px 32px rgba(43, 43, 43, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              backgroundColor: '#FFF1D6',
              color: '#9C6400',
              fontSize: '13px',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: THEME.borderRadius.full,
            }}
          >
            Llamada entrante
          </div>
          <div style={{ fontSize: '32px' }}>📞</div>
          <div
            style={{
              fontFamily: THEME.fonts.heading,
              fontSize: isVertical ? '24px' : '20px',
              fontWeight: 700,
              color: THEME.colors.ink,
            }}
          >
            Horarios inciertos
          </div>
          <div
            style={{
              fontSize: isVertical ? '18px' : '15px',
              color: THEME.colors.inkMuted,
              lineHeight: 1.45,
            }}
          >
            Preguntas repetidas sobre precios y turnos libres interrumpen el trabajo con tijeras.
          </div>
        </div>

        {/* Card 3: Agenda difícil de coordinar */}
        <div
          style={{
            transform: `translateY(${interpolate(
              card3Spring,
              [0, 1],
              [40, 0]
            )}px) scale(${Math.max(0, card3Spring)})`,
            backgroundColor: THEME.colors.white,
            padding: isVertical ? '24px 20px' : '28px 24px',
            borderRadius: THEME.borderRadius.lg,
            border: `1px solid ${THEME.colors.border}`,
            boxShadow: '0 12px 32px rgba(43, 43, 43, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              backgroundColor: '#F0F0F0',
              color: '#555555',
              fontSize: '13px',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: THEME.borderRadius.full,
            }}
          >
            Cruces de citas
          </div>
          <div style={{ fontSize: '32px' }}>📓</div>
          <div
            style={{
              fontFamily: THEME.fonts.heading,
              fontSize: isVertical ? '24px' : '20px',
              fontWeight: 700,
              color: THEME.colors.ink,
            }}
          >
            Agenda difícil de coordinar
          </div>
          <div
            style={{
              fontSize: isVertical ? '18px' : '15px',
              color: THEME.colors.inkMuted,
              lineHeight: 1.45,
            }}
          >
            Cuadernos tachados, citas superpuestas y cancelaciones de último minuto sin registro.
          </div>
        </div>
      </div>
    </div>
  );
};
