export default function SideCart({ isOpen, onClose, title = "Your donation", children }) {
  if (!isOpen) return null;
  return (
    <div className="side-cart-backdrop" onMouseDown={onClose}>
      <aside className="side-cart" aria-label={title} onMouseDown={(event) => event.stopPropagation()}>
        <div className="side-cart__header"><h2>{title}</h2><button type="button" aria-label="Close cart" onClick={onClose}>×</button></div>
        {children}
      </aside>
    </div>
  );
}
