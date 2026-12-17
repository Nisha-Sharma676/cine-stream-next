import './button.css';

export const Button = ({
  primary = false,
  backgroundColor,
  size = 'medium',
  label = 'Button',
  disabled = false,
  ...props
}) => {
  const mode = primary
    ? 'storybook-button--primary'
    : 'storybook-button--secondary';

  return (
    <button
      type="button"
      className={`storybook-button storybook-button--${size} ${mode}`}
      style={{ backgroundColor }}
      disabled={disabled}
      {...props}
    >
      {label}
    </button>
  );
};
