import PropTypes from "prop-types";

function shouldRenderField(field, editableData) {
  if (!field.showWhen) return true;

  const { field: dependencyField, is, in: inValues, not } = field.showWhen;
  const currentValue = editableData?.[dependencyField];

  if (is !== undefined) {
    return currentValue === is;
  }

  if (Array.isArray(inValues)) {
    return inValues.includes(currentValue);
  }

  if (not !== undefined) {
    return currentValue !== not;
  }

  return true;
}

function EsquelaEditorDynamicFields({
  fields = [],
  editableData = {},
  onChange,
}) {
  const visibleFields = fields.filter((field) => {
    if (field.name === "layoutVariant") return false;
    return shouldRenderField(field, editableData);
  });

  const labelClasses = "block text-sm font-bold text-slate-600 mb-1.5";
  const inputClasses =
    "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[#1f3c88] focus:ring-4 focus:ring-[#1f3c88]/15 placeholder:text-slate-400";
  const helperClasses = "mt-1.5 text-[11.5px] leading-tight text-slate-500";

  return (
    <div className="flex flex-col gap-4">
      {visibleFields.map((field) => {
        const value = editableData[field.name] ?? "";
        const handleFieldChange = onChange(field.name);

        return (
          <div key={field.name} className="w-full">
            <label htmlFor={field.name} className={labelClasses}>
              {field.label}
            </label>

            {field.type === "select" ? (
              <select
                id={field.name}
                value={value}
                onChange={handleFieldChange}
                className={inputClasses}
              >
                {(field.options || []).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea
                id={field.name}
                value={value}
                onChange={handleFieldChange}
                rows={field.rows || 3}
                placeholder={field.placeholder || ""}
                className={`${inputClasses} resize-y`}
              />
            ) : (
              <input
                type="text"
                id={field.name}
                value={value}
                onChange={handleFieldChange}
                placeholder={field.placeholder || ""}
                className={inputClasses}
              />
            )}

            {field.helperText && (
              <p className={helperClasses}>{field.helperText}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

EsquelaEditorDynamicFields.propTypes = {
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string,
      helperText: PropTypes.string,
      placeholder: PropTypes.string,
      options: PropTypes.arrayOf(
        PropTypes.shape({
          value: PropTypes.string.isRequired,
          label: PropTypes.string.isRequired,
        })
      ),
      rows: PropTypes.number,
      showWhen: PropTypes.object,
    })
  ),
  editableData: PropTypes.object,
  onChange: PropTypes.func.isRequired,
};

export default EsquelaEditorDynamicFields;
