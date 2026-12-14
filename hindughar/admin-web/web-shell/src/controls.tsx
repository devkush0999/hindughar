import { useEffect, useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { icons } from '@hg/design-tokens';

export function Loader({label}: {label: string}) {
  return <span className="hg-loader" role="status">
    <LoaderCircle {...icons} aria-hidden="true"/>{label}
  </span>;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  variant?: 'primary' | 'secondary';
};

export function Button({loading, variant = 'secondary', disabled, children, type = 'button', ...props}: ButtonProps) {
  return <button {...props} aria-label={props["aria-label"] ?? (typeof children === "string" ? children : undefined)} type={type} data-variant={variant} disabled={disabled || loading}
    aria-busy={loading}>
    {loading ? <Loader label="कृपया प्रतीक्षा करें"/> : children}
  </button>;
}

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: string; error?: string; hint?: string;
};

export function TextField({label, error, hint, ...props}: FieldProps) {
  const id = useId();
  return <div className="hg-field">
    <label htmlFor={id}>{label}</label>
    <input {...props} id={id} aria-invalid={Boolean(error)}
      aria-describedby={error || hint ? id + '-note' : undefined}/>
    {(error || hint) && <small id={id + '-note'} role={error ? 'alert' : undefined}>{error || hint}</small>}
  </div>;
}

export function Card({children}: {children: ReactNode}) {
  return <section className="hg-card">{children}</section>;
}

export function Feedback({message, action, error = false}: {
  message: string; action?: ReactNode; error?: boolean;
}) {
  return <div className="hg-feedback">
    <p role={error ? 'alert' : 'status'}>{message}</p>
    {action}
  </div>;
}

type OverlayProps = {
  title: string; children: ReactNode; open: boolean;
  placement: 'sheet' | 'dialog'; onClose: () => void;
};

export function Overlay({title, children, open, placement, onClose}: OverlayProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return <dialog ref={ref} className="hg-overlay" data-placement={placement} aria-labelledby={id}
    onCancel={e => {e.preventDefault(); onClose();}}
    onClick={e => {if (e.target === e.currentTarget) onClose();}}>
    <div>
      <h2 id={id}>{title}</h2>
      {children}
      <Button onClick={onClose}>बंद करें</Button>
    </div>
  </dialog>;
}
