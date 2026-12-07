import React from 'react';
import { Img, staticFile } from 'remotion';
import { T } from '../design/tokens';
import { mix, writeChars } from '../design/easing';
import { DEMO, formatCop } from '../demo-data';

const ANON = '¿Tienen un cupo esta tarde?';
const PREF = 'Esta tarde';
const BOOKING = `${DEMO.pet.name} · Baño + Corte`;

export const GroundPlane: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      position: 'absolute',
      left: '8%',
      right: '8%',
      bottom: '10%',
      height: '38%',
      borderRadius: '50%',
      backgroundColor: T.color.ivoryDeep,
      opacity,
      pointerEvents: 'none',
    }}
  />
);

export const BrandMark: React.FC<{
  receded: number;
  vertical: boolean;
}> = ({ receded, vertical }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      opacity: mix(receded, 1, 0.55),
      transform: `scale(${mix(receded, 1, 0.82)}) translateY(${mix(receded, 0, -6)}px)`,
      transformOrigin: 'center top',
      zIndex: 1,
    }}
  >
    <Img
      src={staticFile('assets/logo.png')}
      alt=""
      style={{ height: vertical ? 48 : 44, width: 'auto' }}
    />
    <div
      style={{
        fontFamily: T.font.display,
        fontWeight: 700,
        fontSize: vertical ? 22 : 24,
        color: T.color.charcoal,
        letterSpacing: '-0.03em',
      }}
    >
      AgendaPets
    </div>
    <div
      style={{
        fontFamily: T.font.ui,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: T.color.oliveDeep,
      }}
    >
      Reservas
    </div>
  </div>
);

export const MessageFragment: React.FC<{
  occupy: number;
  morph: number;
  vertical: boolean;
}> = ({ occupy, morph, vertical }) => {
  const opacity = mix(morph, mix(occupy, 0, 1), 0);
  const y = mix(occupy, 22, 0) + mix(morph, 0, -28);
  const scale = mix(morph, mix(occupy, 0.96, 1), 1.12);
  if (opacity < 0.02) {
    return null;
  }
  return (
    <div
      style={{
        width: vertical ? '82%' : mix(morph, 420, 520),
        maxWidth: 520,
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
        transformOrigin: 'center center',
        zIndex: 4,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: T.color.cream,
          border: `1px solid ${T.color.lineStrong}`,
          borderRadius: mix(morph, T.radius.md, T.radius.lg),
          padding: mix(morph, 16, 22),
          boxShadow: morph > 0.2 ? T.shadow.lift : T.shadow.contact,
          transform: `rotate(${mix(morph, mix(occupy, -0.7, -0.2), 0)}deg)`,
        }}
      >
        <div
          style={{
            fontFamily: T.font.ui,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: T.color.charcoal3,
            marginBottom: 8,
            opacity: mix(morph, 1, 0),
          }}
        >
          Mensaje
        </div>
        <div
          style={{
            fontFamily: T.font.ui,
            fontSize: vertical ? 16 : 18,
            fontWeight: 500,
            color: T.color.charcoal,
            lineHeight: 1.45,
            opacity: mix(morph, 1, 0.15),
          }}
        >
          {ANON}
        </div>
      </div>
    </div>
  );
};

