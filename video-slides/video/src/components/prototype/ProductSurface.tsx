import React from 'react';
import { Img, staticFile } from 'remotion';
import { DS } from '../../design-system';
import { DEMO, formatCop } from '../../demo-data';
import { useLayout } from '../../layout';
import { AspectRatioMode } from '../../types';
import { IconCheck } from '../icons';

const mixWidth = (t: number, max: number) => Math.round(t * max);

const STEPS = ['Servicios', 'Mascota', 'Horario', 'Confirmar'] as const;

export const SurfaceStage: React.FC<{
  aspectRatio: AspectRatioMode;
  children: React.ReactNode;
  scale?: number;
  opacity?: number;
  translateY?: number;
  width?: string | number;
  height?: string | number;
}> = ({
  aspectRatio,
  children,
  scale = 1,
  opacity = 1,
  translateY = 0,
  width,
  height,
}) => {
  const { isVertical } = useLayout(aspectRatio);
  return (
    <div
      style={{
        width: width ?? (isVertical ? '100%' : '86%'),
        height: height ?? 'auto',
        maxWidth: isVertical ? 980 : 1180,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: 'center center',
        boxShadow: DS.shadow.rest,
      }}
    >
      {children}
    </div>
  );
};

export const ProductBar: React.FC<{
  aspectRatio: AspectRatioMode;
  context: string;
}> = ({ aspectRatio, context }) => {
  const { isVertical } = useLayout(aspectRatio);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: isVertical ? '10px 14px' : '12px 18px',
        backgroundColor: DS.color.surfaceRaised,
        borderBottom: DS.border.hairline,
        flexShrink: 0,
      }}
    >
      <Img
        src={staticFile('assets/logo.png')}
        alt=""
        style={{ height: isVertical ? 26 : 30, width: 'auto' }}
      />
      <div
        style={{
          fontFamily: DS.font.display,
          fontWeight: 700,
          fontSize: isVertical ? 13 : 15,
          color: DS.color.ink,
          letterSpacing: '-0.02em',
        }}
      >
        AgendaPets
      </div>
      <div
        style={{
          marginLeft: 'auto',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.07em',
          textTransform: 'uppercase',
          color: DS.color.brandDark,
          backgroundColor: DS.color.brandSoft,
          padding: '4px 10px',
          borderRadius: DS.radius.full,
          fontFamily: DS.font.ui,
          whiteSpace: 'nowrap',
        }}
      >
        {context}
      </div>
    </div>
  );
};

