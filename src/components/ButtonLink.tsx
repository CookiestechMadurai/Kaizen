import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type ButtonLinkProps = {
  to: string;
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function ButtonLink({
  to,
  label,
  variant = 'primary',
}: ButtonLinkProps) {
  const styles = {
    primary:
      'border-primary bg-primary text-white hover:border-navy hover:bg-navy',
    secondary:
      'border-white/25 bg-white/10 text-white hover:bg-white hover:text-navy',
    ghost:
      'border-border bg-white text-navy hover:border-primary hover:text-primary',
  };

  return (
    <Link
      to={to}
      className={`button-premium ${styles[variant]}`}
    >
      {label}
      <ArrowUpRight className="h-4 w-4" />
    </Link>
  );
}
