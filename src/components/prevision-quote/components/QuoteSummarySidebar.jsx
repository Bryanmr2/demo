import PropTypes from "prop-types";

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/10 py-3">
      <span className="text-sm text-white/60">{label}</span>
      <span className="text-sm font-medium text-white">{value || "—"}</span>
    </div>
  );
}

Row.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

function QuoteSummarySidebar({ summary }) {
  return (
    <aside className="rounded-[1.8rem] bg-brand-deep p-6 text-white shadow-[0_20px_48px_rgba(11,28,44,0.18)] xl:sticky xl:top-28">
      <p className="text-[11px] uppercase tracking-[0.28em] text-white/50">
        Resumen
      </p>

      <h3 className="mt-3 font-display text-[1.7rem] leading-none">
        Tu cotización
      </h3>

      <div className="mt-5">
        <Row label="Ciudad" value={summary.city} />
        <Row label="Capilla" value={summary.capilla} />
        <Row label="Plan" value={summary.plan} />
        <Row label="Cantidad" value={summary.planQty} />
        <Row label="Parque" value={summary.parque} />
        <Row label="Periodo" value={summary.periodo} />
        <Row label="Plazo" value={summary.plazo} />
        <Row label="Anticipo" value={summary.anticipo} />
        <Row label="Total venta" value={summary.totalVenta} />
        <Row label="Descuentos" value={summary.descuentos} />
        <Row label="Total" value={summary.total} />
        <Row label="Total pago" value={summary.totalPago} />
        <Row label="No. pagos" value={summary.numeroPagos} />
      </div>
    </aside>
  );
}

QuoteSummarySidebar.propTypes = {
  summary: PropTypes.shape({
    city: PropTypes.string,
    capilla: PropTypes.string,
    plan: PropTypes.string,
    planQty: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    parque: PropTypes.string,
    periodo: PropTypes.string,
    plazo: PropTypes.string,
    anticipo: PropTypes.string,
    totalVenta: PropTypes.string,
    descuentos: PropTypes.string,
    total: PropTypes.string,
    totalPago: PropTypes.string,
    numeroPagos: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
};

export default QuoteSummarySidebar;
