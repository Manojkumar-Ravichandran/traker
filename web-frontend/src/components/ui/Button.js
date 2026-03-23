// components/ui/Button.js
export default function Button({ children, variant = "primary", ...props }) {
  return (
    <button {...props} className={`btn btn-${variant}`}>
      {children}
    </button>
  );
}