const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'completed', label: 'Completed' },
  { id: 'pending', label: 'Pending' },
]

function Filter({ selectedFilter, onFilterChange }) {
  return (
    <div className="filter-group" role="tablist" aria-label="Task filter">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option.id}
          className={selectedFilter === option.id ? 'active' : ''}
          onClick={() => onFilterChange(option.id)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default Filter
