import PropTypes from "prop-types";
import QuoteLayoutShell from "./QuoteLayoutShell";

function ReceiptRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-black/[0.06] py-3">
      <span className="text-sm text-ink-soft">{label}</span>
      <span className="text-sm font-medium text-ink">{value || "—"}</span>
    </div>
  );
}

function QuoteReceiptStep({ summary, paymentData }) {
  return (
    <QuoteLayoutShell>
      <p className="text-[11px] uppercase tracking-[0.28em] text-brand-blue/[0.72]">
        Comprobante
      </p>

      <h2 className="mt-3 font-display text-[2.2rem] leading-[0.95] text-ink">
        Compra registrada correctamente
      </h2>

      <p className="mt-4 max-w-[760px] text-sm leading-7 text-ink-soft sm:text-base">
        Este resumen concentra la información principal del servicio solicitado
        y del pago confirmado.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section className="rounded-[1.4rem] border border-black/[0.06] bg-[#FBF8F3] p-5">
          <p className="text-sm font-medium text-ink">Datos del servicio</p>

          <div className="mt-4">
            <ReceiptRow label="Ciudad" value={summary.city} />
            <ReceiptRow label="Capilla" value={summary.capilla} />
            <ReceiptRow label="Plan" value={summary.plan} />
            <ReceiptRow label="Cantidad" value={summary.planQty} />
            <ReceiptRow label="Parque" value={summary.parque} />
            <ReceiptRow label="Periodo" value={summary.periodo} />
            <ReceiptRow label="Plazo" value={summary.plazo} />
            <ReceiptRow label="Anticipo" value={summary.anticipo} />
            <ReceiptRow label="Total venta" value={summary.totalVenta} />
            <ReceiptRow label="Descuentos" value={summary.descuentos} />
            <ReceiptRow label="Total" value={summary.total} />
            <ReceiptRow label="Total pago" value={summary.totalPago} />
            <ReceiptRow label="No. pagos" value={summary.numeroPagos} />
          </div>
        </section>

        <section className="rounded-[1.4rem] border border-black/[0.06] bg-[#FBF8F3] p-5">
          <p className="text-sm font-medium text-ink">Datos del pago</p>

          <div className="mt-4">
            <ReceiptRow
              label="Forma de pago"
              value={paymentData.paymentMethod}
            />
            <ReceiptRow label="Titular" value={paymentData.cardHolder} />
            <ReceiptRow label="Tarjeta" value={paymentData.maskedCardNumber} />
            <ReceiptRow label="Promociones" value={paymentData.wantsPromos} />
            <ReceiptRow
              label="Términos aceptados"
              value={paymentData.acceptsTerms ? "Sí" : "No"}
            />
          </div>
        </section>
      </div>
    </QuoteLayoutShell>
  );
}

ReceiptRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

QuoteReceiptStep.propTypes = {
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
  paymentData: PropTypes.shape({
    paymentMethod: PropTypes.string,
    cardHolder: PropTypes.string,
    maskedCardNumber: PropTypes.string,
    wantsPromos: PropTypes.string,
    acceptsTerms: PropTypes.bool,
  }).isRequired,
};

export default QuoteReceiptStep;
