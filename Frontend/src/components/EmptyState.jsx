// Shown when there is nothing to list, or when loading failed.
// Say what happened and what the user can do next (pass the action as children).
const EmptyState = ({ title, message, tone = 'neutral', children }) => (
  <div className={`empty empty--${tone}`} role={tone === 'error' ? 'alert' : undefined}>
    <h3 className="empty__title">{title}</h3>
    {message && <p className="empty__message">{message}</p>}
    {children && <div className="empty__action">{children}</div>}
  </div>
);

export default EmptyState;
