import type { ComponentProps } from 'react';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'filter';
};

const variants = {
  primary:
    'min-h-cta rounded-control bg-action px-5 font-bold text-on-action enabled:hover:underline',
  filter:
    'min-h-filter rounded-full border border-divider bg-page px-3 text-primary enabled:hover:border-primary aria-pressed:border-selected aria-pressed:bg-selected aria-pressed:font-bold aria-pressed:text-on-action',
};

export default function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`action-control text-body ${variants[variant]} ${className}`}
    />
  );
}