export const IntentEntity: React.FC<{
  appear: number;
  petT: number;
  serviceT: number;
  durationT: number;
  prefT: number;
  compact: number;
  quote: number;
  feed: number;
  vertical: boolean;
}> = ({ appear, petT, serviceT, durationT, prefT, compact, quote, feed, vertical }) => {
  const pet = writeChars(DEMO.pet.name, petT);
  const service = writeChars('Baño Básico + Corte de Pelo', serviceT);
  const duration = writeChars(DEMO.totalDuration, durationT);
  const pref = writeChars(PREF, prefT);
  const opacity = mix(appear, 0, mix(compact, 1, 0.92));

  return (
    <div
      style={{
        width: vertical ? '100%' : mix(compact, 540, 460),
        opacity,
        transform: `translateY(${mix(appear, 28, 0) + mix(compact, 0, -8)}px) scale(${mix(appear, 0.92, mix(compact, 1, 0.94))})`,
        backgroundColor: T.color.warmWhite,
        border: `1px solid ${feed > 0.4 ? T.color.olive : T.color.line}`,
        borderRadius: T.radius.lg,
        boxShadow: T.shadow.lift,
        padding: vertical ? '16px 16px 14px' : '18px 22px 16px',
        overflow: 'hidden',
        zIndex: 3,
      }}
    >
      {quote > 0.04 ? (
        <div
          style={{
            opacity: quote,
            marginBottom: 10,
            paddingBottom: 10,
            borderBottom: `1px solid ${T.color.line}`,
            fontFamily: T.font.ui,
            fontSize: 13,
            fontWeight: 500,
            color: T.color.charcoal3,
            fontStyle: 'italic',
          }}
        >
          {ANON}
        </div>
      ) : null}
      <Field label="Mascota" value={pet} active={petT > 0 && petT < 1} highlight={petT >= 1} />
      <Field
        label="Servicio"
        value={service}
        active={serviceT > 0 && serviceT < 1}
        highlight={serviceT >= 1}
        feed={feed}
      />
      <Field label="Duración" value={duration} active={durationT > 0 && durationT < 1} highlight={durationT >= 1} />
      <Field label="Preferencia" value={pref} active={prefT > 0 && prefT < 1} last />
    </div>
  );
};

const Field: React.FC<{
  label: string;
  value: string;
  active: boolean;
  last?: boolean;
  highlight?: boolean;
  feed?: number;
}> = ({ label, value, active, last, highlight, feed = 0 }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'baseline',
      gap: 16,
      padding: '10px 0',
      borderBottom: last ? 'none' : `1px solid ${T.color.line}`,
      backgroundColor: feed > 0.2 ? `rgba(124,154,74,${0.08 * feed})` : 'transparent',
      marginLeft: -8,
      marginRight: -8,
      paddingLeft: 8,
      paddingRight: 8,
      borderRadius: 8,
    }}
  >
    <div
      style={{
        width: 108,
        flexShrink: 0,
        fontFamily: T.font.ui,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: feed > 0.4 ? T.color.oliveDeep : T.color.charcoal3,
      }}
    >
      {label}
    </div>
    <div
      style={{
        flex: 1,
        minHeight: 22,
        fontFamily: T.font.ui,
        fontSize: 16,
        fontWeight: 600,
        color: highlight ? T.color.oliveInk : T.color.charcoal,
        borderBottom: active ? `1.5px solid ${T.color.olive}` : '1.5px solid transparent',
      }}
    >
      {value}
      {active ? (
        <span style={{ color: T.color.olive, fontWeight: 500 }}>|</span>
      ) : null}
    </div>
  </div>
);