export const StepRail: React.FC<{
  aspectRatio: AspectRatioMode;
  active: number;
}> = ({ aspectRatio, active }) => {
  const { isVertical } = useLayout(aspectRatio);
  return (
    <div
      style={{
        display: 'flex',
        gap: isVertical ? 4 : 8,
        padding: isVertical ? '8px 12px' : '9px 16px',
        borderBottom: DS.border.hairline,
        backgroundColor: DS.color.brandMist,
        flexShrink: 0,
      }}
    >
      {STEPS.map((label, i) => {
        const on = i === active;
        const done = i < active;
        return (
          <div
            key={label}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: isVertical ? 'center' : 'flex-start',
              gap: 6,
              opacity: i > active ? 0.4 : 1,
              minWidth: 0,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 99,
                backgroundColor: on || done ? DS.color.brand : DS.color.occupied,
                color: on || done ? '#fff' : DS.color.occupiedText,
                fontSize: 10,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: DS.font.ui,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            {(!isVertical || on) && (
              <span
                style={{
                  fontSize: isVertical ? 11 : 12,
                  fontWeight: on ? 700 : 500,
                  color: on ? DS.color.ink : DS.color.inkSecondary,
                  fontFamily: DS.font.ui,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const BookingShell: React.FC<{
  aspectRatio: AspectRatioMode;
  bathSelected: boolean;
  cutSelected: boolean;
  continueReady?: boolean;
  confirmState?: boolean;
  rowOpacity?: [number, number];
}> = ({
  aspectRatio,
  bathSelected,
  cutSelected,
  continueReady = false,
  confirmState = false,
  rowOpacity = [1, 1],
}) => {
  const { isVertical } = useLayout(aspectRatio);
  const selectedCount = Number(bathSelected) + Number(cutSelected);

  return (
    <div
      style={{
        width: '100%',
        height: 'auto',
        backgroundColor: DS.color.surfaceRaised,
        borderRadius: isVertical ? DS.radius.md : DS.radius.lg,
        border: DS.border.hairline,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <ProductBar
        aspectRatio={aspectRatio}
        context={confirmState ? 'Confirmada' : 'Reserva'}
      />
      <StepRail aspectRatio={aspectRatio} active={confirmState ? 3 : 0} />
      <div
        style={{
          display: 'flex',
          flexDirection: isVertical ? 'column' : 'row',
          backgroundColor: DS.color.surface,
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: isVertical ? 12 : 18,
            display: 'flex',
            flexDirection: 'column',
            gap: isVertical ? 8 : 10,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: DS.color.inkMuted,
              fontFamily: DS.font.ui,
            }}
          >
            Servicios
          </div>
          <ServiceChoice
            name={DEMO.services[0].name}
            duration={DEMO.services[0].duration}
            price={DEMO.services[0].price}
            selected={bathSelected}
            opacity={rowOpacity[0]}
          />
          <ServiceChoice
            name={DEMO.services[1].name}
            duration={DEMO.services[1].duration}
            price={DEMO.services[1].price}
            selected={cutSelected}
            opacity={rowOpacity[1]}
          />
          {confirmState ? (
            <div
              style={{
                marginTop: 4,
                padding: '10px 12px',
                borderRadius: DS.radius.sm,
                backgroundColor: DS.color.brandMist,
                border: DS.border.hairline,
                fontSize: 13,
                fontFamily: DS.font.ui,
                color: DS.color.ink,
              }}
            >
              {DEMO.pet.name} · {DEMO.slot.weekday} · {DEMO.slot.timeShort}
            </div>
          ) : null}
        </div>
        <div
          style={{
            width: isVertical ? '100%' : 240,
            flexShrink: 0,
            borderLeft: isVertical ? 'none' : DS.border.hairline,
            borderTop: isVertical ? DS.border.hairline : 'none',
            padding: isVertical ? '10px 12px 12px' : 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            backgroundColor: DS.color.surfaceRaised,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: DS.color.inkMuted,
              fontFamily: DS.font.ui,
            }}
          >
            Resumen
          </div>
          {bathSelected ? (
            <SummaryLine
              label={DEMO.services[0].name}
              value={formatCop(DEMO.services[0].price)}
            />
          ) : null}
          {cutSelected ? (
            <SummaryLine
              label={DEMO.services[1].name}
              value={formatCop(DEMO.services[1].price)}
            />
          ) : null}
          {selectedCount === 0 ? (
            <div
              style={{
                fontSize: 13,
                color: DS.color.inkMuted,
                fontFamily: DS.font.ui,
              }}
            >
              Elige un servicio
            </div>
          ) : null}
          <div
            style={{
              marginTop: 4,
              paddingTop: 8,
              borderTop: DS.border.hairline,
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: DS.font.ui,
              fontSize: 14,
              fontWeight: 700,
              color: DS.color.ink,
            }}
          >
            <span>Total</span>
            <span>
              {formatCop(
                (bathSelected ? DEMO.services[0].price : 0) +
                  (cutSelected ? DEMO.services[1].price : 0),
              )}
            </span>
          </div>
          <div
            style={{
              marginTop: 4,
              height: isVertical ? 36 : 40,
              borderRadius: DS.radius.sm,
              backgroundColor: continueReady
                ? DS.color.brand
                : DS.color.occupied,
              color: continueReady ? '#fff' : DS.color.occupiedText,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: DS.font.ui,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.02em',
            }}
          >
            {confirmState ? 'Reservada' : 'Continuar'}
          </div>
        </div>
      </div>
    </div>
  );
};

const SummaryLine: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      gap: 8,
      fontSize: 12,
      fontFamily: DS.font.ui,
      color: DS.color.inkSecondary,
    }}
  >
    <span
      style={{
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
    <span style={{ fontWeight: 600, color: DS.color.ink, flexShrink: 0 }}>
      {value}
    </span>
  </div>
);

export const ServiceChoice: React.FC<{
  name: string;
  duration: string;
  price: number;
  selected: boolean;
  opacity?: number;
}> = ({ name, duration, price, selected, opacity = 1 }) => (
  <div
    style={{
      opacity,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 14px',
      borderRadius: DS.radius.md,
      backgroundColor: selected ? DS.color.brandMist : DS.color.surfaceRaised,
      border: selected ? DS.border.brand : DS.border.hairline,
    }}
  >
    <div
      style={{
        width: 20,
        height: 20,
        borderRadius: 99,
        flexShrink: 0,
        border: selected ? 'none' : DS.border.strong,
        backgroundColor: selected ? DS.color.brand : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {selected ? <IconCheck size={12} color="#fff" /> : null}
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div
        style={{
          fontFamily: DS.font.ui,
          fontWeight: 600,
          fontSize: 14,
          color: DS.color.ink,
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontSize: 12,
          color: DS.color.inkMuted,
          fontFamily: DS.font.ui,
          marginTop: 2,
        }}
      >
        {duration}
      </div>
    </div>
    <div
      style={{
        fontFamily: DS.font.ui,
        fontWeight: 700,
        fontSize: 14,
        color: DS.color.ink,
        flexShrink: 0,
      }}
    >
      {formatCop(price)}
    </div>
  </div>
);

export const AdminShell: React.FC<{
  aspectRatio: AspectRatioMode;
  focused: boolean;
  editing: boolean;
  saved: boolean;
  editorOpacity: number;
}> = ({ aspectRatio, focused, editing, saved, editorOpacity }) => {
  const { isVertical } = useLayout(aspectRatio);

  return (
    <div
      style={{
        width: '100%',
        height: 'auto',
        backgroundColor: DS.color.surfaceRaised,
        borderRadius: isVertical ? DS.radius.md : DS.radius.lg,
        border: DS.border.hairline,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <ProductBar aspectRatio={aspectRatio} context="Administración" />
      <div
        style={{
          display: 'flex',
          flexDirection: isVertical ? 'column' : 'row',
          alignItems: 'flex-start',
          backgroundColor: DS.color.surface,
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: isVertical ? 12 : 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: DS.color.inkMuted,
              fontFamily: DS.font.ui,
            }}
          >
            Mis servicios
          </div>
          {DEMO.services.map((service, i) => {
            const isBath = i === 0;
            const active = isBath && focused;
            return (
              <div
                key={service.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: DS.radius.md,
                  backgroundColor: active
                    ? DS.color.brandMist
                    : DS.color.surfaceRaised,
                  border: active ? DS.border.brand : DS.border.hairline,
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: DS.font.ui,
                      fontWeight: 600,
                      fontSize: 14,
                      color: DS.color.ink,
                    }}
                  >
                    {service.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: DS.color.inkMuted,
                      fontFamily: DS.font.ui,
                      marginTop: 2,
                    }}
                  >
                    {service.duration}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: DS.font.ui,
                    fontWeight: 700,
                    fontSize: 14,
                    color: DS.color.ink,
                  }}
                >
                  {formatCop(service.price)}
                </div>
                {isBath && saved ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      color: DS.color.brandDark,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      fontFamily: DS.font.ui,
                      flexShrink: 0,
                    }}
                  >
                    <IconCheck size={14} color={DS.color.brandDark} />
                    Guardado
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <div
          style={{
            width: isVertical ? '100%' : mixWidth(editorOpacity, 280),
            maxHeight: isVertical ? mixWidth(editorOpacity, 300) : undefined,
            flexShrink: 0,
            overflow: 'hidden',
            borderLeft:
              isVertical || editorOpacity < 0.08 ? 'none' : DS.border.hairline,
            borderTop:
              isVertical && editorOpacity >= 0.08 ? DS.border.hairline : 'none',
            padding:
              editorOpacity < 0.08
                ? 0
                : isVertical
                  ? '12px 14px 14px'
                  : 18,
            backgroundColor: DS.color.surfaceRaised,
            opacity: editorOpacity,
            transform: isVertical
              ? `translateY(${(1 - editorOpacity) * 12}px)`
              : `translateX(${(1 - editorOpacity) * 18}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: DS.color.inkMuted,
              fontFamily: DS.font.ui,
            }}
          >
            Editar servicio
          </div>
          <EditorField label="Nombre" value={DEMO.services[0].name} />
          <EditorField
            label="Duración"
            value={DEMO.services[0].duration}
            focused={editing && !saved}
          />
          <EditorField
            label="Precio"
            value={formatCop(DEMO.services[0].price)}
            focused={editing && !saved}
          />
          <div
            style={{
              marginTop: 4,
              height: 36,
              borderRadius: DS.radius.sm,
              backgroundColor: saved ? DS.color.brandDeep : DS.color.brand,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              fontFamily: DS.font.ui,
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {saved ? (
              <>
                <IconCheck size={14} color="#fff" />
                Guardado
              </>
            ) : (
              'Guardar'
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const EditorField: React.FC<{
  label: string;
  value: string;
  focused?: boolean;
}> = ({ label, value, focused }) => (
  <div>
    <div
      style={{
        fontSize: 11,
        fontWeight: 600,
        color: DS.color.inkMuted,
        fontFamily: DS.font.ui,
        marginBottom: 4,
      }}
    >
      {label}
    </div>
    <div
      style={{
        padding: '8px 10px',
        borderRadius: DS.radius.xs,
        border: focused ? DS.border.brand : DS.border.hairline,
        backgroundColor: DS.color.surface,
        fontFamily: DS.font.ui,
        fontSize: 13,
        color: DS.color.ink,
      }}
    >
      {value}
    </div>
  </div>
);
