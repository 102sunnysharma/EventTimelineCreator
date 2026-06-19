const FilterBar = ({ filter, setFilter }) => {
  return (
    <div className="filter-card">
      <label>Filter Milestones</label>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Planned">Planned</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
        <option value="Delayed">Delayed</option>
      </select>
    </div>
  );
};

export default FilterBar;