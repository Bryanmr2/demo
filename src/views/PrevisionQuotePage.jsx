import { useEffect, useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import Header from "../components/Header";
import Footer from "../components/Footer";

import QuoteStepper from "../components/prevision-quote/components/QuoteStepper";
import QuoteSelectorStep from "../components/prevision-quote/components/QuoteSelectorStep";
import QuoteDetailsStep from "../components/prevision-quote/components/QuoteDetailsStep";
import QuotePaymentStep from "../components/prevision-quote/components/QuotePaymentStep";
import QuoteReceiptStep from "../components/prevision-quote/components/QuoteReceiptStep";
import PaymentConfirmDialog from "../components/prevision-quote/components/PaymentConfirmDialog";
import {
  DEFAULT_QUOTE_VALUES,
  PAYMENT_METHOD_OPTIONS,
} from "../components/prevision-quote/data/previsionQuoteConstants";
import { usePrevisionPlans } from "../components/prevision-quote/hooks/usePrevisionPlans";
import {
  findPlanById,
  formatCurrency,
  toSelectOptions,
} from "../components/prevision-quote/utils/previsionQuoteMappers";
import { buildQuotePreview } from "../components/prevision-quote/utils/previsionQuoteCalc";

function parseMoneyInput(value) {
  const clean = String(value || "").replace(/[^\d]/g, "");
  if (!clean) return 0;
  return Number(clean) / 100;
}

function maskCardNumber(cardNumber) {
  const digits = String(cardNumber || "").replace(/\s/g, "");
  if (!digits) return "";
  const last4 = digits.slice(-4);
  return `**** **** **** ${last4}`;
}

function PrevisionQuotePage() {
  const methods = useForm({
    defaultValues: DEFAULT_QUOTE_VALUES,
    mode: "onChange",
  });

  const { watch, setValue, resetField } = methods;

  const [currentStep, setCurrentStep] = useState(1);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const city = watch("city");
  const capilla = watch("capilla");
  const planId = watch("planId");
  const parqueId = watch("parqueId");
  const planQty = watch("planQty");
  const periodo = watch("periodo");
  const plazo = watch("plazo");
  const anticipo = watch("anticipo");

  const paymentMethod = watch("paymentMethod");
  const cardHolder = watch("cardHolder");
  const cardNumber = watch("cardNumber");
  const wantsPromos = watch("wantsPromos");
  const acceptsTerms = watch("acceptsTerms");

  const { grouped, loading, error } = usePrevisionPlans(city);

  const planOptions = useMemo(() => {
    return toSelectOptions(grouped.plansByCapilla?.[capilla] || []);
  }, [grouped.plansByCapilla, capilla]);

  const parqueOptions = useMemo(() => {
    return toSelectOptions(grouped.parquePlans || []);
  }, [grouped.parquePlans]);

  const selectedPlan = useMemo(() => {
    return findPlanById(grouped.all, planId);
  }, [grouped.all, planId]);

  const selectedParque = useMemo(() => {
    return findPlanById(grouped.all, parqueId);
  }, [grouped.all, parqueId]);

  useEffect(() => {
    resetField("planId");
    resetField("parqueId");
    resetField("periodo");
    resetField("plazo");
    setValue("anticipo", "");
  }, [city, capilla, resetField, setValue]);

  useEffect(() => {
    if (periodo === "CONTADO") {
      setValue("plazo", "");
    }
  }, [periodo, setValue]);

  const preview = useMemo(() => {
    return buildQuotePreview({
      selectedPlan,
      selectedParque,
      planQty,
      anticipo: parseMoneyInput(anticipo),
      periodo,
      plazo,
    });
  }, [selectedPlan, selectedParque, planQty, anticipo, periodo, plazo]);

  useEffect(() => {
    setValue("totalVenta", formatCurrency(preview.totalVenta));
    setValue("descuentos", formatCurrency(preview.descuentos));
    setValue("total", formatCurrency(preview.total));
    setValue("totalPago", formatCurrency(preview.totalPago));
    setValue("numeroPagos", preview.numeroPagos);
  }, [preview, setValue]);

  const summary = {
    city,
    capilla,
    plan: selectedPlan?.nombre || "",
    planQty,
    parque: selectedParque?.nombre || "",
    periodo,
    plazo: plazo ? `${plazo} meses` : "",
    anticipo: anticipo ? `$ ${anticipo}` : "",
    totalVenta: formatCurrency(preview.totalVenta),
    descuentos: formatCurrency(preview.descuentos),
    total: formatCurrency(preview.total),
    totalPago: formatCurrency(preview.totalPago),
    numeroPagos: preview.numeroPagos || "",
  };

  const canContinueStep1 =
    city && capilla && planId && periodo && (periodo === "CONTADO" || plazo);

  const canContinueStep2 = Boolean(selectedPlan);
  const canContinueStep3 =
    paymentMethod && cardHolder && cardNumber && acceptsTerms;

  const paymentData = {
    paymentMethod:
      PAYMENT_METHOD_OPTIONS.find((item) => item.value === paymentMethod)
        ?.label || "",
    cardHolder,
    maskedCardNumber: maskCardNumber(cardNumber),
    wantsPromos: wantsPromos === "SI" ? "Sí" : "No",
    acceptsTerms,
  };

  function handleOpenConfirm() {
    if (!canContinueStep3) return;
    setIsConfirmOpen(true);
  }

  function handleConfirmPayment() {
    setIsConfirmOpen(false);
    setCurrentStep(4);
  }

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-[#F3EFE4] text-ink">
        <Header />

        <main className="pt-28 pb-24">
          <section className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-14">
            <div className="mx-auto max-w-[980px] text-center">
              <p className="text-[11px] uppercase tracking-[0.30em] text-brand-blue/[0.72]">
                Cotizador
              </p>

              <h1 className="mt-4 font-display text-[2.6rem] leading-[0.94] text-ink sm:text-[3.6rem] lg:text-[4.4rem]">
                Cotiza tu plan
                <span className="block text-brand-blue">
                  de forma clara y profesional.
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-[760px] text-base leading-8 text-ink-soft sm:text-lg">
                Configura el servicio, revisa el detalle visual del plan,
                confirma el pago y obtén tu comprobante en un flujo limpio y
                bien organizado.
              </p>
            </div>

            <div className="mt-12">
              <QuoteStepper currentStep={currentStep} />
            </div>

            {currentStep === 1 && (
              <>
                <div className="mt-12">
                  <QuoteSelectorStep
                    planOptions={planOptions}
                    parqueOptions={parqueOptions}
                    loading={loading}
                    error={error}
                  />
                </div>

                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    disabled={!canContinueStep1}
                    className="btn-primary min-w-[100px] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Continuar
                  </button>
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <div className="mt-12">
                  <QuoteDetailsStep
                    capilla={capilla}
                    planName={selectedPlan?.nombre || ""}
                    parqueName={selectedParque?.nombre || ""}
                  />
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="inline-flex items-center justify-center rounded-full border border-brand-blue/[0.16] bg-white px-6 py-3 text-sm font-medium text-brand-blue transition duration-300 hover:bg-brand-blue/[0.05]"
                  >
                    Regresar
                  </button>

                  <button
                    type="button"
                    disabled={!canContinueStep2}
                    onClick={() => setCurrentStep(3)}
                    className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Continuar
                  </button>
                </div>
              </>
            )}

            {currentStep === 3 && (
              <>
                <div className="mt-12">
                  <QuotePaymentStep
                    totalAnticipo={summary.anticipo || formatCurrency(0)}
                    paymentMethodOptions={PAYMENT_METHOD_OPTIONS}
                    onSubmitPayment={handleOpenConfirm}
                  />
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="inline-flex items-center justify-center rounded-full border border-brand-blue/[0.16] bg-white px-6 py-3 text-sm font-medium text-brand-blue transition duration-300 hover:bg-brand-blue/[0.05]"
                  >
                    Regresar
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenConfirm}
                    disabled={!canContinueStep3}
                    className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Continuar
                  </button>
                </div>
              </>
            )}

            {currentStep === 4 && (
              <>
                <div className="mt-12">
                  <QuoteReceiptStep
                    summary={summary}
                    paymentData={paymentData}
                  />
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="btn-primary"
                  >
                    Nueva cotización
                  </button>
                </div>
              </>
            )}
          </section>
        </main>

        <Footer />

        <PaymentConfirmDialog
          open={isConfirmOpen}
          amount={summary.anticipo || formatCurrency(0)}
          onCancel={() => setIsConfirmOpen(false)}
          onConfirm={handleConfirmPayment}
        />
      </div>
    </FormProvider>
  );
}

export default PrevisionQuotePage;
