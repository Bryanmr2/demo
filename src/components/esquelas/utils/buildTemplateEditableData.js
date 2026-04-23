import { ESQUELA_TEMPLATE_FIELDS } from "../config/esquelaTemplateFields";

export function buildTemplateEditableData(templateId, baseData = {}) {
  const fields = ESQUELA_TEMPLATE_FIELDS[templateId] || [];

  const templateDefaults = fields.reduce((acc, field) => {
    acc[field.name] =
      baseData[field.name] !== undefined
        ? baseData[field.name]
        : (field.defaultValue ?? "");

    return acc;
  }, {});

  return {
    ...baseData,
    ...templateDefaults,
  };
}
