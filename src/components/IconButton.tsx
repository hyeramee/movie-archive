import type { ComponentProps, ReactElement } from 'react';

type IconButtonProps = ComponentProps<'button'> & {
  'aria-label': string;
  variant?: 'default' | 'poster';
  children: ReactElement;
};

export default function IconButton({
  type = 'button',
  variant = 'default',
  className = '',
  children,
  ...props
}: IconButtonProps) {
  const poster = variant === 'poster';
  const style = poster
    ? 'size-11 rounded-full aria-pressed:text-favorite'
    : 'size-9 rounded-control enabled:hover:ring-1 enabled:hover:ring-divider aria-pressed:bg-selected aria-pressed:text-on-action';

  return (
    <button {...props} type={type} className={`action-control relative ${style} ${className}`}>
      <span
        aria-hidden="true"
        className={`grid place-items-center [&>svg]:size-5 ${poster ? 'size-8 rounded-full bg-page/90' : 'size-5'}`}
      >
        {children}
      </span>
      {!poster && (props['aria-pressed'] === true || props['aria-pressed'] === 'true') && (
        <span aria-hidden="true" className="absolute bottom-0.5 h-0.5 w-2 bg-current" />
      )}
    </button>
  );
}
