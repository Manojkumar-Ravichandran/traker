// components/ui/Input.js
export default function Input({ name, ...props }) {
  return <input name={name} {...props} className="input" />;
}