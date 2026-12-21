import Button from './Button.jsx';
import Highlight from './Highlight.jsx';
import StatusBadge from './StatusBadge.jsx';
import { formatYear } from '../utils/format.js';

// The list of students. On a wide screen it is a table; on a phone the CSS turns
// every row into a small card (the data-label text becomes the label of each value).
const StudentTable = ({ students, searchTerm, onEdit, onDelete }) => (
  <div className="table-wrap">
    <table className="students-table">
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Phone</th>
          <th scope="col">Department</th>
          <th scope="col">Year</th>
          <th scope="col">Status</th>
          <th scope="col">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td className="cell-name">
              <span className="student-name">
                <Highlight text={student.name} query={searchTerm} />
              </span>
              <span className="student-email">{student.email}</span>
            </td>
            <td data-label="Phone">{student.phone || '—'}</td>
            <td data-label="Department">{student.department}</td>
            <td data-label="Year">{formatYear(student.year_of_study)}</td>
            <td data-label="Status">
              <StatusBadge status={student.status} />
            </td>
            <td className="cell-actions">
              <Button variant="text" onClick={() => onEdit(student)} aria-label={`Edit ${student.name}`}>
                Edit
              </Button>
              <Button variant="text-danger" onClick={() => onDelete(student)} aria-label={`Delete ${student.name}`}>
                Delete
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default StudentTable;
