import React, { useLayoutEffect, useRef, useState } from 'react';
import { Img, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { T } from '../design/tokens';
import { mix, writeChars } from '../design/easing';
import { DEMO, formatCop } from '../demo-data';

type Pt = { x: number; y: number };

const GAP_PX = 10;

const shorten = (from: Pt, to: Pt, cut: number): Pt => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const usable = Math.max(0, len - cut);
  return { x: from.x + (dx / len) * usable, y: from.y + (dy / len) * usable };
};

const along = (from: Pt, to: Pt, t: number): Pt => ({
  x: mix(t, from.x, to.x),
  y: mix(t, from.y, to.y),
});

export const ThreadCard: React.FC<{
  text: string;
  appear: number;
  extracted: number;
  frozen: number;
  rotate?: number;
  weight?: boolean;
}> = ({ text, appear, extracted, frozen, rotate = 0, weight }) => {
  const opacity = mix(extracted, mix(appear, 0, mix(frozen, 1, 0.55)), 0);
  if (opacity < 0.02) {
    return null;
  }
  return (
      <div
        style={{
          opacity,
          transform: `translateY(${mix(appear, 16, 0)}px) rotate(${rotate}deg) scale(${mix(extracted, 1, 0.92)})`,
          backgroundColor: T.color.cream,
          border: `1px solid ${T.color.lineStrong}`,
          borderRadius: T.radius.md,
          padding: '12px 14px',
          boxShadow: T.shadow.contact,
        width: '100%',
          maxWidth: 440,
          alignSelf: 'center',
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
          marginBottom: 6,
        }}
      >
        Mensaje
      </div>
      <div
        style={{
          fontFamily: T.font.ui,
          fontSize: weight ? 16 : 15,
          fontWeight: weight ? 600 : 500,
          color: T.color.charcoal,
          lineHeight: 1.4,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const ScheduleRow: React.FC<{
  hour: string;
  status: string;
  appear: number;
  failed?: boolean;
  focus?: boolean;
}> = ({ hour, status, appear, failed, focus }) => (
  <div
    style={{
      opacity: appear,
      transform: `translateY(${mix(appear, 10, 0)}px)`,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 10px',
      borderRadius: T.radius.sm,
      marginBottom: 6,
      minHeight: 44,
      backgroundColor: focus ? T.color.oliveMist : T.color.warmWhite,
      border: failed
        ? `1.5px solid ${T.color.caution}`
        : focus
          ? `1.5px dashed ${T.color.olive}`
          : `1px solid ${T.color.line}`,
    }}
  >
    <div
      style={{
        width: 52,
        fontFamily: T.font.ui,
        fontSize: 13,
        fontWeight: 700,
        color: T.color.charcoal2,
      }}
    >
      {hour}
    </div>
    <div
      style={{
        flex: 1,
        fontFamily: T.font.ui,
        fontSize: 13,
        color: failed ? T.color.caution : T.color.charcoal3,
      }}
    >
      {status}
    </div>
  </div>
);

export const SeekingLines: React.FC<{
  t: number;
  broken: number;
  vertical: boolean;
  stageRef: React.RefObject<HTMLDivElement | null>;
  origin1Ref: React.RefObject<HTMLDivElement | null>;
  origin2Ref: React.RefObject<HTMLDivElement | null>;
  origin3Ref: React.RefObject<HTMLDivElement | null>;
  targetRef: React.RefObject<HTMLDivElement | null>;
}> = ({ t, broken, vertical }) => {
  if (t < 0.02 && broken < 0.02) {
    return null;
  }
  const drawn = mix(broken, mix(t, 0.2, 1), 0.4);
  const starts = vertical
    ? [
        { x: 50, y: 18 },
        { x: 50, y: 36 },
        { x: 50, y: 52 },
      ]
    : [
        { x: 39, y: 14 },
        { x: 39, y: 48 },
        { x: 39, y: 82 },
      ];
  const dest = vertical ? { x: 50, y: 63 } : { x: 55.5, y: 14 };
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
        zIndex: 4,
      }}
    >
      {starts.map((start, i) => {
        const aimed = shorten(start, dest, 1.2);
        const end = along(start, aimed, drawn);
        const mid = {
          x: mix(0.5, start.x, end.x) + (vertical ? (i - 1) * 3.5 : 0),
          y: mix(0.5, start.y, end.y) + (vertical ? 0 : (i - 1) * 4),
        };
        return (
          <g key={i}>
            <path
              d={`M ${start.x} ${start.y} Q ${mid.x} ${mid.y} ${end.x} ${end.y}`}
              fill="none"
              stroke={T.color.caution}
              strokeWidth={2.8}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              strokeDasharray={broken > 0.25 ? '8 6' : '10 5'}
            />
            <circle
              cx={end.x}
              cy={end.y}
              r={1.2}
              fill={T.color.caution}
              stroke={T.color.oliveInk}
              strokeWidth={0.22}
            />
          </g>
        );
      })}
    </svg>
  );
};

export const IncompleteRing: React.FC<{ fail: number }> = ({ fail }) => {
  if (fail < 0.04) {
    return null;
  }
  const r = 18;
  const c = 2 * Math.PI * r;
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      style={{
        position: 'absolute',
        right: -8,
        top: 52,
        opacity: mix(fail, 0, 0.9),
        pointerEvents: 'none',
      }}
    >
      <circle
        cx="24"
        cy="24"
        r={r}
        fill="none"
        stroke={T.color.olive}
        strokeWidth="2"
        strokeDasharray={c}
        strokeDashoffset={mix(fail, c, c * 0.28)}
        strokeLinecap="round"
      />
    </svg>
  );
};

