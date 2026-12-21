import { ALL } from '../utils/constants.js';
import { plural } from '../utils/format.js';

// Number of students in each department, as horizontal bars.
// Bar length shows the count, and the count is written next to each bar.
// Clicking a row filters the list below (click again to clear).
const DepartmentBars = ({ departments, selected, onSelect }) => {
  const largest = Math.max(...departments.map((item) => item.count), 1);

  return (
    <section className="panel" aria-labelledby="departments-title">
      <h2 className="panel__title" id="departments-title">
        Students by department
      </h2>

      {departments.length === 0 ? (
        <p className="panel__note">Department counts appear here once you add students.</p>
      ) : (
        <ul className="bars">
          {departments.map(({ department, count }) => {
            const isSelected = selected === department;
            return (
              <li key={department}>
                <button
                  type="button"
                  className={`bars__row${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  title={`${department}: ${plural(count, 'student')}`}
                  onClick={() => onSelect(isSelected ? ALL : department)}
                >
                  <span className="bars__label">{department}</span>
                  <span className="bars__track" aria-hidden="true">
                    <span className="bars__fill" style={{ width: `${(count / largest) * 100}%` }} />
                  </span>
                  <span className="bars__count">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default DepartmentBars;
