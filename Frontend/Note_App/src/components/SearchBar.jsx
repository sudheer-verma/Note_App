export default function SearchBar({ value, onChange, placeholder = 'Search notes...' }) {
  return (
    <div className="search-wrap">
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search notes"
      />
    </div>
  );
}
