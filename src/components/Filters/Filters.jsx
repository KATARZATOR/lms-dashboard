import { Search, ChevronDown, Plus } from 'lucide-react';
import './Filters.css';

function Filters({ placeholder, filterLabel, options = [], departments, onApply, onReset }) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    onApply?.({
      search: formData.get('search').trim(),
      filter: formData.get('filter'),
      department: formData.get('department') || '',
    });
  }

  return (
    <form className="filters" onSubmit={handleSubmit} onReset={() => onReset?.()}>
      <div className="filters__search">
        <Search size={16} strokeWidth={1.75} />

        <input type="search" name="search" placeholder={placeholder} aria-label={placeholder} />
      </div>

      <div className="filters__controls">
        <div className="filters__select-wrapper">
          <select
            name="filter"
            className="filters__select"
            aria-label={filterLabel}
            defaultValue=""
          >
            <option value="">{filterLabel}: All</option>

            {options.map((option) => (
              <option key={option} value={option}>
                {filterLabel}: {option}
              </option>
            ))}
          </select>

          <ChevronDown size={16} className="filters__select-icon" />
        </div>

        {departments && (
          <details className="filters__more">
            <summary className="filters__more-button">
              More
              <Plus size={18} />
            </summary>

            <div className="filters__more-panel">
              <label htmlFor="department">Department</label>

              <select
                id="department"
                name="department"
                defaultValue=""
                className="filters__department"
              >
                <option value="">All departments</option>

                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </div>
          </details>
        )}

        <button type="reset" className="filters__reset">
          Reset
        </button>

        <button type="submit" className="filters__apply">
          Apply
        </button>
      </div>
    </form>
  );
}

export default Filters;