export const PetRecord: React.FC<{
  appear: number;
  nameT: number;
  breedT: number;
  sizeT: number;
  noteT: number;
  vertical: boolean;
}> = ({ appear, nameT, breedT, sizeT, noteT, vertical }) => (
  <div
    style={{
      opacity: appear,
      width: vertical ? '100%' : 420,
      backgroundColor: T.color.warmWhite,
      border: `1px solid ${T.color.line}`,
      borderRadius: T.radius.lg,
      boxShadow: T.shadow.lift,
      padding: vertical ? '14px 16px' : '16px 20px',
    }}
  >
    <WriteRow label="Mascota" value={writeChars(DEMO.pet.name, nameT)} active={nameT > 0 && nameT < 1} />
    <WriteRow label="Raza" value={writeChars(DEMO.pet.breed, breedT)} active={breedT > 0 && breedT < 1} />
    <WriteRow label="Talla" value={writeChars(DEMO.pet.size, sizeT)} active={sizeT > 0 && sizeT < 1} />
    <WriteRow label="Nota" value={writeChars(DEMO.pet.note, noteT)} active={noteT > 0 && noteT < 1} last />
  </div>
);

const WriteRow: React.FC<{
  label: string;
  value: string;
  active: boolean;
  last?: boolean;
}> = ({ label, value, active, last }) => (
  <div
    style={{
      display: 'flex',
      gap: 14,
      padding: '9px 0',
      borderBottom: last ? 'none' : `1px solid ${T.color.line}`,
    }}
  >
    <div
      style={{
        width: 88,
        fontFamily: T.font.ui,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: T.color.charcoal3,
      }}
    >
      {label}
    </div>
    <div
      style={{
        flex: 1,
        fontFamily: T.font.ui,
        fontSize: 15,
        fontWeight: 600,
        color: T.color.charcoal,
        borderBottom: active ? `1.5px solid ${T.color.olive}` : '1.5px solid transparent',
        minHeight: 20,
      }}
    >
      {value}
      {active ? <span style={{ color: T.color.olive }}>|</span> : null}
    </div>
  </div>
);

export const FlowSteps: React.FC<{
  appear: number;
  active: 'servicios' | 'horario' | 'confirmar';
}> = ({ appear, active }) => {
  if (appear < 0.04) {
    return null;
  }
  const items: Array<{ id: 'servicios' | 'horario' | 'confirmar'; n: string; label: string }> = [
    { id: 'servicios', n: '1', label: 'Servicios' },
    { id: 'horario', n: '2', label: 'Horario' },
    { id: 'confirmar', n: '3', label: 'Confirmar' },
  ];
  return (
    <div
      style={{
        opacity: appear,
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        marginBottom: 8,
      }}
    >
      {items.map((item) => {
        const on = item.id === active;
        return (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: T.font.ui,
              fontSize: 12,
              fontWeight: on ? 700 : 600,
              color: on ? T.color.oliveInk : T.color.charcoal3,
            }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 99,
                backgroundColor: on ? T.color.olive : T.color.blocked,
                color: on ? '#fff' : T.color.charcoal3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
              }}
            >
              {item.n}
            </span>
            {on ? item.label : null}
          </div>
        );
      })}
    </div>
  );
};

