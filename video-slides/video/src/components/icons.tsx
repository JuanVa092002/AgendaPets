import React from 'react';
import { DS } from '../design-system';

interface IconProps {
  size?: number;
  color?: string;
}

const wrap = (
  size: number,
  color: string,
  path: React.ReactNode,
): React.ReactElement => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {path}
  </svg>
);

export const IconCalendar: React.FC<IconProps> = ({
  size = 18,
  color = DS.color.brandDark,
}) =>
  wrap(
    size,
    color,
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M3.5 10h17" />
    </>,
  );

export const IconPhone: React.FC<IconProps> = ({
  size = 18,
  color = DS.color.inkSecondary,
}) =>
  wrap(
    size,
    color,
    <path d="M7 3.5h3.2l1.3 3.2-2 1.2a12 12 0 0 0 6.6 6.6l1.2-2 3.2 1.3V17c0 1.4-1.3 2.5-2.7 2.2A16.5 16.5 0 0 1 4.8 6.7C4.5 5.3 5.6 4 7 4z" />,
  );

export const IconMessage: React.FC<IconProps> = ({
  size = 18,
  color = DS.color.inkSecondary,
}) =>
  wrap(
    size,
    color,
    <path d="M5 6.5h14v9.5H9L5 19.5V6.5z" />,
  );

export const IconClock: React.FC<IconProps> = ({
  size = 18,
  color = DS.color.inkSecondary,
}) =>
  wrap(
    size,
    color,
    <>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 8v4.2l2.8 1.6" />
    </>,
  );

export const IconCheck: React.FC<IconProps> = ({
  size = 18,
  color = DS.color.brandDark,
}) =>
  wrap(size, color, <path d="M5 12.5 10 17.5 19 7.5" />);

export const IconPaw: React.FC<IconProps> = ({
  size = 18,
  color = DS.color.brandDark,
}) =>
  wrap(
    size,
    color,
    <>
      <ellipse cx="8" cy="8" rx="1.6" ry="2" />
      <ellipse cx="12" cy="6.4" rx="1.6" ry="2" />
      <ellipse cx="16" cy="8" rx="1.6" ry="2" />
      <path d="M8.2 14.5c1.4-2.2 6.2-2.2 7.6 0 1 1.6-.2 3.7-2.2 3.7h-3.2c-2 0-3.2-2.1-2.2-3.7z" />
    </>,
  );

export const IconScissors: React.FC<IconProps> = ({
  size = 18,
  color = DS.color.inkSecondary,
}) =>
  wrap(
    size,
    color,
    <>
      <circle cx="6" cy="7" r="2.2" />
      <circle cx="6" cy="17" r="2.2" />
      <path d="M8 8.2 20 18M8 15.8 20 6" />
    </>,
  );

export const IconLock: React.FC<IconProps> = ({
  size = 12,
  color = DS.color.brandDark,
}) =>
  wrap(
    size,
    color,
    <>
      <rect x="6" y="11" width="12" height="9" rx="1.5" />
      <path d="M8.5 11V8.5a3.5 3.5 0 0 1 7 0V11" />
    </>,
  );
