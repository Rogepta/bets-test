import type { DetailedHTMLProps, SelectHTMLAttributes } from 'react';
import * as styles from './Select.module.scss';
import clsx from 'clsx';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends DetailedHTMLProps<
  SelectHTMLAttributes<HTMLSelectElement>,
  HTMLSelectElement
> {
  options: SelectOption[];
}

export const Select = (selectProps: SelectProps) => {
  const { options, className, ...props } = selectProps;

  return (
    <div className={clsx(styles.wrapper, className)}>
      <select {...props} className={styles.select}>
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
};
