import { useField } from "formik";

type Option = { label: string; value: string };

type Props = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  as?: "input" | "textarea" | "select";
  options?: Option[];
  required?: boolean;
};

const FormInput = ({ name, label, type = "text", placeholder, as = "input", options, required }: Props) => {
  const [field, meta] = useField(name);
  const hasError = meta.touched && meta.error;

  const baseClasses = `
    w-full rounded-lg border px-3 py-2 text-sm outline-none transition
    ${
      hasError
        ? "border-red-500 focus:ring-2 focus:ring-red-500/30"
        : "border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
    }
  `;

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {as === "select" ? (
        <select {...field} className={baseClasses}>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : as === "textarea" ? (
        <textarea {...field} rows={3} placeholder={placeholder} className={baseClasses} />
      ) : (
        <input {...field} type={type} placeholder={placeholder} className={baseClasses} />
      )}

      {hasError && <p className="text-xs text-red-500">{meta.error}</p>}
    </div>
  );
};

export default FormInput;
