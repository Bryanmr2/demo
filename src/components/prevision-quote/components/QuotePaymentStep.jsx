import { Controller, useFormContext } from "react-hook-form";
import PropTypes from "prop-types";
import QuoteLayoutShell from "./QuoteLayoutShell";

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-ink">{label}</label>
      {children}
    </div>
  );
}

function Input({ field, placeholder, maxLength }) {
  return (
    <input
      {...field}
      placeholder={placeholder}
      maxLength={maxLength}
      className="w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 py-3 text-sm text-ink outline-none transition duration-300 focus:border-brand-blue/40 focus:ring-2 focus:ring-brand-blue/10"
    />
  );
}

function SelectInput({ field, options, placeholder }) {
  return (
    <select
      {...field}
      className="w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 py-3 text-sm text-ink outline-none transition duration-300 focus:border-brand-blue/40 focus:ring-2 focus:ring-brand-blue/10"
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function QuotePaymentStep({
  totalAnticipo,
  paymentMethodOptions,
  onSubmitPayment,
}) {
  const { control, watch, handleSubmit } = useFormContext();

  const acceptsTerms = watch("acceptsTerms");

  return (
    <form onSubmit={handleSubmit(onSubmitPayment)}>
      <QuoteLayoutShell>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <section>
            <p className="text-[11px] uppercase tracking-[0.26em] text-brand-blue/[0.72]">
              Información de pago
            </p>

            <div className="mt-5 grid gap-5">
              <Controller
                name="paymentMethod"
                control={control}
                render={({ field }) => (
                  <Field label="Forma de pago">
                    <SelectInput
                      field={field}
                      options={paymentMethodOptions}
                      placeholder="Selecciona forma de pago"
                    />
                  </Field>
                )}
              />

              <Controller
                name="cardHolder"
                control={control}
                render={({ field }) => (
                  <Field label="Titular tarjetahabiente">
                    <Input field={field} placeholder="Nombre del titular" />
                  </Field>
                )}
              />

              <Controller
                name="cardNumber"
                control={control}
                render={({ field }) => (
                  <Field label="Número de tarjeta">
                    <Input
                      field={field}
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                    />
                  </Field>
                )}
              />

              <div className="grid gap-5 md:grid-cols-[1fr_1fr_1fr]">
                <Controller
                  name="cardMonth"
                  control={control}
                  render={({ field }) => (
                    <Field label="Mes">
                      <Input field={field} placeholder="MM" maxLength={2} />
                    </Field>
                  )}
                />

                <Controller
                  name="cardYear"
                  control={control}
                  render={({ field }) => (
                    <Field label="Año">
                      <Input field={field} placeholder="AA" maxLength={2} />
                    </Field>
                  )}
                />

                <Controller
                  name="cardCvv"
                  control={control}
                  render={({ field }) => (
                    <Field label="Código de seguridad">
                      <Input field={field} placeholder="CVV" maxLength={4} />
                    </Field>
                  )}
                />
              </div>
            </div>
          </section>

          <section className="rounded-[1.5rem] border border-black/[0.06] bg-[#FBF8F3] p-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-brand-blue/[0.72]">
              Confirmación
            </p>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-sm font-medium text-ink">
                  ¿Deseas recibir promociones?
                </p>

                <div className="mt-3 flex gap-6">
                  <label className="flex items-center gap-2 text-sm text-ink">
                    <Controller
                      name="wantsPromos"
                      control={control}
                      render={({ field }) => (
                        <input
                          type="radio"
                          checked={field.value === "SI"}
                          onChange={() => field.onChange("SI")}
                        />
                      )}
                    />
                    Sí
                  </label>

                  <label className="flex items-center gap-2 text-sm text-ink">
                    <Controller
                      name="wantsPromos"
                      control={control}
                      render={({ field }) => (
                        <input
                          type="radio"
                          checked={field.value === "NO"}
                          onChange={() => field.onChange("NO")}
                        />
                      )}
                    />
                    No
                  </label>
                </div>
              </div>

              <label className="flex items-start gap-3 text-sm text-ink">
                <Controller
                  name="acceptsTerms"
                  control={control}
                  render={({ field }) => (
                    <input
                      type="checkbox"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="mt-1"
                    />
                  )}
                />
                <span>
                  Acepto{" "}
                  <span className="font-medium text-brand-blue">
                    Términos y Condiciones
                  </span>
                </span>
              </label>

              <div className="rounded-[1.2rem] bg-white px-5 py-5 text-center">
                <p className="text-[11px] uppercase tracking-[0.22em] text-brand-blue/[0.70]">
                  Total a pagar anticipo
                </p>

                <p className="mt-3 font-display text-[2.2rem] leading-none text-brand-blue">
                  {totalAnticipo}
                </p>
              </div>
            </div>
          </section>
        </div>
      </QuoteLayoutShell>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="submit"
          disabled={!acceptsTerms}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continuar
        </button>
      </div>
    </form>
  );
}

Field.propTypes = {
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

Input.propTypes = {
  field: PropTypes.object.isRequired,
  placeholder: PropTypes.string,
  maxLength: PropTypes.number,
};

SelectInput.propTypes = {
  field: PropTypes.object.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  placeholder: PropTypes.string,
};

QuotePaymentStep.propTypes = {
  totalAnticipo: PropTypes.string.isRequired,
  paymentMethodOptions: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onSubmitPayment: PropTypes.func.isRequired,
};

export default QuotePaymentStep;
