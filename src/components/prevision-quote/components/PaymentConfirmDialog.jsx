import PropTypes from "prop-types";

function PaymentConfirmDialog({ open, amount, onCancel, onConfirm }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#0B1C2C]/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-[460px] rounded-[1.8rem] bg-white p-6 shadow-[0_28px_60px_rgba(11,28,44,0.22)] sm:p-8">
        <p className="text-[11px] uppercase tracking-[0.28em] text-brand-blue/[0.70]">
          Confirmación
        </p>

        <h3 className="mt-4 font-display text-[2rem] leading-[0.96] text-ink">
          Se realizará el pago de anticipo
        </h3>

        <p className="mt-4 text-[1.55rem] font-semibold text-brand-blue">
          {amount}
        </p>

        <p className="mt-4 text-sm leading-7 text-ink-soft">
          Verifica que la información sea correcta antes de continuar con la
          confirmación.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center justify-center rounded-full border border-black/[0.08] bg-white px-6 py-3 text-sm font-medium text-ink transition duration-300 hover:bg-black/[0.03]"
          >
            Cancelar
          </button>

          <button type="button" onClick={onConfirm} className="btn-primary">
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}

PaymentConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  amount: PropTypes.string.isRequired,
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};

export default PaymentConfirmDialog;
