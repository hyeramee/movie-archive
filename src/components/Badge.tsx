type BadgeProps = {
  children: string;
  variant?: 'subtle' | 'strong';
};

export default function Badge({ children, variant = 'subtle' }: BadgeProps) {
  const colors = variant === 'strong' ? 'bg-action text-on-action' : 'bg-muted text-secondary';

  return (
    <span
      className={`inline-flex rounded-badge px-1 py-0.5 text-caption leading-[1.2] font-medium ${colors}`}
    >
      {children}
    </span>
  );
}
