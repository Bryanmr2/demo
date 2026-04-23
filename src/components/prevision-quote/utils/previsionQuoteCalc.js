function toNumber(value) {
  const parsed = Number(String(value || "").replace(/[^\d.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function getNumeroPagos(periodo, plazo) {
  const months = Number(plazo || 0);

  if (!periodo || !months) return "";
  if (periodo === "CONTADO") return "";
  if (periodo === "MENSUAL") return String(months);
  if (periodo === "QUINCENAL") return String(months * 2);
  if (periodo === "SEMANAL") return String(months * 4);

  return "";
}

export function buildQuotePreview({
  selectedPlan,
  selectedParque,
  planQty,
  anticipo,
  periodo,
  plazo,
}) {
  const qty = Number(planQty || 1);
  const anticipoValue = toNumber(anticipo);

  const planLista = selectedPlan ? selectedPlan.precioLista * qty : 0;
  const planOnline = selectedPlan ? selectedPlan.precioOnline * qty : 0;

  const parqueLista = selectedParque ? selectedParque.precioLista : 0;
  const parqueOnline = selectedParque ? selectedParque.precioOnline : 0;

  const totalVenta = planLista + parqueLista;
  const total = planOnline + parqueOnline;
  const descuentos = Math.max(totalVenta - total, 0);
  const totalPago = Math.max(total - anticipoValue, 0);
  const numeroPagos = getNumeroPagos(periodo, plazo);

  return {
    totalVenta,
    descuentos,
    total,
    totalPago,
    numeroPagos,
  };
}
