import type { ComponentProps, ReactElement } from 'react';

type IconButtonProps = ComponentProps<'button'> & {
  'aria-label': string;
  children: ReactElement;
};

export default function IconButton({
  type = 'button',
  className = '',
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`action-control size-9 rounded-control enabled:hover:ring-1 enabled:hover:ring-divider aria-pressed:bg-selected aria-pressed:text-on-action relative ${className}`}
    >
      <span aria-hidden="true" className="grid size-5 place-items-center [&>svg]:size-full">
        {children}
      </span>
      {(props['aria-pressed'] === true || props['aria-pressed'] === 'true') && (
        <span aria-hidden="true" className="absolute bottom-0.5 h-0.5 w-2 bg-current" />
      )}
    </button>
  );
}
