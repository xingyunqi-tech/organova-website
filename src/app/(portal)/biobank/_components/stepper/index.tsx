'use client';

import { Icon } from '../icons';
import styles from './index.module.scss';

export function Stepper({
  value,
  onChange,
  label,
  size = 'md',
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  size?: 'md' | 'lg';
}) {
  return (
    <fieldset
      aria-label={label}
      className={`${styles.stepper} ${size === 'lg' ? styles.lg : ''}`}
    >
      <button
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        type="button"
      >
        <Icon name="minus" size={16} />
      </button>
      <output aria-live="polite">{value}</output>
      <button
        aria-label="Increase quantity"
        disabled={value >= 99}
        onClick={() => onChange(value + 1)}
        type="button"
      >
        <Icon name="plus" size={16} />
      </button>
    </fieldset>
  );
}
