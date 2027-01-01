import React from 'react';

type PillProps = {
  children: React.ReactNode;
  /** The outlined version, for a second choice next to a main one. */
  quiet?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

/** A link that looks like a button. */
export const Pill: React.FC<PillProps> = ({ children, quiet = false, className = '', ...rest }) => (
  <a
    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 t-small font-semibold transition-colors ${
      quiet ? 'border border-line hover:border-ink' : 'bg-ink text-navy hover:bg-sun'
    } ${className}`}
    {...rest}
  >
    {children}
  </a>
);

/** Every section starts the same way. */
export const SectionHead: React.FC<{ id: string; title: string; children?: React.ReactNode }> = ({
  id, title, children,
}) => (
  <div className="max-w-2xl">
    <h2 id={id} className="t-h2">{title}</h2>
    {children && <p className="mt-4 t-lead text-mute">{children}</p>}
  </div>
);
