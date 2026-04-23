import PropTypes from "prop-types";

const STEPS = [
  { id: 1, label: "Cotizador" },
  { id: 2, label: "Detalle" },
  { id: 3, label: "Pago" },
  { id: 4, label: "Comprobante" },
];

function QuoteStepper({ currentStep }) {
  return (
    <div className="mx-auto max-w-[980px] px-2">
      <div className="relative flex items-start justify-between gap-3">
        <div className="absolute left-[6%] right-[6%] top-5 h-px bg-[rgba(11,28,44,0.10)]" />

        {STEPS.map((step) => {
          const isActive = currentStep === step.id;
          const isDone = currentStep > step.id;

          return (
            <div
              key={step.id}
              className="relative z-10 flex min-w-[88px] flex-1 flex-col items-center text-center"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition duration-300 ${
                  isActive
                    ? "border-brand-blue bg-brand-blue text-white shadow-[0_12px_28px_rgba(38,92,154,0.22)]"
                    : isDone
                      ? "border-brand-blue/18 bg-brand-blue/[0.08] text-brand-blue"
                      : "border-[rgba(11,28,44,0.10)] bg-[#F7F3EC] text-ink-soft"
                }`}
              >
                {step.id}
              </div>

              <p
                className={`mt-3 text-sm transition duration-300 ${
                  isActive
                    ? "font-medium text-ink"
                    : isDone
                      ? "text-ink"
                      : "text-ink-soft"
                }`}
              >
                {step.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

QuoteStepper.propTypes = {
  currentStep: PropTypes.number.isRequired,
};

export default QuoteStepper;
