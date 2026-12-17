import './input.css';

export const Input = ({
  label = 'Email Address',
  placeholder = 'Enter your email',
  value,
  disabled = false,
  error = false,
  type = 'text',
  onChange,
  ...props
}) => {
  return (
    <div className="storybook-input-wrapper">
      <label className="storybook-input-label">
        {label}
      </label>

      <input
        className={`storybook-input ${error ? 'storybook-input-error' : ''}`}
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={onChange}
        {...props}
      />

      {error && (
        <span className="storybook-input-message">
          Please enter a valid value.
        </span>
      )}
    </div>
  );
};
