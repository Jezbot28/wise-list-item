import { useState } from 'react';
import type { ReactNode } from 'react';
import './primitives.css';

export function Avatar({ icon, badge }: { icon: ReactNode; badge?: ReactNode }) {
  return (
    <div className="avatar">
      {icon}
      {badge && <div className="avatar__badge">{badge}</div>}
    </div>
  );
}

export function CurrencyFlag({ code }: { code: string }) {
  return <div className="currency-flag">{code.slice(0, 1)}</div>;
}

export function Button({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button
      type="button"
      className="btn"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.();
      }}
    >
      {children}
    </button>
  );
}

export function Checkbox({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <input
      type="checkbox"
      className="checkbox"
      checked={checked}
      onChange={(event) => setChecked(event.target.checked)}
      onClick={(event) => event.stopPropagation()}
    />
  );
}

export function Radio({ name, defaultChecked = false }: { name: string; defaultChecked?: boolean }) {
  return (
    <input
      type="radio"
      name={name}
      className="radio"
      defaultChecked={defaultChecked}
      onClick={(event) => event.stopPropagation()}
    />
  );
}

export function Icon({ name }: { name: 'chevron-right' | 'edit' }) {
  if (name === 'chevron-right') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M7 4l6 6-6 6" stroke="#636a72" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M13.5 3.5l3 3-9 9-3.5.5.5-3.5 9-9z" stroke="#636a72" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Banner({ children }: { children: ReactNode }) {
  return <div className="banner">{children}</div>;
}
