import PropTypes from "prop-types";
import QuoteLayoutShell from "./QuoteLayoutShell";
import QuoteCarousel from "./QuoteCarousel";
import {
  CAPILLA_GALLERY,
  PLAN_VISUAL_DETAILS,
} from "../data/previsionQuoteVisualData";

function QuoteDetailsStep({ capilla, planName, parqueName }) {
  const gallery = CAPILLA_GALLERY[capilla] || [];
  const visualPlan = PLAN_VISUAL_DETAILS[capilla]?.[planName] || null;

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_1fr]">
      <QuoteCarousel images={gallery} title={capilla} />

      <QuoteLayoutShell>
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <section>
            <p className="text-[11px] uppercase tracking-[0.26em] text-brand-blue/[0.72]">
              Plan
            </p>

            <h2 className="mt-3 font-display text-[2rem] leading-[0.95] text-ink">
              {planName || "Selecciona un plan"}
            </h2>

            {visualPlan ? (
              <>
                <p className="mt-5 text-sm font-medium text-ink">
                  Servicios que incluye tu plan
                </p>

                <div className="mt-4 grid gap-3">
                  {visualPlan.includedServices.map((service) => (
                    <div
                      key={service}
                      className="flex items-center gap-3 rounded-[1rem] border border-black/[0.06] bg-[#FBF8F3] px-4 py-3"
                    >
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue/[0.08] text-brand-blue">
                        <svg
                          viewBox="0 0 20 20"
                          className="h-3.5 w-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                        >
                          <path d="M4.5 10.5 8 14l7.5-8" />
                        </svg>
                      </span>

                      <p className="text-sm text-ink">{service}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  <div className="rounded-[1.4rem] border border-black/[0.06] bg-[#FBF8F3] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-brand-blue/[0.72]">
                      Ataúd
                    </p>

                    <img
                      src={visualPlan.ataudImage}
                      alt="Ataúd incluido"
                      className="mt-4 h-[180px] w-full object-contain"
                    />
                  </div>

                  <div className="rounded-[1.4rem] border border-black/[0.06] bg-[#FBF8F3] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-brand-blue/[0.72]">
                      Urna
                    </p>

                    <img
                      src={visualPlan.urnaImage}
                      alt="Urna incluida"
                      className="mt-4 h-[180px] w-full object-contain"
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-6 rounded-[1.2rem] border border-dashed border-black/[0.08] bg-[#FBF8F3] px-5 py-6">
                <p className="text-sm leading-7 text-ink-soft">
                  Aún no hay detalle visual configurado para esta combinación.
                </p>
              </div>
            )}
          </section>

          <section className="rounded-[1.4rem] border border-black/[0.06] bg-[#FBF8F3] p-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-brand-blue/[0.72]">
              Parque funerario
            </p>

            <h3 className="mt-3 font-display text-[1.6rem] leading-none text-ink">
              {parqueName || "Sin parque seleccionado"}
            </h3>

            <div className="mt-6 flex h-[260px] items-center justify-center rounded-[1.2rem] border border-dashed border-black/[0.08] bg-white">
              <p className="text-sm text-ink-soft">Vista de parque pendiente</p>
            </div>
          </section>
        </div>
      </QuoteLayoutShell>
    </div>
  );
}

QuoteDetailsStep.propTypes = {
  capilla: PropTypes.string,
  planName: PropTypes.string,
  parqueName: PropTypes.string,
};

export default QuoteDetailsStep;
