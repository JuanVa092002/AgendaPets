import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { THEME } from '../styles/theme';
import { AspectRatioMode } from '../types';

interface AdminMockupProps {
  aspectRatio: AspectRatioMode;
}

export const AdminMockup: React.FC<AdminMockupProps> = ({ aspectRatio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isVertical = aspectRatio === '9:16';

  // Smooth entrance
  const frameSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  // Highlight badge 1: Editor de servicios
  const badge1Spring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // Highlight badge 2: Visibilidad inmediata
  const badge2Spring = spring({
    frame: frame - 120,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  return (
    <div
      style={{
        width: '100%',
        maxWidth: isVertical ? '100%' : '1240px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        transform: `scale(${frameSpring})`,
      }}
    >
      {/* Header Tag */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: THEME.colors.sageLight,
          color: THEME.colors.sageDark,
          padding: isVertical ? '6px 16px' : '8px 20px',
          borderRadius: THEME.borderRadius.full,
          fontSize: isVertical ? '18px' : '15px',
          fontWeight: 700,
          fontFamily: THEME.fonts.body,
          marginBottom: isVertical ? '14px' : '16px',
          border: '1px solid rgba(124, 154, 74, 0.35)',
        }}
      >
        <span>🛠️</span>
        <span>PANEL ADMINISTRATIVO EN VIVO · MIS SERVICIOS</span>
      </div>

      {/* Browser Mockup Window */}
      <div
        style={{
          width: '100%',
          backgroundColor: THEME.colors.white,
          borderRadius: THEME.borderRadius.lg,
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(43, 43, 43, 0.16)',
          border: `1px solid ${THEME.colors.border}`,
          position: 'relative',
        }}
      >
        {/* Browser Top Navigation Bar */}
        <div
          style={{
            height: isVertical ? '42px' : '48px',
            backgroundColor: '#FAF8F5',
            borderBottom: `1px solid ${THEME.colors.border}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: '12px',
          }}
        >
          {/* Traffic light dots */}
          <div style={{ display: 'flex', gap: '6px' }}>
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#FF5F56',
              }}
            />
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#FFBD2E',
              }}
            />
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#27C93F',
              }}
            />
          </div>

          {/* URL bar */}
          <div
            style={{
              flex: 1,
              maxWidth: isVertical ? '85%' : '600px',
              margin: '0 auto',
              backgroundColor: THEME.colors.white,
              borderRadius: THEME.borderRadius.full,
              padding: isVertical ? '4px 12px' : '6px 16px',
              fontSize: isVertical ? '12px' : '13px',
              color: THEME.colors.inkMuted,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              border: `1px solid ${THEME.colors.border}`,
              fontFamily: 'monospace',
            }}
          >
            <span style={{ color: THEME.colors.sageDark, fontWeight: 700 }}>
              🔒
            </span>
            <span>agendapets.web.app/VAdmin/mis-servicios.html</span>
          </div>
        </div>

        {/* Browser Screen Content */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: isVertical ? '540px' : '580px',
            overflow: 'hidden',
            backgroundColor: THEME.colors.sandLight,
          }}
        >
          <img
            src={staticFile('screenshots/admin_mis_servicios.png')}
            alt="Admin Mis Servicios AgendaPets"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: isVertical ? 'center 12%' : 'center top',
              transform: `scale(${interpolate(frame, [0, 360], [1, 1.04])})`,
              transformOrigin: 'top center',
            }}
          />

          {/* Floating Highlight 1: Edición y Precios */}
          <div
            style={{
              transform: `scale(${Math.max(0, badge1Spring)})`,
              position: 'absolute',
              top: isVertical ? '14%' : '20%',
              left: isVertical ? '5%' : '8%',
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              backdropFilter: 'blur(10px)',
              padding: isVertical ? '12px 16px' : '16px 20px',
              borderRadius: THEME.borderRadius.md,
              border: `2px solid ${THEME.colors.sage}`,
              boxShadow: '0 12px 30px rgba(124, 154, 74, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              maxWidth: isVertical ? '260px' : '320px',
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: THEME.colors.sageDark,
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
              }}
            >
              Control en Tiempo Real
            </div>
            <div
              style={{
                fontSize: isVertical ? '15px' : '17px',
                fontWeight: 700,
                color: THEME.colors.ink,
              }}
            >
              Edita precio, duración y descripción
            </div>
            <div
              style={{
                fontSize: isVertical ? '12px' : '13px',
                color: THEME.colors.inkMuted,
              }}
            >
              Los cambios se publican al instante para todos los clientes sin tocar código.
            </div>
          </div>

          {/* Floating Highlight 2: Ocultar / Mostrar Servicios */}
          <div
            style={{
              transform: `scale(${Math.max(0, badge2Spring)})`,
              position: 'absolute',
              bottom: isVertical ? '12%' : '16%',
              right: isVertical ? '5%' : '8%',
              backgroundColor: 'rgba(43, 43, 43, 0.92)',
              color: THEME.colors.white,
              backdropFilter: 'blur(10px)',
              padding: isVertical ? '12px 16px' : '16px 20px',
              borderRadius: THEME.borderRadius.md,
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              maxWidth: isVertical ? '260px' : '320px',
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#8AE076',
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
              }}
            >
              Visibilidad Flexible
            </div>
            <div
              style={{
                fontSize: isVertical ? '15px' : '17px',
                fontWeight: 700,
              }}
            >
              Activa u oculta con un clic
            </div>
            <div
              style={{
                fontSize: isVertical ? '12px' : '13px',
                color: '#DDDDDD',
              }}
            >
              Si un servicio no está disponible temporalmente, ocúltalo sin eliminarlo.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
