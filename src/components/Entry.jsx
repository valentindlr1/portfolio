// Un asiento de la hoja: dato corto en el margen, contenido a la derecha de la línea roja.
export default function Entry({ margin, children, className = "", ...rest }) {
  return (
    <div className={`entry ${className}`} {...rest}>
      <div className="mb-3 text-[0.9375rem] leading-snug text-soft ledger:mb-0 ledger:text-right">{margin}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
