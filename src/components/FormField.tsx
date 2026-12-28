import { type ReactNode, useId } from 'react';
import { cx } from '../lib/cx';
import styles from './FormField.module.css';

interface ControlProps {
  id: string;
  required: boolean;
  'aria-invalid': boolean;
  'aria-describedby': string | undefined;
}

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string | undefined;
  hint?: string;
  wide?: boolean;
  children: (control: ControlProps) => ReactNode;
}

/** Label, hint and error for one control. Spread the given props onto the input. */
export function FormField({ label, required = false, error, hint, wide, children }: FormFieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;

  return (
    <div className={cx(styles.field, wide && styles.wide)}>
      <label htmlFor={id}>
        {label} {!required && <span>(optional)</span>}
      </label>
      {children({
        id,
        required,
        'aria-invalid': Boolean(error),
        'aria-describedby': message ? messageId : undefined,
      })}
      {message && (
        <p id={messageId} className={error ? styles.error : styles.hint}>
          {message}
        </p>
      )}
    </div>
  );
}
