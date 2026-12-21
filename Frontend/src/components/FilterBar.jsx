import Button from './Button.jsx';
import { ALL, STATUSES } from '../utils/constants.js';

// Search by name, filter by department and filter by status.
// The parent owns the values; this component only shows them and reports changes.
const FilterBar = ({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  status,
  onStatusChange,
  departmentOptions,
  hasFilters,
  onClear,
}) => (
  <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
    <div className="field filters__search">
      <label htmlFor="filter-search" className="field__label">
        Search by name
      </label>
      <input
        id="filter-search"
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Type a name"
        autoComplete="off"
      />
    </div>

    <div className="field">
      <label htmlFor="filter-department" className="field__label">
        Department
      </label>
      <select id="filter-department" value={department} onChange={(event) => onDepartmentChange(event.target.value)}>
        <option value={ALL}>All departments</option>
        {departmentOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>

    <div className="field">
      <label htmlFor="filter-status" className="field__label">
        Status
      </label>
      <select id="filter-status" value={status} onChange={(event) => onStatusChange(event.target.value)}>
        <option value={ALL}>All statuses</option>
        {STATUSES.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>

    {hasFilters && (
      <Button variant="text" onClick={onClear} className="filters__clear">
        Clear filters
      </Button>
    )}
  </form>
);

export default FilterBar;
