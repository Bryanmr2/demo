import { Controller, useFormContext } from "react-hook-form";
import PropTypes from "prop-types";
import QuoteLayoutShell from "./QuoteLayoutShell";

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="mb-2.5 block text-sm font-medium text-ink">
        {label}
      </label>

      {children}

      {hint ? (
        <p className="mt-2 text-xs leading-5 text-ink-soft">{hint}</p>
      ) : null}
    </div>
  );
}

function SelectInput({ field, options, placeholder, disabled = false }) {
  return (
    <select
      {...field}
      disabled={disabled}
      className="w-full rounded-[1rem] border border-[rgba(11,28,44,0.08)] bg-white px-4 py-3.5 text-sm text-ink outline-none transition duration-300 focus:border-brand-blue/30 focus:ring-4 focus:ring-brand-blue/[0.08] disabled:cursor-not-allowed disabled:bg-[rgba(11,28,44,0.03)]"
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

function ReadOnlyInput({ field, placeholder }) {
  return (
    <input
      {...field}
      readOnly
      placeholder={placeholder}
      className="w-full rounded-[1rem] border border-[rgba(11,28,44,0.08)] bg-[rgba(11,28,44,0.035)] px-4 py-3.5 text-sm text-ink-soft outline-none placeholder:text-ink-soft"
    />
  );
}

function SectionCard({ eyebrow, title, icon, children }) {
  return (
    <section className="rounded-[1.7rem] border border-white/10 bg-[#F7F3EC] p-6 shadow-[0_18px_40px_rgba(11,28,44,0.10)] sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-brand-blue/[0.70]">
            {eyebrow}
          </p>

          <h2 className="mt-3 font-display text-[1.95rem] leading-none text-ink sm:text-[2.15rem]">
            {title}
          </h2>
        </div>

        <div className="hidden h-12 w-12 items-center justify-center rounded-full border border-brand-blue/[0.08] bg-brand-blue/[0.05] text-brand-blue sm:inline-flex">
          {icon}
        </div>
      </div>

      <div className="mt-8">{children}</div>
    </section>
  );
}

function QuoteSelectorStep({ planOptions, parqueOptions, loading, error }) {
  const { control, watch } = useFormContext();

  const city = watch("city");
  const capilla = watch("capilla");
  const planId = watch("planId");
  const periodo = watch("periodo");

  const paymentEnabled = Boolean(planId);
  const plazoEnabled = paymentEnabled && periodo && periodo !== "CONTADO";

  return (
    <QuoteLayoutShell>
      <div className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
        <SectionCard
          eyebrow="Servicio"
          title="Configura tu plan"
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 19h16" />
              <path d="M6 19V9l6-4 6 4v10" />
              <path d="M10 13h4" />
            </svg>
          }
        >
          <div className="grid gap-6">
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Field label="Ciudad">
                  <SelectInput
                    field={field}
                    options={[
                      { value: "HERMOSILLO", label: "HERMOSILLO" },
                      { value: "OBREGON", label: "OBREGON" },
                    ]}
                    placeholder="Selecciona ciudad"
                  />
                </Field>
              )}
            />

            <Controller
              name="capilla"
              control={control}
              render={({ field }) => (
                <Field label="Capilla">
                  <SelectInput
                    field={field}
                    options={[
                      { value: "SUCURSAL", label: "SUCURSAL" },
                      { value: "BASICO", label: "BASICO" },
                      { value: "PLATINO", label: "PLATINO" },
                      { value: "ORO", label: "ORO" },
                    ]}
                    placeholder="Selecciona capilla"
                    disabled={!city}
                  />
                </Field>
              )}
            />

            <div className="grid gap-6 md:grid-cols-[1fr_150px]">
              <Controller
                name="planId"
                control={control}
                render={({ field }) => (
                  <Field
                    label="Plan"
                    hint={
                      !city
                        ? "Primero selecciona ciudad."
                        : !capilla
                          ? "Primero selecciona capilla."
                          : loading
                            ? "Cargando planes..."
                            : error
                              ? error
                              : ""
                    }
                  >
                    <SelectInput
                      field={field}
                      options={planOptions}
                      placeholder="Selecciona plan"
                      disabled={
                        !city || !capilla || loading || !planOptions.length
                      }
                    />
                  </Field>
                )}
              />

              <Controller
                name="planQty"
                control={control}
                render={({ field }) => (
                  <Field label="Cantidad">
                    <SelectInput
                      field={field}
                      options={[
                        { value: "1", label: "1" },
                        { value: "2", label: "2" },
                        { value: "3", label: "3" },
                        { value: "4", label: "4" },
                        { value: "5", label: "5" },
                      ]}
                      placeholder="Cantidad"
                    />
                  </Field>
                )}
              />
            </div>

            <Controller
              name="parqueId"
              control={control}
              render={({ field }) => (
                <Field label="Parque">
                  <SelectInput
                    field={field}
                    options={parqueOptions}
                    placeholder="Selecciona parque"
                    disabled={!city || !parqueOptions.length}
                  />
                </Field>
              )}
            />
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Pago"
          title="Define condiciones"
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect x="3" y="6" width="18" height="12" rx="2" />
              <path d="M3 10h18" />
            </svg>
          }
        >
          <div className="grid gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Controller
                name="periodo"
                control={control}
                render={({ field }) => (
                  <Field label="Periodo">
                    <SelectInput
                      field={field}
                      options={[
                        { value: "SEMANAL", label: "Semanal" },
                        { value: "QUINCENAL", label: "Quincenal" },
                        { value: "MENSUAL", label: "Mensual" },
                        { value: "CONTADO", label: "Contado" },
                      ]}
                      placeholder="Selecciona periodo"
                      disabled={!paymentEnabled}
                    />
                  </Field>
                )}
              />

              <Controller
                name="plazo"
                control={control}
                render={({ field }) => (
                  <Field
                    label="Plazo"
                    hint={
                      periodo === "CONTADO" ? "En contado no aplica plazo." : ""
                    }
                  >
                    <SelectInput
                      field={field}
                      options={[
                        { value: "12", label: "12 meses" },
                        { value: "24", label: "24 meses" },
                        { value: "36", label: "36 meses" },
                      ]}
                      placeholder="Selecciona plazo"
                      disabled={!plazoEnabled}
                    />
                  </Field>
                )}
              />
            </div>

            <Controller
              name="anticipo"
              control={control}
              render={({ field }) => (
                <Field label="Anticipo">
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-ink-soft">
                      $
                    </span>

                    <input
                      value={field.value}
                      onChange={(e) => {
                        const clean = e.target.value.replace(/[^\d]/g, "");

                        if (!clean) {
                          field.onChange("");
                          return;
                        }

                        const number = Number(clean) / 100;

                        const formatted = new Intl.NumberFormat("es-MX", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        }).format(number);

                        field.onChange(formatted);
                      }}
                      placeholder="0.00"
                      className="w-full rounded-[1rem] border border-[rgba(11,28,44,0.08)] bg-white py-3.5 pl-8 pr-4 text-sm text-ink outline-none transition duration-300 focus:border-brand-blue/30 focus:ring-4 focus:ring-brand-blue/[0.08]"
                    />
                  </div>
                </Field>
              )}
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Controller
                name="totalVenta"
                control={control}
                render={({ field }) => (
                  <Field label="Total venta">
                    <ReadOnlyInput field={field} placeholder="Calculado" />
                  </Field>
                )}
              />

              <Controller
                name="descuentos"
                control={control}
                render={({ field }) => (
                  <Field label="Descuentos">
                    <ReadOnlyInput field={field} placeholder="Calculado" />
                  </Field>
                )}
              />

              <Controller
                name="total"
                control={control}
                render={({ field }) => (
                  <Field label="Total">
                    <ReadOnlyInput field={field} placeholder="Calculado" />
                  </Field>
                )}
              />

              <Controller
                name="totalPago"
                control={control}
                render={({ field }) => (
                  <Field label="Total pago">
                    <ReadOnlyInput field={field} placeholder="Calculado" />
                  </Field>
                )}
              />

              <div className="md:col-span-2">
                <Controller
                  name="numeroPagos"
                  control={control}
                  render={({ field }) => (
                    <Field label="No. pagos">
                      <ReadOnlyInput field={field} placeholder="Calculado" />
                    </Field>
                  )}
                />
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    </QuoteLayoutShell>
  );
}

Field.propTypes = {
  label: PropTypes.string.isRequired,
  hint: PropTypes.string,
  children: PropTypes.node.isRequired,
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
  disabled: PropTypes.bool,
};

ReadOnlyInput.propTypes = {
  field: PropTypes.object.isRequired,
  placeholder: PropTypes.string,
};

SectionCard.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  icon: PropTypes.node,
  children: PropTypes.node.isRequired,
};

QuoteSelectorStep.propTypes = {
  planOptions: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  parqueOptions: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
};

export default QuoteSelectorStep;