export const AvailabilityStrip: React.FC<{
  selected: boolean;
  appear: number;
  vertical: boolean;
  scan?: number;
}> = ({ selected, appear, vertical, scan = 0 }) => {
  const hours: Array<{ label: string; kind: 'blocked' | 'free' | 'selected' }> = [
    { label: '09:00', kind: 'blocked' },
    { label: '10:00', kind: selected ? 'selected' : 'free' },
    { label: '11:30', kind: 'blocked' },
    { label: '12:00', kind: 'free' },
    { label: '15:00', kind: 'blocked' },
    { label: '16:30', kind: 'free' },
  ];
  const scanIndex =
    !selected && scan > 0.04 ? Math.min(5, Math.floor(scan * 6)) : selected ? 1 : -1;
  return (
  <div
    style={{
      opacity: appear,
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
        flexWrap: vertical ? 'nowrap' : 'wrap',
        gap: 8,
      }}
    >
      {hours.map((hour, index) => (
        <HourChip
          key={hour.label}
          label={hour.label}
          kind={hour.kind}
          stretch={vertical}
          enter={Math.max(0, Math.min(1, (appear - index * 0.1) / 0.35))}
          focus={scanIndex === index}
        />
      ))}
    </div>
  </div>
  );
};

const HourChip: React.FC<{
  label: string;
  kind: 'blocked' | 'free' | 'selected';
  stretch?: boolean;
  enter?: number;
  focus?: boolean;
}> = ({ label, kind, stretch, enter = 1, focus }) => (
  <div
    style={{
      flex: stretch ? '0 0 auto' : '1 1 90px',
      width: stretch ? '100%' : undefined,
      minHeight: 44,
      opacity: mix(enter, 0, 1),
      transform: `scale(${kind === 'selected' ? 1.04 : focus ? 1.03 : mix(enter, 0.96, 1)})`,
      borderRadius: T.radius.sm,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: T.font.ui,
      fontSize: 14,
      fontWeight: kind === 'selected' || focus ? 700 : 600,
      backgroundColor:
        kind === 'selected'
          ? T.color.oliveSoft
          : focus
            ? T.color.oliveMist
            : kind === 'blocked'
              ? T.color.blocked
              : T.color.warmWhite,
      border:
        kind === 'selected' || focus
          ? `1.5px solid ${T.color.olive}`
          : `1px solid ${T.color.line}`,
      color: kind === 'blocked' ? T.color.charcoal3 : T.color.charcoal,
      textDecoration: kind === 'blocked' ? 'line-through' : 'none',
      boxShadow: kind === 'selected' || focus ? T.shadow.contact : 'none',
    }}
  >
    {label}
  </div>
);

export const AppointmentRow: React.FC<{
  appear: number;
  dim: number;
  actions?: number;
}> = ({ appear, dim, actions = 0 }) => (
  <div
    style={{
      opacity: mix(appear, 0, mix(dim, 1, 0.55)),
      transform: `translateY(${mix(appear, 16, 0)}px) scale(${mix(dim, 1, 0.96)})`,
      width: '100%',
      backgroundColor: T.color.oliveSoft,
      border: `1.5px solid ${T.color.olive}`,
      borderRadius: T.radius.md,
      boxShadow: T.shadow.lift,
      padding: '14px 16px',
    }}
  >
    <div
      style={{
        fontFamily: T.font.ui,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: T.color.oliveDeep,
        marginBottom: 8,
      }}
    >
      Mis citas · Confirmada
    </div>
    <div
      style={{
        fontFamily: T.font.ui,
        fontSize: 16,
        fontWeight: 700,
        color: T.color.charcoal,
      }}
    >
      {DEMO.pet.name} · Baño + Corte
    </div>
    <div
      style={{
        marginTop: 4,
        fontFamily: T.font.ui,
        fontSize: 13,
        color: T.color.charcoal2,
      }}
    >
      {DEMO.slot.weekday} {DEMO.slot.timeShort} · {DEMO.totalDuration} · {formatCop(DEMO.total)}
    </div>
    <div
      style={{
        display: 'flex',
        gap: 10,
        marginTop: 12,
        opacity: mix(Math.max(appear, actions), 0.35, 1),
        transform: `translateY(${mix(actions, 6, 0)}px)`,
      }}
    >
      <GhostAction label="Reprogramar" emphasis={actions} />
      <GhostAction label="Cancelar" emphasis={actions} />
    </div>
  </div>
);

