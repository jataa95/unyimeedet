import type { MouseEventHandler, ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  variant?: "solid" | "line" | "ink";
  size?: "small";
  type?: "button" | "submit";
  className?: string;
  arrow?: string;
  target?: string;
  rel?: string;
};

/**
 * Square-edged split button: a label cell and an arrow cell. On hover the fill
 * wipes across and the arrow slides out while a new one slides in.
 */
export function Btn({ children, href, onClick, variant = "solid", size, type = "button", className = "", arrow = "→", target, rel }: Props) {
  const cls = `btn btn--${variant}${size ? ` btn--${size}` : ""} ${className}`;
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      <span className="btn__icon" aria-hidden="true">
        <i>{arrow}</i>
        <i>{arrow}</i>
      </span>
    </>
  );
  return href ? (
    <a href={href} className={cls} onClick={onClick} target={target} rel={rel}>
      {inner}
    </a>
  ) : (
    <button type={type} className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}
