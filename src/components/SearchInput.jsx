
export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search users by name..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}