const GhostAction: React.FC<{ label: string; emphasis?: number }> = ({
  label,
  emphasis = 0,
}) => (
  <div
    style={{
      fontFamily: T.font.ui,
      fontSize: 12,
      fontWeight: 600,
      color: T.color.oliveDeep,
      border: `1px solid ${T.color.olive}`,
      borderRadius: T.radius.xs,
      padding: '6px 10px',
      backgroundColor: T.color.oliveSoft,
      boxShadow: emphasis > 0.55 ? T.shadow.contact : 'none',
    }}
  >
    {label}
  </div>
);

export const AdminList: React.FC<{
  appear: number;
  selected: boolean;
  saved: boolean;
  fresh?: number;
}> = ({ appear, selected, saved, fresh = 0 }) => (
  <div
    style={{
      opacity: appear,
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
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
      Mis servicios
    </div>
    <AdminRow
      name={DEMO.services[0].name}
      meta={`${DEMO.services[0].duration} · ${formatCop(DEMO.services[0].price)}`}
      selected={selected}
      saved={saved}
      fresh={fresh}
    />
    <AdminRow
      name={DEMO.services[1].name}
      meta={`${DEMO.services[1].duration} · ${formatCop(DEMO.services[1].price)}`}
      selected={false}
      saved={false}
    />
  </div>
);

const AdminRow: React.FC<{
  name: string;
  meta: string;
  selected: boolean;
  saved: boolean;
  fresh?: number;
}> = ({ name, meta, selected, saved, fresh = 0 }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 14px',
      borderRadius: T.radius.md,
      backgroundColor: selected ? T.color.oliveSoft : T.color.warmWhite,
      border: selected ? `1.5px solid ${T.color.olive}` : `1px solid ${T.color.line}`,
      boxShadow: saved || fresh > 0.2 ? T.shadow.lift : selected ? T.shadow.contact : 'none',
      transform: `scale(${mix(fresh, 1, 1.015)})`,
    }}
  >
    <div style={{ flex: 1 }}>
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
        {meta}
      </div>
    </div>
    {saved ? (
      <div
        style={{
          fontFamily: T.font.ui,
          fontSize: 11,
          fontWeight: 700,
          color: T.color.oliveInk,
        }}
      >
        Guardado
      </div>
    ) : null}
  </div>
);

export const EditPanel: React.FC<{
  appear: number;
  saving: boolean;
  saved: boolean;
}> = ({ appear, saving, saved }) => {
  if (appear < 0.04) {
    return null;
  }
  return (
    <div
      style={{
        opacity: appear,
        transform: `translateY(${mix(appear, 12, 0)}px)`,
        backgroundColor: T.color.warmWhite,
        border: `1px solid ${T.color.olive}`,
        borderRadius: T.radius.md,
        boxShadow: T.shadow.lift,
        padding: '14px 16px',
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
          color: T.color.oliveDeep,
          marginBottom: 10,
        }}
      >
        {DEMO.services[0].name}
      </div>
      <WriteRow label="Duración" value={DEMO.services[0].duration} active={false} />
      <WriteRow label="Precio" value={formatCop(DEMO.services[0].price)} active={!saved} last />
      <div
        style={{
          marginTop: 12,
          height: 40,
          borderRadius: T.radius.sm,
          backgroundColor: saved ? T.color.oliveInk : saving ? T.color.oliveDeep : T.color.olive,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: T.font.ui,
          fontSize: 13,
          fontWeight: 700,
          transform: `scale(${saving ? 0.97 : 1})`,
        }}
      >
        {saved ? 'Guardado' : saving ? 'Guardando' : 'Guardar'}
      </div>
    </div>
  );
};

