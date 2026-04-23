import { PLAN_NAMES_BY_CAPILLA } from "../data/previsionQuoteConstants";

export function normalizePlan(rawPlan) {
  return {
    id: String(rawPlan.id_Plan),
    nombre: rawPlan.Nombre || "",
    tipo: rawPlan.Tipo || "",
    precioLista: Number(rawPlan.PrecioLista || 0),
    precioOnline: Number(rawPlan.PrecioOnline || 0),
    precioFin: Number(rawPlan.PrecioFin || 0),
    ataud: rawPlan.Ataud || "",
    urna: rawPlan.Urna || "",
  };
}

export function groupPlans(rawPlans) {
  const normalized = rawPlans.map(normalizePlan);

  const parquePlans = normalized.filter((item) => item.tipo === "PARQUE");

  const plansByCapilla = Object.entries(PLAN_NAMES_BY_CAPILLA).reduce(
    (acc, [capilla, validNames]) => {
      acc[capilla] = normalized.filter((item) =>
        validNames.includes(item.nombre),
      );
      return acc;
    },
    {},
  );

  return {
    all: normalized,
    plansByCapilla,
    parquePlans,
  };
}

export function toSelectOptions(items) {
  return items.map((item) => ({
    value: item.id,
    label: item.nombre,
  }));
}

export function findPlanById(items, id) {
  if (!id) return null;
  return items.find((item) => item.id === String(id)) || null;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
  }).format(Number(value || 0));
}
