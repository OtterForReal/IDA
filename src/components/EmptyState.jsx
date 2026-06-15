export default function EmptyState({ title = "Nothing here yet", message = "Try adjusting your filters or check back soon." }) {
  return <div className="state-card"><span aria-hidden="true">○</span><h3>{title}</h3><p>{message}</p></div>;
}