export const FilmDayBoard: React.FC<{
  appear: number;
  occupy: number;
  reduce: number;
  vertical: boolean;
  targetRef?: React.Ref<HTMLDivElement>;
  settle?: number;
}> = ({ appear, occupy, reduce, vertical, targetRef, settle = 0 }) => {
  const arrived = occupy >= 0.2;
  return (
  <div
    style={{
      opacity: mix(reduce, appear, 0),
      transform: `translateY(${mix(appear, 16, 0)}px) scale(${mix(reduce, mix(settle, 1, 1.02), 0.72)})`,
      transformOrigin: 'center top',
      width: vertical ? '100%' : 380,
      backgroundColor: T.color.warmWhite,
      border: `1px solid ${T.color.line}`,
      borderRadius: T.radius.lg,
      boxShadow: arrived ? T.shadow.lift : T.shadow.contact,
      padding: 16,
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
    <DayCell hour="09:00" body="Ocupado" muted />
    <DayCell
      hour="10:00"
      body={arrived ? `${DEMO.pet.name} · Baño + Corte` : 'Libre'}
      filling={arrived ? occupy : 0}
      target={!arrived}
      rowRef={targetRef}
      settle={settle}
    />
    <DayCell hour="12:00" body="Libre" muted />
    <DayCell hour="16:30" body="Libre" muted />
  </div>
  );
};

const DayCell: React.FC<{
  hour: string;
  body: string;
  muted?: boolean;
  filling?: number;
  target?: boolean;
  rowRef?: React.Ref<HTMLDivElement>;
  settle?: number;
}> = ({ hour, body, muted, filling = 0, target, rowRef, settle = 0 }) => {
  const occupied = filling >= 0.2;
  return (
    <div
      ref={rowRef}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 8px',
        borderRadius: T.radius.sm,
        marginBottom: 6,
        minHeight: 42,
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
        boxShadow: occupied && settle > 0.4 ? T.shadow.contact : 'none',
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
          opacity: occupied ? mix(filling, 0.2, 1) : 1,
        }}
      >
        {body}
      </div>
    </div>
  );
};

export const HeritageChip: React.FC<{ appear: number }> = ({ appear }) => {
  if (appear < 0.02) {
    return null;
  }
  return (
    <div
      style={{
        opacity: appear,
        transform: `translateY(${mix(appear, 8, 0)}px)`,
        alignSelf: 'stretch',
        fontFamily: T.font.ui,
        fontSize: 13,
        fontWeight: 600,
        color: T.color.oliveInk,
        backgroundColor: T.color.oliveSoft,
        border: `1px solid ${T.color.olive}`,
        borderRadius: T.radius.md,
        padding: '10px 14px',
        boxShadow: T.shadow.contact,
      }}
    >
      {DEMO.pet.name} · {DEMO.slot.timeShort} · {formatCop(DEMO.total)}
    </div>
  );
};

