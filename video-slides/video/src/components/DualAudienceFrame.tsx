import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { THEME } from '../styles/theme';
import { AspectRatioMode } from '../types';

interface DualAudienceFrameProps {
  mode: 'conflict' | 'value';
  aspectRatio: AspectRatioMode;
}

export const DualAudienceFrame: React.FC<DualAudienceFrameProps> = ({
  mode,
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isVertical = aspectRatio === '9:16';

  const leftSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const rightSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const isConflict = mode === 'conflict';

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
      {/* Category / Context Pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: isConflict
            ? 'rgba(217, 139, 123, 0.18)'
            : THEME.colors.sageLight,
          color: isConflict ? '#B24531' : THEME.colors.sageDark,
          padding: isVertical ? '8px 18px' : '10px 22px',
          borderRadius: THEME.borderRadius.full,
          fontSize: isVertical ? '20px' : '16px',
          fontWeight: 700,
          fontFamily: THEME.fonts.body,
          marginBottom: isVertical ? '24px' : '20px',
          border: `1px solid ${
            isConflict
              ? 'rgba(217, 139, 123, 0.35)'
              : 'rgba(124, 154, 74, 0.35)'
          }`,
        }}
      >
        <span>{isConflict ? '⚡' : '✨'}</span>
        <span>
          {isConflict
            ? 'DOS NECESIDADES · UN MISMO PROBLEMA'
            : 'VALOR COMPROBADO PARA AMBAS PARTES'}
        </span>
      </div>

      {/* Main Headline */}
      <div
        style={{
          fontFamily: THEME.fonts.heading,
          fontSize: isVertical ? '36px' : '40px',
          fontWeight: 800,
          color: THEME.colors.ink,
          textAlign: 'center',
          lineHeight: 1.25,
          marginBottom: isVertical ? '28px' : '36px',
          maxWidth: '850px',
        }}
      >
        {isConflict
          ? 'El cliente espera claridad. El peluquero necesita concentrarse en cuidar animales.'
          : 'Para el cliente, menos espera. Para la peluquería, menos coordinación manual.'}
      </div>

      {/* Dual Split Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isVertical ? '1fr' : '1fr 1fr',
          gap: isVertical ? '20px' : '32px',
          width: '100%',
        }}
      >
        {/* Left Side: El Dueño de Mascota */}
        <div
          style={{
            transform: `translateY(${interpolate(
              leftSpring,
              [0, 1],
              [35, 0]
            )}px) scale(${Math.max(0, leftSpring)})`,
            backgroundColor: THEME.colors.white,
            padding: isVertical ? '28px 22px' : '36px 32px',
            borderRadius: THEME.borderRadius.lg,
            border: `1px solid ${
              isConflict ? 'rgba(217, 139, 123, 0.25)' : THEME.colors.sageLight
            }`,
            boxShadow: '0 16px 40px rgba(43, 43, 43, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: '36px' }}>🐕</span>
            <span
              style={{
                backgroundColor: THEME.colors.sand,
                color: THEME.colors.ink,
                fontSize: '13px',
                fontWeight: 700,
                padding: '4px 12px',
                borderRadius: THEME.borderRadius.full,
              }}
            >
              CLIENTE (B2C)
            </span>
          </div>

          <div
            style={{
              fontFamily: THEME.fonts.heading,
              fontSize: isVertical ? '26px' : '24px',
              fontWeight: 700,
              color: THEME.colors.ink,
            }}
          >
            {isConflict ? 'Falta de certeza y espera' : 'Autonomía y claridad total'}
          </div>

          <div
            style={{
              fontSize: isVertical ? '19px' : '16px',
              color: THEME.colors.inkMuted,
              lineHeight: 1.5,
            }}
          >
            {isConflict
              ? 'No sabe el precio exacto, la duración del servicio ni si habrá un turno disponible para el día que necesita.'
              : 'Elige servicios en COP, agenda su turno exacto en segundos y autogestiona su cita desde cualquier navegador.'}
          </div>

          <div
            style={{
              marginTop: '8px',
              padding: '12px 16px',
              backgroundColor: isConflict ? '#FFF3F0' : THEME.colors.sageLight,
              borderRadius: THEME.borderRadius.sm,
              fontSize: isVertical ? '17px' : '14px',
              fontWeight: 600,
              color: isConflict ? '#B24531' : THEME.colors.sageDark,
            }}
          >
            {isConflict
              ? '❌ "¿Tienen espacio hoy? ¿Cuánto me cuesta el corte?"'
              : '✅ Reserva instantánea sin esperar que le contesten el chat'}
          </div>
        </div>

        {/* Right Side: El Negocio de Grooming */}
        <div
          style={{
            transform: `translateY(${interpolate(
              rightSpring,
              [0, 1],
              [35, 0]
            )}px) scale(${Math.max(0, rightSpring)})`,
            backgroundColor: THEME.colors.white,
            padding: isVertical ? '28px 22px' : '36px 32px',
            borderRadius: THEME.borderRadius.lg,
            border: `1px solid ${
              isConflict ? 'rgba(217, 139, 123, 0.25)' : THEME.colors.sageLight
            }`,
            boxShadow: '0 16px 40px rgba(43, 43, 43, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: '36px' }}>✂️</span>
            <span
              style={{
                backgroundColor: THEME.colors.sand,
                color: THEME.colors.ink,
                fontSize: '13px',
                fontWeight: 700,
                padding: '4px 12px',
                borderRadius: THEME.borderRadius.full,
              }}
            >
              PELUQUERÍA (B2B)
            </span>
          </div>

          <div
            style={{
              fontFamily: THEME.fonts.heading,
              fontSize: isVertical ? '26px' : '24px',
              fontWeight: 700,
              color: THEME.colors.ink,
            }}
          >
            {isConflict ? 'Interrupción constante' : 'Agenda ordenada y control'}
          </div>

          <div
            style={{
              fontSize: isVertical ? '19px' : '16px',
              color: THEME.colors.inkMuted,
              lineHeight: 1.5,
            }}
          >
            {isConflict
              ? 'Tiene las manos mojadas con champú o usando tijeras. Cada mensaje no respondido es una reserva perdida o un cliente molesto.'
              : 'Mantiene sus servicios y precios actualizados en su panel admin y recibe citas ordenadas sin interrumpir el cuidado animal.'}
          </div>

          <div
            style={{
              marginTop: '8px',
              padding: '12px 16px',
              backgroundColor: isConflict ? '#FFF3F0' : THEME.colors.sageLight,
              borderRadius: THEME.borderRadius.sm,
              fontSize: isVertical ? '17px' : '14px',
              fontWeight: 600,
              color: isConflict ? '#B24531' : THEME.colors.sageDark,
            }}
          >
            {isConflict
              ? '❌ 30 minutos perdidos al día contestando las mismas 5 preguntas'
              : '✅ Ficha de mascota lista, notas especiales y catálogo actualizado'}
          </div>
        </div>
      </div>
    </div>
  );
};