export const ServiceRow: React.FC<{
  name: string;
  duration: string;
  price: number;
  selected: boolean;
  appear: number;
  pulse: number;
}> = ({ name, duration, price, selected, appear, pulse }) => (
  <div
    style={{
      opacity: appear,
      transform: `translateX(${mix(appear, -18, 0)}px) scale(${selected ? mix(pulse, 1.03, 1) : 1})`,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 14px',
      borderRadius: T.radius.md,
      backgroundColor: selected ? T.color.oliveSoft : T.color.warmWhite,
      border: selected ? `1.5px solid ${T.color.olive}` : `1px solid ${T.color.line}`,
      boxShadow: selected ? T.shadow.contact : 'none',
    }}
  >
    <div
      style={{
        width: 22,
        height: 22,
        borderRadius: 99,
        flexShrink: 0,
        backgroundColor: selected ? T.color.olive : 'transparent',
        border: selected ? 'none' : `1.5px solid ${T.color.lineStrong}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: 12,
        fontWeight: 700,
        transform: `scale(${selected ? mix(pulse, 1.18, 1) : 1})`,
      }}
    >
      {selected ? '✓' : ''}
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div
        style={{
          fontFamily: T.font.ui,
          fontWeight: 600,
          fontSize: 15,
          color: T.color.charcoal,
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontFamily: T.font.ui,
          fontSize: 12,
          color: T.color.charcoal3,
          marginTop: 2,
        }}
      >
        {duration}
      </div>
    </div>
    <div
      style={{
        fontFamily: T.font.ui,
        fontWeight: 700,
        fontSize: 15,
        color: selected ? T.color.oliveInk : T.color.charcoal,
        transform: `scale(${selected ? mix(pulse, 1.12, 1) : 1})`,
        transformOrigin: 'right center',
      }}
    >
      {formatCop(price)}
    </div>
  </div>
);

export const SummaryPanel: React.FC<{
  bathOn: boolean;
  cutOn: boolean;
  ready: boolean;
  appear: number;
  totalPulse: number;
  cutProgress?: number;
}> = ({ bathOn, cutOn, ready, appear, totalPulse, cutProgress }) => {
  const cutT = cutProgress ?? (cutOn ? 1 : 0);
  const total =
    (bathOn ? DEMO.services[0].price : 0) +
    Math.round(DEMO.services[1].price * cutT);
  const durationLabel = !bathOn
    ? ''
    : cutT >= 1
      ? DEMO.totalDuration
      : DEMO.services[0].duration;
  return (
    <div
      style={{
        opacity: appear,
        backgroundColor: T.color.warmWhite,
        border: `1px solid ${ready ? T.color.olive : T.color.line}`,
        borderRadius: T.radius.md,
        padding: '14px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        boxShadow: ready ? T.shadow.lift : T.shadow.contact,
        transform: `scale(${mix(appear, 0.96, 1)})`,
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
        }}
      >
        Resumen
      </div>
      {bathOn ? (
        <PriceLine
          label={DEMO.services[0].name}
          value={formatCop(DEMO.services[0].price)}
        />
      ) : null}
      {cutT > 0.04 ? (
        <PriceLine
          label={DEMO.services[1].name}
          value={formatCop(DEMO.services[1].price)}
        />
      ) : null}
      {!bathOn && cutT < 0.04 ? (
        <div
          style={{
            fontFamily: T.font.ui,
            fontSize: 13,
            color: T.color.charcoal3,
          }}
        >
          Sin servicios
        </div>
      ) : null}
      {durationLabel ? (
        <div
          style={{
            fontFamily: T.font.ui,
            fontSize: 12,
            fontWeight: 600,
            color: T.color.charcoal2,
          }}
        >
          {durationLabel}
        </div>
      ) : null}
      <div
        style={{
          marginTop: 4,
          paddingTop: 8,
          borderTop: `1px solid ${T.color.line}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          fontFamily: T.font.ui,
          fontWeight: 700,
          fontSize: 15,
          color: T.color.charcoal,
        }}
      >
        <span>Total</span>
        <span
          style={{
            color: total > 0 ? T.color.oliveInk : T.color.charcoal3,
            transform: `scale(${mix(totalPulse, 1.16, 1)})`,
            transformOrigin: 'right center',
            display: 'inline-block',
          }}
        >
          {formatCop(total)}
        </span>
      </div>
      <div
        style={{
          marginTop: 4,
          height: 38,
          borderRadius: T.radius.sm,
          backgroundColor: ready ? T.color.olive : T.color.blocked,
          color: ready ? '#fff' : T.color.charcoal3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: T.font.ui,
          fontSize: 13,
          fontWeight: 700,
          boxShadow: ready ? T.shadow.contact : 'none',
        }}
      >
        Continuar
      </div>
    </div>
  );
};

const PriceLine: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      gap: 8,
      fontFamily: T.font.ui,
      fontSize: 13,
      color: T.color.charcoal2,
    }}
  >
    <span>{label}</span>
    <span style={{ fontWeight: 600, color: T.color.charcoal }}>{value}</span>
  </div>
);

export const SlotStrip: React.FC<{
  selected: boolean;
  appear: number;
  vertical: boolean;
}> = ({ selected, appear, vertical }) => (
  <div
    style={{
      opacity: appear,
      transform: `translateY(${mix(appear, 14, 0)}px)`,
      width: '100%',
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
        marginBottom: 10,
      }}
    >
      {DEMO.slot.weekday}
    </div>
    <div
      style={{
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        gap: 8,
        maxWidth: vertical ? '100%' : 560,
      }}
    >
      <HourChip label="09:00" kind="blocked" stretch={vertical} />
      <HourChip label="10:00" kind={selected ? 'selected' : 'free'} stretch={vertical} />
      <HourChip label="12:00" kind="free" stretch={vertical} />
      <HourChip label="16:30" kind="free" stretch={vertical} />
    </div>
  </div>
);

