import { ALL } from '../utils/constants.js';

// Total students, plus how many are Active and Inactive.
// Clicking Active or Inactive filters the list below (click again to clear).
const HeadcountPanel = ({ stats, statusFilter, onStatusSelect }) => {
  const { total, active, inactive } = stats;

  const rows = [
    { status: 'Active', count: active },
    { status: 'Inactive', count: inactive },
  ];

  return (
    <section className="panel" aria-labelledby="headcount-title">
      <h2 className="panel__title" id="headcount-title">
        Total students
      </h2>
      <p className="headcount__total">{total}</p>

      {/* One bar split in two: green is Active, grey is Inactive. */}
      <div className="split" role="img" aria-label={`${active} active and ${inactive} inactive students`}>
        {active > 0 && <span className="split__segment split__segment--active" style={{ flexGrow: active }} />}
        {inactive > 0 && <span className="split__segment split__segment--inactive" style={{ flexGrow: inactive }} />}
      </div>

      <ul className="legend">
        {rows.map(({ status, count }) => {
          const selected = statusFilter === status;
          return (
            <li key={status}>
              <button
                type="button"
                className={`legend__row${selected ? ' is-selected' : ''}`}
                aria-pressed={selected}
                onClick={() => onStatusSelect(selected ? ALL : status)}
              >
                <span className={`legend__swatch legend__swatch--${status.toLowerCase()}`} aria-hidden="true" />
                <span className="legend__label">{status}</span>
                <span className="legend__count">{count}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default HeadcountPanel;
