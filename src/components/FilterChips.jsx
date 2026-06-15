export default function FilterChips({ options = [], selected = [], onChange }) {
  return (
    <div className="filter-chips" aria-label="Filters">
      {options.map((option) => {
        const active = selected.includes(option);
        return <button type="button" key={option} className={active ? "is-active" : ""} aria-pressed={active} onClick={() => onChange?.(option)}>{option}</button>;
      })}
    </div>
  );
}
