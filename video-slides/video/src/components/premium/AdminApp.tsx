import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { DS } from '../../design-system';
import { DEMO, formatCop } from '../../demo-data';
import { enter, fadeUp } from '../../motion';
import { ProductChrome } from './ProductChrome';
import { AspectRatioMode } from '../../types';
import { useLayout } from '../../layout';
import { IconCheck } from '../icons';

interface AdminAppProps {
  aspectRatio: AspectRatioMode;
}

export const AdminApp: React.FC<AdminAppProps> = ({ aspectRatio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isVertical } = useLayout(aspectRatio);
  const beat2 = frame >= 120;
  const selected = beat2;
  const saved = interpolate(frame, [170, 200], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const rows = DEMO.services;

  return (
    <ProductChrome aspectRatio={aspectRatio} path="/VAdmin/mis-servicios.html">
      <div style={{ display: 'flex', height: '100%', minHeight: 0 }}>
        {!isVertical && (
          <div
            style={{
              width: 168,
              backgroundColor: DS.color.brandMist,
              borderRight: DS.border.hairline,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div
              style={{
                fontFamily: DS.font.display,
                fontWeight: 700,
                fontSize: 14,
                color: DS.color.ink,
                marginBottom: 12,
              }}
            >
              Panel
            </div>
            {['Mis servicios', 'Citas'].map((item, i) => (
              <div
                key={item}
                style={{
                  padding: '8px 10px',
                  borderRadius: DS.radius.sm,
                  backgroundColor: i === 0 ? DS.color.surfaceRaised : 'transparent',
                  fontSize: 13,
                  fontWeight: i === 0 ? 700 : 500,
                  color: i === 0 ? DS.color.ink : DS.color.inkSecondary,
                  fontFamily: DS.font.ui,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: isVertical ? 14 : 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: DS.font.display,
                fontWeight: 700,
                fontSize: isVertical ? 18 : 20,
                color: DS.color.ink,
              }}
            >
              Mis servicios
            </div>
            <div style={{ fontSize: 13, color: DS.color.inkSecondary, marginTop: 4 }}>
              Catálogo, duración y precios en COP
            </div>
          </div>

          <div
            style={{
              ...fadeUp(enter(frame, fps, 6), 8),
              border: DS.border.hairline,
              borderRadius: DS.radius.md,
              overflow: 'hidden',
              backgroundColor: DS.color.surfaceRaised,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isVertical ? '1.4fr 0.8fr 0.8fr' : '1.6fr 0.7fr 0.7fr 0.6fr',
                padding: '8px 14px',
                backgroundColor: DS.color.brandMist,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: DS.color.inkMuted,
                fontFamily: DS.font.ui,
              }}
            >
              <span>Servicio</span>
              <span>Duración</span>
              <span>Precio</span>
              {!isVertical && <span>Estado</span>}
            </div>
            {rows.map((row, i) => {
              const on = selected && i === 0;
              return (
                <div
                  key={row.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isVertical
                      ? '1.4fr 0.8fr 0.8fr'
                      : '1.6fr 0.7fr 0.7fr 0.6fr',
                    padding: '12px 14px',
                    borderTop: DS.border.hairline,
                    backgroundColor: on ? DS.color.brandMist : 'transparent',
                    boxShadow: on ? `inset 3px 0 0 ${DS.color.brand}` : 'none',
                    fontFamily: DS.font.ui,
                    fontSize: 14,
                    color: DS.color.ink,
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{row.name}</span>
                  <span style={{ color: DS.color.inkSecondary }}>{row.duration}</span>
                  <span style={{ fontWeight: 700 }}>{formatCop(row.price)}</span>
                  {!isVertical && (
                    <span style={{ color: DS.color.brandDark, fontSize: 12, fontWeight: 700 }}>
                      Visible
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {beat2 && (
            <div
              style={{
                ...fadeUp(enter(frame, fps, 122), 8),
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: 14,
                borderRadius: DS.radius.md,
                border: DS.border.hairline,
                backgroundColor: DS.color.surfaceRaised,
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: DS.color.inkMuted,
                  }}
                >
                  Editar precio
                </div>
                <div
                  style={{
                    marginTop: 8,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 12px',
                    borderRadius: DS.radius.sm,
                    border: DS.border.brand,
                    boxShadow: DS.shadow.focus,
                    fontFamily: DS.font.ui,
                    fontWeight: 700,
                    fontSize: 16,
                    color: DS.color.ink,
                  }}
                >
                  {formatCop(DEMO.services[0].price)}
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  opacity: saved,
                  color: DS.color.brandDark,
                  fontWeight: 700,
                  fontSize: 13,
                  fontFamily: DS.font.ui,
                }}
              >
                <IconCheck size={16} />
                Guardado
              </div>
            </div>
          )}
        </div>
      </div>
    </ProductChrome>
  );
};
