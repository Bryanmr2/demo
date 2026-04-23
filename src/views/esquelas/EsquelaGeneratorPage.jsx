import { useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import EsquelaTemplateCard from "../../components/esquelas/components/EsquelaTemplateCard";
import EsquelaTemplateNight from "../../components/esquelas/templates/EsquelaTemplateNight";
import EsquelaTemplateSky from "../../components/esquelas/templates/EsquelaTemplateSky";
import EsquelaTemplateWarm from "../../components/esquelas/templates/EsquelaTemplateWarm";
import EsquelaTemplateRibbon from "../../components/esquelas/templates/EsquelaTemplateRibbon";
import EsquelaTemplateFloral from "../../components/esquelas/templates/EsquelaTemplateFloral";
import { esquelaTemplates } from "../../components/esquelas/data/esquelaTemplates";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function EsquelaGeneratorPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const ui = useMemo(
    () => ({
      blue: "rgb(38,92,154)",
      blueDark: "rgb(28,74,124)",
      ink: "rgba(15,23,42,.88)",
      inkSoft: "rgba(15,23,42,.62)",
      inkMute: "rgba(15,23,42,.46)",
      line: "rgba(15,23,42,.12)",
      lineSoft: "rgba(15,23,42,.06)",
      page: "#f7f9fc",
      paper: "#fff",
      serif: '"Roboto", system-ui, -apple-system, sans-serif',
      sans: '"Roboto", system-ui, -apple-system, sans-serif',
    }),
    []
  );

  const obituaryData = useMemo(
    () => location.state?.obituaryData ?? null,
    [location.state?.obituaryData]
  );

  const [selected, setSelected] = useState(null);

  const templateComponents = useMemo(
    () => ({
      night: EsquelaTemplateNight,
      sky: EsquelaTemplateSky,
      warm: EsquelaTemplateWarm,
      ribbon: EsquelaTemplateRibbon,
      floral: EsquelaTemplateFloral,
    }),
    []
  );

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        background: ui.paper,
        color: ui.ink,
        fontFamily: ui.sans,
      }}
    >
      <Header isSolid={true} />

      <section className="flex-grow px-3 pb-[64px] pt-[144px] md:pb-[96px] md:pt-[192px]">
        <div className="mx-auto w-full max-w-[1536px]">
          <div className="text-center">
            <p
              className="mb-3 text-[26px] text-[rgba(38,92,154,0.92)] sm:text-[34px] md:text-[44px]"
              style={{ fontFamily: ui.serif }}
            >
              Honramos la vida de:
            </p>

            <h1
              className="m-0 text-[38px] font-bold leading-[1.04] text-[rgb(38,92,154)] sm:text-[52px] md:text-[74px]"
              style={{ fontFamily: ui.serif }}
            >
              {obituaryData.fullName}
            </h1>

            <div className="mx-auto mb-[18px] mt-4 h-[2px] w-[92%] max-w-[820px] bg-[rgba(38,92,154,0.60)] md:h-[3px]" />

            <div
              aria-hidden="true"
              className="mb-[18px] inline-flex items-center gap-[10px] text-[rgba(38,92,154,0.88)]"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-[rgba(38,92,154,0.72)]" />
              <div className="h-[1px] w-[84px] bg-[rgba(38,92,154,0.55)]" />
              <div className="relative h-4 w-[78px] rounded-full border border-[rgba(38,92,154,0.55)] after:absolute after:left-1/2 after:top-1/2 after:h-1.5 after:w-[38px] after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-[rgba(38,92,154,0.30)]" />
              <div className="h-[1px] w-[84px] bg-[rgba(38,92,154,0.55)]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[rgba(38,92,154,0.72)]" />
            </div>

            <p
              className="mb-[26px] text-[22px] text-[rgba(38,92,154,0.92)] sm:text-[28px] md:text-[40px]"
              style={{ fontFamily: ui.serif }}
            >
              Elige el diseño de la esquela:
            </p>

            <div
              role="list"
              aria-label="Diseños de esquela"
              className="grid grid-cols-1 items-start justify-items-center gap-4 px-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4"
            >
              {esquelaTemplates.map((template) => {
                const active = selected === template.id;
                const TemplateComponent =
                  templateComponents[template.componentKey];

                return (
                  <EsquelaTemplateCard
                    key={template.id}
                    active={active}
                    label={template.label}
                    description={template.description}
                    onClick={() => setSelected(template.id)}
                  >
                    <TemplateComponent
                      data={obituaryData}
                      ui={ui}
                      mode="layout"
                    />
                  </EsquelaTemplateCard>
                );
              })}
            </div>

            <div className="mt-8 inline-flex gap-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="h-[42px] rounded-full border border-[rgba(15,23,42,0.16)] bg-[rgba(15,23,42,0.03)] px-[18px] text-sm font-black text-[rgba(15,23,42,0.80)] transition-colors hover:border-[rgba(15,23,42,0.22)] hover:bg-[rgba(15,23,42,0.05)]"
              >
                Regresar
              </button>

              <button
                type="button"
                disabled={!selected}
                onClick={() =>
                  navigate(`/esquelas/editor/${selected}`, {
                    state: {
                      obituaryData,
                    },
                  })
                }
                className="h-[42px] rounded-full border px-[18px] text-sm font-black transition-colors
    disabled:cursor-not-allowed disabled:border-[rgba(15,23,42,0.10)] disabled:bg-[rgba(15,23,42,0.04)] disabled:text-[rgba(15,23,42,0.30)]
    enabled:border-[rgba(38,92,154,0.55)] enabled:bg-[rgba(38,92,154,0.12)] enabled:text-[rgb(38,92,154)] enabled:hover:bg-[rgba(38,92,154,0.16)]"
              >
                Continuar
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