const HourChip: React.FC<{
  label: string;
  kind: 'blocked' | 'free' | 'selected';
  stretch?: boolean;
}> = ({ label, kind, stretch }) => (
  <div
    style={{
      flex: stretch ? '0 0 auto' : 1,
      width: stretch ? '100%' : undefined,
      minHeight: 44,
      borderRadius: T.radius.sm,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: T.font.ui,
      fontSize: 14,
      fontWeight: kind === 'selected' ? 700 : 600,
      backgroundColor:
        kind === 'selected'
          ? T.color.oliveSoft
          : kind === 'blocked'
            ? T.color.blocked
            : T.color.warmWhite,
      border:
        kind === 'selected'
          ? `1.5px solid ${T.color.olive}`
          : `1px solid ${T.color.line}`,
      color: kind === 'blocked' ? T.color.charcoal3 : T.color.charcoal,
      textDecoration: kind === 'blocked' ? 'line-through' : 'none',
      boxShadow: kind === 'selected' ? T.shadow.contact : 'none',
      transform: kind === 'selected' ? 'scale(1.04)' : 'scale(1)',
    }}
  >
    {label}
  </div>
);

export const ConfirmControl: React.FC<{
  phase: 'ready' | 'confirming' | 'confirmed';
  appear: number;
}> = ({ phase, appear }) => {
  const label =
    phase === 'confirmed' ? 'Confirmada' : phase === 'confirming' ? 'Confirmando' : 'Confirmar';
  const bg =
    phase === 'confirmed'
      ? T.color.oliveInk
      : phase === 'confirming'
        ? T.color.oliveDeep
        : T.color.olive;
  return (
    <div
      style={{
        opacity: appear,
        height: 46,
        width: '100%',
        maxWidth: '100%',
        borderRadius: T.radius.sm,
        backgroundColor: bg,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: T.font.ui,
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: '0.02em',
        transform: `scale(${phase === 'confirming' ? 0.96 : 1})`,
        boxShadow: phase === 'ready' ? T.shadow.lift : T.shadow.contact,
        border:
          phase === 'confirming' ? `2px solid ${T.color.oliveInk}` : '2px solid transparent',
      }}
    >
      {label}
    </div>
  );
};

export const DayBoard: React.FC<{
  appear: number;
  occupy: number;
  target: boolean;
  vertical: boolean;
}> = ({ appear, occupy, target, vertical }) => (
  <div
    style={{
      opacity: appear,
      transform: `translateY(${mix(appear, 18, 0)}px) scale(${mix(occupy, 0.97, 1)})`,
      width: vertical ? '100%' : 360,
      backgroundColor: T.color.warmWhite,
      border: `1px solid ${T.color.line}`,
      borderRadius: T.radius.lg,
      boxShadow: occupy > 0.5 ? T.shadow.lift : T.shadow.contact,
      padding: 16,
      overflow: 'hidden',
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
        marginBottom: 12,
      }}
    >
      {DEMO.slot.weekday}
    </div>
    <DayRow hour="09:00" body="Ocupado" muted />
    <DayRow
      hour="10:00"
      body={occupy > 0.08 ? BOOKING : 'Libre'}
      filling={occupy}
      target={target && occupy < 0.08}
    />
    <DayRow hour="12:00" body="Libre" muted />
  </div>
);