export const FilmTransitChip: React.FC<{
  t: number;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  fromRef: React.RefObject<HTMLDivElement | null>;
  toRef: React.RefObject<HTMLDivElement | null>;
  vertical: boolean;
}> = ({ t, overlayRef, fromRef, toRef, vertical }) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('film-transit'));
  const chipRef = useRef<HTMLDivElement>(null);
  const fade = t < 0.12 ? t / 0.12 : t > 0.88 ? (1 - t) / 0.12 : 1;

  useLayoutEffect(() => {
    const finish = () => continueRender(handle);
    const chip = chipRef.current;
    const overlay = overlayRef.current?.getBoundingClientRect();
    const from = fromRef.current?.getBoundingClientRect();
    const to = toRef.current?.getBoundingClientRect();
    if (!chip) {
      finish();
      return finish;
    }
    if (!overlay || !from || !to) {
      chip.style.left = vertical ? '50%' : `${mix(t, 18, 82)}%`;
      chip.style.top = vertical ? `${mix(t, 16, 58)}%` : `${mix(t, 50, 44)}%`;
      finish();
      return finish;
    }
    const a: Pt = {
      x: from.left + from.width / 2 - overlay.left,
      y: from.top + from.height / 2 - overlay.top,
    };
    const b: Pt = {
      x: to.left + to.width / 2 - overlay.left,
      y: to.top + to.height / 2 - overlay.top,
    };
    const pos = along(a, b, t);
    chip.style.left = `${pos.x}px`;
    chip.style.top = `${pos.y}px`;
    finish();
    return finish;
  }, [frame, fromRef, handle, overlayRef, t, toRef, vertical]);

  if (t <= 0.01 || t >= 0.99) {
    return null;
  }
  return (
    <div
      ref={chipRef}
      style={{
        position: 'absolute',
        left: vertical ? '50%' : `${mix(t, 18, 82)}%`,
        top: vertical ? `${mix(t, 16, 58)}%` : `${mix(t, 50, 44)}%`,
        transform: `translate(-50%, -50%) scale(${mix(t, 1.06, 0.92)})`,
        zIndex: 12,
        backgroundColor: T.color.oliveInk,
        color: '#fff',
        fontFamily: T.font.ui,
        fontSize: 15,
        fontWeight: 700,
        padding: '10px 16px',
        borderRadius: T.radius.md,
        opacity: fade,
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        boxShadow: T.shadow.near,
      }}
    >
      {DEMO.pet.name} · Baño + Corte
    </div>
  );
};

export const SignatureChip: React.FC<{ appear: number }> = ({ appear }) => (
  <div
    style={{
      opacity: appear,
      transform: `translateY(${mix(appear, 12, 0)}px)`,
      fontFamily: T.font.ui,
      fontSize: 13,
      fontWeight: 600,
      color: T.color.charcoal,
      backgroundColor: T.color.cream,
      border: `1px solid ${T.color.line}`,
      borderRadius: 999,
      padding: '10px 16px',
      boxShadow: T.shadow.contact,
    }}
  >
    {DEMO.pet.name} · {DEMO.slot.dateLabel} {DEMO.slot.timeShort} · {formatCop(DEMO.total)}
  </div>
);

