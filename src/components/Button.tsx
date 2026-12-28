import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cx } from '../lib/cx';
import styles from './Button.module.css';

type Variant = 'primary' | 'navy' | 'outline' | 'outlineLight' | 'whatsapp';

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
}

interface ButtonLinkProps extends BaseProps {
  /** Internal route. */
  to: string;
}

interface ExternalButtonProps extends BaseProps {
  /** External URL, `mailto:` or `tel:` link. */
  href: string;
}

interface ActionButtonProps extends BaseProps {
  type?: 'button' | 'submit';
  onClick?: () => void;
}

export function Button(props: ButtonLinkProps | ExternalButtonProps | ActionButtonProps) {
  const { children, variant = 'primary' } = props;
  const className = cx(styles.button, styles[variant]);

  if ('to' in props) {
    return (
      <Link to={props.to} className={className}>
        {children}
      </Link>
    );
  }
  if ('href' in props) {
    const opensTab = props.href.startsWith('http');
    return (
      <a
        href={props.href}
        className={className}
        {...(opensTab && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={props.type ?? 'button'} onClick={props.onClick} className={className}>
      {children}
    </button>
  );
}