const DayRow: React.FC<{
  hour: string;
  body: string;
  muted?: boolean;
  filling?: number;
  target?: boolean;
}> = ({ hour, body, muted, filling = 0, target }) => {
  const occupied = filling > 0.08;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 8px',
        borderRadius: T.radius.sm,
        marginBottom: 6,
        minHeight: 44,
        backgroundColor: occupied
          ? T.color.oliveSoft
          : target
            ? T.color.oliveMist
            : 'transparent',
        border: occupied
          ? `1.5px solid ${T.color.olive}`
          : target
            ? `1.5px dashed ${T.color.olive}`
            : `1px solid ${T.color.line}`,
        boxShadow: occupied ? T.shadow.contact : 'none',
      }}
    >
      <div
        style={{
          width: 52,
          fontFamily: T.font.ui,
          fontSize: 13,
          fontWeight: 700,
          color: occupied || target ? T.color.oliveDeep : T.color.charcoal2,
        }}
      >
        {hour}
      </div>
      <div
        style={{
          flex: 1,
          fontFamily: T.font.ui,
          fontSize: 13,
          fontWeight: occupied ? 600 : 500,
          color: muted && !occupied ? T.color.charcoal3 : T.color.charcoal,
          opacity: occupied ? mix(filling, 0.15, 1) : 1,
        }}
      >
        {body}
      </div>
    </div>
  );
};

export const IdentityChip: React.FC<{ appear: number; dim: number }> = ({
  appear,
  dim,
}) => (
  <div
    style={{
      opacity: mix(appear, 0, mix(dim, 1, 0.35)),
      fontFamily: T.font.ui,
      fontSize: 13,
      fontWeight: 600,
      color: T.color.charcoal,
      backgroundColor: T.color.cream,
      border: `1px solid ${T.color.line}`,
      borderRadius: 999,
      padding: '8px 14px',
      boxShadow: T.shadow.contact,
      transform: `scale(${mix(dim, 1, 0.92)})`,
    }}
  >
    {BOOKING} · {DEMO.totalDuration} · {formatCop(DEMO.total)}
  </div>
);

export const TransitChip: React.FC<{
  t: number;
  vertical: boolean;
}> = ({ t, vertical }) => {
  if (t <= 0.01 || t >= 0.99) {
    return null;
  }
  const fade = t < 0.12 ? t / 0.12 : t > 0.88 ? (1 - t) / 0.12 : 1;
  const left = vertical ? '50%' : `${mix(t, 28, 74)}%`;
  const top = vertical ? `${mix(t, 38, 62)}%` : `${mix(t, 58, 46)}%`;
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        transform: `translate(-50%, -50%) scale(${mix(t, 1.06, 0.92)})`,
        zIndex: 12,
        backgroundColor: T.color.oliveInk,
        color: '#fff',
        fontFamily: T.font.ui,
        fontSize: vertical ? 14 : 15,
        fontWeight: 700,
        padding: '10px 16px',
        borderRadius: T.radius.md,
        opacity: fade,
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        boxShadow: T.shadow.near,
      }}
    >
      {BOOKING}
    </div>
  );
};

export const SlotBridge: React.FC<{
  appear: number;
  vertical: boolean;
  done: boolean;
}> = ({ appear, vertical, done }) => {
  if (appear < 0.02) {
    return null;
  }
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: vertical ? 'stretch' : 'center',
        gap: 6,
        opacity: mix(appear, 0, 1),
        padding: vertical ? '4px 0' : '0 4px',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: vertical ? 2 : mix(appear, 8, 28),
          height: vertical ? mix(appear, 8, 22) : 2,
          backgroundColor: done ? T.color.oliveInk : T.color.olive,
          borderRadius: 99,
        }}
      />
      <div
        style={{
          fontFamily: T.font.ui,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.08em',
          color: done ? T.color.oliveInk : T.color.oliveDeep,
          whiteSpace: 'nowrap',
        }}
      >
        10:00
      </div>
      <div
        style={{
          width: vertical ? 2 : mix(appear, 8, 28),
          height: vertical ? mix(appear, 8, 22) : 2,
          backgroundColor: done ? T.color.oliveInk : T.color.olive,
          borderRadius: 99,
        }}
      />
    </div>
  );
};

export const IntentFeedMark: React.FC<{ appear: number; vertical: boolean }> = ({
  appear,
  vertical,
}) => {
  if (appear < 0.02) {
    return null;
  }
  return (
    <div
      style={{
        width: vertical ? 2 : 56,
        height: vertical ? 28 : 2,
        backgroundColor: T.color.olive,
        opacity: mix(appear, 0, 0.85),
        alignSelf: 'center',
        borderRadius: 99,
        flexShrink: 0,
      }}
    />
  );
};
