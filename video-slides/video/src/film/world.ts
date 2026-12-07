import { interpolate } from 'remotion';
import { SCENES } from '../timings';
import { progress } from '../design/easing';

const scene = (id: string) => {
  const found = SCENES.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Scene ${id} missing from timings.ts`);
  }
  return found;
};

export const FILM = {
  e1: scene('01-logo-category'),
  e2: scene('02-problem'),
  e3: scene('03-insight'),
  e4: scene('04-product'),
  e5: scene('05-services'),
  e6: scene('06-availability'),
  e7: scene('07-booking'),
  e8: scene('08-admin'),
  e9: scene('09-value'),
  e10: scene('10-vision'),
  e11: scene('11-cta'),
} as const;

export const MSG = {
  cupo: '¿Tienen un cupo esta tarde?',
  precio: '¿Cuánto sale el baño?',
  firulais: '¿A qué hora pueden atender a Firulais?',
} as const;

const loc = (frame: number, row: { from: number }) => frame - row.from;

const linear = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const worldAt = (frame: number) => {
  const e1 = loc(frame, FILM.e1);
  const e2 = loc(frame, FILM.e2);
  const e3 = loc(frame, FILM.e3);
  const e4 = loc(frame, FILM.e4);
  const e5 = loc(frame, FILM.e5);
  const e6 = loc(frame, FILM.e6);
  const e7 = loc(frame, FILM.e7);
  const e8 = loc(frame, FILM.e8);
  const e9 = loc(frame, FILM.e9);
  const e10 = loc(frame, FILM.e10);
  const e11 = loc(frame, FILM.e11);

  const after = (row: { from: number }) => frame >= row.from;
  const before = (row: { from: number }) => frame < row.from;

  const msg1Occupy = progress(e1, 18, 70);
  const extractedEarly = after(FILM.e4) ? progress(e4, 8, 48) : 0;
  const extractedOrigin = after(FILM.e4) ? progress(e4, 78, 125) : 0;
  const freeze = after(FILM.e3) ? progress(e3, 164, 180) : 0;

  const bathOn = after(FILM.e5) && e5 >= 70;
  const cutOn = after(FILM.e5) && e5 >= 130;
  const cutProgress = after(FILM.e5) && e5 >= 130 ? progress(e5, 130, 195) : 0;
  const slotSelected = after(FILM.e6) && e6 >= 190;
  const confirmOn = after(FILM.e7);
  const confirmPhase: 'ready' | 'confirming' | 'confirmed' = !confirmOn
    ? 'ready'
    : e7 < 42
      ? 'ready'
      : e7 < 78
        ? 'confirming'
        : 'confirmed';
  const transit = after(FILM.e9) ? linear(e9, 40, 173) : 0;
  const occupyCell = after(FILM.e9) ? linear(e9, 162, 205) : 0;
  const heritage = after(FILM.e8) ? (e8 < 36 ? 1 : 1 - progress(e8, 36, 64)) : 0;

  const act =
    before(FILM.e2) ? 1
    : before(FILM.e4) ? 2
    : before(FILM.e5) ? 4
    : before(FILM.e6) ? 5
    : before(FILM.e7) ? 6
    : before(FILM.e8) ? 7
    : before(FILM.e9) ? 8
    : before(FILM.e10) ? 9
    : before(FILM.e11) ? 10
    : 11;

  return {
    frame,
    act,
    e1,
    e2,
    e3,
    e4,
    e5,
    e6,
    e7,
    e8,
    e9,
    e10,
    e11,
    brand: {
      receded: after(FILM.e11)
        ? 0
        : frame < 70
          ? msg1Occupy
          : 1,
      signature: after(FILM.e11) ? progress(e11, 2, 30) : 0,
      visible: after(FILM.e11) || before(FILM.e2) ? 1 : 0,
    },
    msg1: {
      occupy: msg1Occupy,
      extracted: extractedEarly,
      frozen: freeze,
      visible: before(FILM.e4) || extractedEarly < 0.98,
    },
    msg2: {
      appear: after(FILM.e2) ? progress(e2, 24, 90) : 0,
      extracted: extractedEarly,
      frozen: freeze,
      visible: after(FILM.e2) && (before(FILM.e4) || extractedEarly < 0.98),
    },
    msg3: {
      appear: after(FILM.e2) ? progress(e2, 90, 160) : 0,
      extracted: extractedOrigin,
      frozen: after(FILM.e4) ? 0 : freeze,
      visible: after(FILM.e2) && (before(FILM.e4) || extractedOrigin < 0.98),
    },
    sched: {
      row09: after(FILM.e2) ? progress(e2, 140, 210) : 0,
      expand: after(FILM.e3) ? progress(e3, 0, 50) : 0,
      visible: after(FILM.e2) && before(FILM.e4),
    },
    seek: after(FILM.e2) && before(FILM.e3) ? progress(e2, 200, 280) : 0,
    broken: after(FILM.e2)
      ? before(FILM.e3)
        ? progress(e2, 260, 315)
        : before(FILM.e4)
          ? 1
          : 0
      : 0,
    ringFail: after(FILM.e3) && before(FILM.e4) ? progress(e3, 70, 110) : 0,
    intent: {
      appear: after(FILM.e4) ? progress(e4, 0, 30) : 0,
      petT: after(FILM.e4) ? progress(e4, 30, 80) : 0,
      serviceT: after(FILM.e4) ? progress(e4, 95, 155) : 0,
      durationT: after(FILM.e4) ? progress(e4, 115, 175) : 0,
      prefT: after(FILM.e4) ? progress(e4, 155, 210) : 0,
      quote: after(FILM.e4) ? 1 - progress(e4, 8, 40) : 0,
      compact: after(FILM.e5)
        ? 1
        : after(FILM.e4)
          ? progress(e4, 200, 224)
          : 0,
      feed: after(FILM.e5) ? progress(e5, 0, 36) : 0,
      visible: after(FILM.e4) && before(FILM.e6),
    },
    bathOn,
    cutOn,
    cutProgress,
    bathPulse: bathOn && after(FILM.e5) && before(FILM.e6) ? 1 - progress(e5, 70, 100) : 0,
    cutPulse: cutOn && after(FILM.e5) && before(FILM.e6) ? 1 - progress(e5, 130, 160) : 0,
    servicesAppear: after(FILM.e5) && before(FILM.e6) ? progress(e5, 8, 40) : 0,
    continueReady: after(FILM.e5) && e5 >= 200,
    slotSelected,
    slotsAppear: after(FILM.e6) && before(FILM.e7) ? progress(e6, 40, 130) : 0,
    slotScan: after(FILM.e6) && before(FILM.e7) ? progress(e6, 100, 180) : 0,
    pet: {
      appear: after(FILM.e6) && before(FILM.e7) ? progress(e6, 0, 28) : 0,
      nameT: after(FILM.e6) ? progress(e6, 0, 36) : 0,
      breedT: after(FILM.e6) ? progress(e6, 18, 52) : 0,
      sizeT: after(FILM.e6) ? progress(e6, 32, 62) : 0,
      noteT: after(FILM.e6) ? progress(e6, 44, 70) : 0,
      visible: after(FILM.e6) && before(FILM.e7),
    },
    confirmPhase,
    confirmAppear: after(FILM.e7) ? progress(e7, 0, 24) : 0,
    appt: {
      appear: after(FILM.e7) ? progress(e7, 88, 160) : 0,
      visible: after(FILM.e7) && e7 >= 85 && before(FILM.e10),
      dim: transit,
      actions: after(FILM.e7) ? progress(e7, 160, 205) : 0,
    },
    admin: {
      appear: after(FILM.e8) ? progress(e8, 4, 50) : 0,
      selected: after(FILM.e8) && e8 >= 36,
      editor: after(FILM.e8) ? progress(e8, 80, 155) : 0,
      saving: after(FILM.e8) && e8 >= 155 && e8 < 185,
      saved: after(FILM.e8) && e8 >= 185,
      fresh: after(FILM.e8) ? progress(e8, 185, 230) : 0,
      visible: after(FILM.e8) && before(FILM.e9),
    },
    heritage,
    occupyCell,
    transit,
    board: {
      appear: after(FILM.e9)
        ? progress(e9, 0, 40)
        : 0,
      visible: after(FILM.e9) && (!after(FILM.e11) || e11 < 50),
      reduce: after(FILM.e11) ? progress(e11, 0, 48) : 0,
      settle: after(FILM.e10) && before(FILM.e11) ? progress(e10, 150, 220) : 0,
    },
    dissolve: after(FILM.e10) ? progress(e10, 40, 180) : 0,
    chip: {
      appear: 0,
      visible: false,
    },
    close: {
      boardOut: after(FILM.e11) ? progress(e11, 0, 48) : 0,
      logo: after(FILM.e11) ? progress(e11, 2, 30) : 0,
      proof: after(FILM.e11) ? progress(e11, 38, 68) : 0,
      proofOut: after(FILM.e11) ? progress(e11, 108, 148) : 0,
      lines: after(FILM.e11) ? progress(e11, 112, 152) : 0,
      url: after(FILM.e11) ? progress(e11, 138, 164) : 0,
    },
    flow: after(FILM.e5) && before(FILM.e8) ? progress(e5, 0, 24) : 0,
  };
};

export type FilmWorld = ReturnType<typeof worldAt>;
