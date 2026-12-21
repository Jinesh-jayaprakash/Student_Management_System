// The word is always shown next to the dot, so the status never depends on colour alone.
const StatusBadge = ({ status }) => (
  <span className={`status status--${status.toLowerCase()}`}>
    <span className="status__dot" aria-hidden="true" />
    {status}
  </span>
);

export default StatusBadge;
