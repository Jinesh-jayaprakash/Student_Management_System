// A label, an input (passed as children) and its error message.
// `id` must match the id of the input inside, so the label is connected to it.
const FormField = ({ id, label, error, optional = false, full = false, children }) => (
  <div className={`field${error ? ' field--invalid' : ''}${full ? ' field--full' : ''}`}>
    <label htmlFor={id} className="field__label">
      {label}
      {optional && <span className="field__optional"> (optional)</span>}
    </label>
    {children}
    {error && (
      <p className="field__error" id={`${id}-error`}>
        {error}
      </p>
    )}
  </div>
);

export default FormField;
