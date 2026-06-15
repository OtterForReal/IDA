export default function SearchBar({ placeholder = "Search ID Alliance", value, onChange, onSubmit }) {
  return (
    <form className="search-bar" onSubmit={(event) => { event.preventDefault(); onSubmit?.(new FormData(event.currentTarget).get("search")); }}>
      <label className="sr-only" htmlFor="site-search">Search</label>
      <input id="site-search" name="search" type="search" placeholder={placeholder} value={value} onChange={onChange} />
      <button type="submit">Search</button>
    </form>
  );
}
