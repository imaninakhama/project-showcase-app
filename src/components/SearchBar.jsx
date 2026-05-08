function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search Projects"
      className="w-full bg-[#1A120D] border-2 border-[#95122C] text-[#F3F4F5] p-3 rounded-xl mb-6 outline-none focus:border-[#FF9408] transition"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;