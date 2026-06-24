import type {
  DetailedHTMLProps,
  InputHTMLAttributes,
  KeyboardEvent,
  ReactNode
} from 'react';
import * as styles from './Input.module.scss';
import clsx from 'clsx';

interface InputProps extends DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> {
  onEnter?: (event: KeyboardEvent<HTMLInputElement>) => void;
  leftIcon?: ReactNode;
}

export const Input = (inputProps: InputProps) => {
  const {
    className: propClassName,
    onEnter,
    leftIcon,
    type = 'text',
    onKeyDown,
    ...props
  } = inputProps;
  const className = leftIcon
    ? styles.innerInput
    : clsx(styles.input, propClassName);

  const handleKeyDown =
    onKeyDown || onEnter
      ? (event: KeyboardEvent<HTMLInputElement>) => {
          onKeyDown?.(event);

          if (event.key === 'Enter') {
            onEnter?.(event);
          }
        }
      : undefined;

  const input = (
    <input
      {...props}
      type={type}
      onKeyDown={handleKeyDown}
      className={className}
    />
  );

  if (leftIcon) {
    return (
      <div className={clsx(styles.wrapper, propClassName)}>
        <span className={styles.iconSlot}>{leftIcon}</span>
        {input}
      </div>
    );
  }

  return input;
};
