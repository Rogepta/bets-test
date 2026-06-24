import type { ButtonHTMLAttributes, DetailedHTMLProps } from 'react';
import * as styles from './Button.module.scss';
import clsx from 'clsx';

type ButtonProps = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

export const Button = (buttonProps: ButtonProps) => {
  const { children, type = 'button', className, ...props } = buttonProps;

  return (
    <button {...props} type={type} className={clsx(styles.button, className)}>
      {children}
    </button>
  );
};