/** Cierre E11: marca + prueba de reserva + respiración. No es una barra a todo el ancho. */
export const CloseLockup: React.FC<{
  logo: number;
  proof: number;
  proofOut: number;
  lines: number;
  url: number;
  vertical: boolean;
}> = ({ logo, proof, proofOut, lines, url, vertical }) => {
  const proofSeen = proof * (1 - proofOut);
  const lineW = mix(logo, 0, mix(proofOut, 36, 56));
  const kicker = 1 - lines;

  return (
    <div
      style={{
        width: '100%',
        maxWidth: vertical ? 420 : 520,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: vertical ? 18 : 16,
      }}
    >
      <div
        style={{
          opacity: logo,
          transform: `scale(${mix(logo, 0.96, 1)})`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <Img
          src={staticFile('assets/logo.png')}
          alt=""
          style={{ height: vertical ? 78 : 72, width: 'auto' }}
        />
        <div
          style={{
            fontFamily: T.font.display,
            fontWeight: 700,
            fontSize: vertical ? 28 : 32,
            color: T.color.charcoal,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          AgendaPets
        </div>
        {kicker > 0.04 ? (
          <div
            style={{
              opacity: kicker,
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
        ) : null}
        <div
          style={{
            width: lineW,
            height: 1.5,
            borderRadius: 99,
            backgroundColor: T.color.olive,
            marginTop: 2,
          }}
        />
      </div>

      {proofSeen > 0.03 ? (
        <div
          style={{
            opacity: proofSeen,
            transform: `translateY(${mix(proof, 14, 0) + mix(proofOut, 0, 10)}px) scale(${mix(proofOut, 1, 0.92)})`,
            width: vertical ? '100%' : 320,
            maxWidth: 320,
            backgroundColor: T.color.cream,
            border: `1px solid ${T.color.lineStrong}`,
            borderRadius: T.radius.lg,
            boxShadow: T.shadow.contact,
            padding: vertical ? '18px 20px' : '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 8,
          }}
        >
          <div
            style={{
              fontFamily: T.font.ui,
              fontSize: 18,
              fontWeight: 700,
              color: T.color.charcoal,
              letterSpacing: '-0.02em',
            }}
          >
            {DEMO.pet.name}
          </div>
          <div
            style={{
              fontFamily: T.font.ui,
              fontSize: 13,
              fontWeight: 600,
              color: T.color.charcoal2,
            }}
          >
            {DEMO.slot.weekday} · {DEMO.slot.timeShort}
          </div>
          <div
            style={{
              fontFamily: T.font.ui,
              fontSize: 13,
              fontWeight: 600,
              color: T.color.charcoal,
            }}
          >
            Baño + Corte
          </div>
          <div
            style={{
              marginTop: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: T.font.ui,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: T.color.oliveInk,
                backgroundColor: T.color.oliveSoft,
                border: `1px solid ${T.color.olive}`,
                borderRadius: 99,
                padding: '5px 10px',
              }}
            >
              Confirmada
            </div>
            <div
              style={{
                fontFamily: T.font.ui,
                fontSize: 12,
                fontWeight: 600,
                color: T.color.charcoal3,
              }}
            >
              {formatCop(DEMO.total)}
            </div>
          </div>
        </div>
      ) : null}

      {lines > 0.04 ? (
        <div
          style={{
            opacity: lines,
            transform: `translateY(${mix(lines, 10, 0)}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            textAlign: 'center',
            maxWidth: vertical ? 360 : 420,
          }}
        >
          <div
            style={{
              fontFamily: T.font.ui,
              fontSize: vertical ? 15 : 16,
              fontWeight: 600,
              color: T.color.charcoal2,
              lineHeight: 1.35,
            }}
          >
            Menos tiempo coordinando citas.
          </div>
          <div
            style={{
              fontFamily: T.font.ui,
              fontSize: vertical ? 15 : 16,
              fontWeight: 600,
              color: T.color.charcoal,
              lineHeight: 1.35,
            }}
          >
            Más tiempo cuidando mascotas.
          </div>
          {url > 0.04 ? (
            <div
              style={{
                opacity: url,
                marginTop: 6,
                fontFamily: T.font.ui,
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.02em',
                color: T.color.charcoal3,
              }}
            >
              {DEMO.url}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export const CatalogMini: React.FC<{ appear: number }> = ({ appear }) => {
  if (appear < 0.04) {
    return null;
  }
  return (
    <div
      style={{
        opacity: mix(appear, 0, 0.9),
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      <Mini tag={`${DEMO.services[0].name} ${formatCop(DEMO.services[0].price)}`} />
      <Mini tag={`${DEMO.services[1].name} ${formatCop(DEMO.services[1].price)}`} />
    </div>
  );
};

const Mini: React.FC<{ tag: string }> = ({ tag }) => (
  <div
    style={{
      fontFamily: T.font.ui,
      fontSize: 11,
      fontWeight: 600,
      color: T.color.charcoal2,
      backgroundColor: T.color.warmWhite,
      border: `1px solid ${T.color.line}`,
      borderRadius: 999,
      padding: '6px 10px',
    }}
  >
    {tag}
  </div>
);

export const ClosedLoop: React.FC<{
  t: number;
  vertical: boolean;
}> = ({ t, vertical }) => {
  if (t <= 0.02 || t >= 0.98) {
    return null;
  }
  const fade = t < 0.2 ? t / 0.2 : t > 0.8 ? (1 - t) / 0.2 : 1;
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: fade * 0.7,
      }}
    >
      {vertical ? (
        <path
          d="M50 20 C50 40, 50 55, 50 70"
          fill="none"
          stroke={T.color.olive}
          strokeWidth="0.8"
          strokeDasharray="5 3"
          strokeDashoffset={mix(t, 14, 0)}
        />
      ) : (
        <path
          d="M28 48 C45 44, 60 46, 74 50"
          fill="none"
          stroke={T.color.olive}
          strokeWidth="0.7"
          strokeDasharray="5 3"
          strokeDashoffset={mix(t, 16, 0)}
        />
      )}
    </svg>
  );
};
