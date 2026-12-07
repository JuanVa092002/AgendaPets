import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { THEME } from '../styles/theme';
import { AspectRatioMode } from '../types';

interface VisionCardProps {
  aspectRatio: AspectRatioMode;
}

export const VisionCard: React.FC<VisionCardProps> = ({ aspectRatio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isVertical = aspectRatio === '9:16';

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const futureSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 12, stiffness: 90 },
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: isVertical ? '95%' : '1050px',
        margin: '0 auto',
      }}
    >
      {/* Wedge Pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: THEME.colors.sageLight,
          color: THEME.colors.sageDark,
          padding: isVertical ? '8px 18px' : '10px 22px',
          borderRadius: THEME.borderRadius.full,
          fontSize: isVertical ? '20px' : '16px',
          fontWeight: 700,
          fontFamily: THEME.fonts.body,
          marginBottom: isVertical ? '24px' : '20px',
          border: '1px solid rgba(124, 154, 74, 0.35)',
        }}
      >
        <span>🎯</span>
        <span>ENFOQUE VERTICAL · EL PRIMER PASO</span>
      </div>

      {/* Main Wedge Card */}
      <div
        style={{
          transform: `scale(${cardSpring})`,
          backgroundColor: THEME.colors.white,
          borderRadius: THEME.borderRadius.lg,
          border: `1px solid ${THEME.colors.border}`,
          boxShadow: '0 16px 48px rgba(43, 43, 43, 0.09)',
          padding: isVertical ? '32px 24px' : '36px 44px',
          textAlign: 'center',
          width: '100%',
          marginBottom: isVertical ? '24px' : '28px',
        }}
      >
        <div
          style={{
            fontFamily: THEME.fonts.heading,
            fontSize: isVertical ? '30px' : '32px',
            fontWeight: 800,
            color: THEME.colors.ink,
            marginBottom: '12px',
          }}
        >
          Diseñado para peluquerías pequeñas.
        </div>
        <div
          style={{
            fontSize: isVertical ? '18px' : '17px',
            color: THEME.colors.inkMuted,
            lineHeight: 1.5,
            maxWidth: '780px',
            margin: '0 auto',
          }}
        >
          AgendaPets empieza resolviendo un problema concreto y desatendido: hacer simple, ordenada y rápida la reserva en el negocio de grooming sin sobrecargar al equipo.
        </div>
      </div>

      {/* Vision & Expansion Section */}
      <div
        style={{
          transform: `scale(${Math.max(0, futureSpring)})`,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Próximamente Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#FFF4E6',
            color: '#B26200',
            padding: '6px 16px',
            borderRadius: THEME.borderRadius.full,
            fontSize: '13px',
            fontWeight: 800,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginBottom: '16px',
            border: '1px solid #FFE0B2',
          }}
        >
          <span>🚀</span>
          <span>HOJA DE RUTA · PRÓXIMAMENTE</span>
        </div>

        {/* 3 Vision Features */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isVertical ? '1fr' : 'repeat(3, 1fr)',
            gap: isVertical ? '12px' : '18px',
            width: '100%',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.75)',
              padding: isVertical ? '16px 14px' : '18px 16px',
              borderRadius: THEME.borderRadius.md,
              border: '1px dashed rgba(43, 43, 43, 0.18)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span style={{ fontSize: '24px' }}>🔔</span>
            <div style={{ textAlign: 'left' }}>
              <div
                style={{
                  fontSize: isVertical ? '16px' : '15px',
                  fontWeight: 700,
                  color: THEME.colors.ink,
                }}
              >
                Recordatorios de cita
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: THEME.colors.inkMuted,
                }}
              >
                Notificaciones antes de cada turno
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.75)',
              padding: isVertical ? '16px 14px' : '18px 16px',
              borderRadius: THEME.borderRadius.md,
              border: '1px dashed rgba(43, 43, 43, 0.18)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span style={{ fontSize: '24px' }}>💳</span>
            <div style={{ textAlign: 'left' }}>
              <div
                style={{
                  fontSize: isVertical ? '16px' : '15px',
                  fontWeight: 700,
                  color: THEME.colors.ink,
                }}
              >
                Pagos digitales
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: THEME.colors.inkMuted,
                }}
              >
                Cobro de anticipos opcionales
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.75)',
              padding: isVertical ? '16px 14px' : '18px 16px',
              borderRadius: THEME.borderRadius.md,
              border: '1px dashed rgba(43, 43, 43, 0.18)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span style={{ fontSize: '24px' }}>📋</span>
            <div style={{ textAlign: 'left' }}>
              <div
                style={{
                  fontSize: isVertical ? '16px' : '15px',
                  fontWeight: 700,
                  color: THEME.colors.ink,
                }}
              >
                Historial de cuidado
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: THEME.colors.inkMuted,
                }}
              >
                Notas y fotos de cada sesión
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
