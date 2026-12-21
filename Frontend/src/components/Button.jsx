// Reusable button.
// variant: 'primary' | 'secondary' | 'danger' | 'text' | 'text-danger'
const Button = ({ variant = 'primary', type = 'button', className = '', children, ...props }) => (
  <button type={type} className={`btn btn--${variant} ${className}`.trim()} {...props}>
    {children}
  </button>
);

export default Button;
