import "../App.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const AvisoPrivacidad = () => {
  return (
    <div className="min-h-screen bg-[#faf9f6] font-sans text-slate-600 selection:bg-blue-100 selection:text-blue-900">
      <Header isSolid={true} />

      <div className="px-6 pb-10 pt-36 text-center md:pt-40">
        <h1 className="mb-6 font-serif text-4xl font-bold tracking-tight text-[#12233a] md:text-5xl">
          Aviso de Privacidad
        </h1>
        <div className="mx-auto h-1 w-16 rounded-full bg-blue-800 opacity-80"></div>
      </div>

      <main className="mx-auto max-w-4xl px-6 pb-16 md:pb-24">
        <div className="space-y-12 text-base leading-relaxed md:text-lg">
          <section className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100 space-y-2 text-left text-slate-800">
            <p>
              <strong>GRUPO FUNERARIO SAN MARTIN</strong>, ubicado en
              Hermosillo, Sonora, México,
            </p>
            <p>
              y portal de internet{" "}
              <a
                href="https://funerariasanmartin.com.mx/"
                className="font-medium text-blue-800 underline decoration-blue-300 transition hover:text-blue-600 hover:decoration-blue-600"
              >
                https://funerariasanmartin.com.mx/
              </a>
            </p>
            <p>
              es el responsable del uso y protección de sus datos personales, y
              al respecto le informamos lo siguiente:
            </p>
          </section>

          <section>
            <h2 className="mb-5 font-serif text-2xl font-bold text-[#12233a]">
              ¿Para qué fines utilizaremos sus datos personales?
            </h2>
            <p className="mb-4">
              De manera adicional, utilizaremos su información personal para las
              siguientes finalidades secundarias que no son necesarias para el
              servicio solicitado, pero que nos permiten y facilitan brindarle
              una mejor atención:
            </p>
            <ul className="mb-6 list-inside list-disc space-y-2 pl-4 text-slate-700">
              <li>Estadística</li>
              <li>Mercadotecnia o publicitaria</li>
              <li>Prospección comercial</li>
            </ul>
            <p>
              En caso de que no desee que sus datos personales se utilicen para
              estos fines secundarios, indíquelo a través de un correo
              electrónico indicando su no consentimiento para estadística,
              mercadotecnia y/o prospección comercial. La negativa para el uso
              de sus datos personales para estas finalidades no podrá ser un
              motivo para que le neguemos los servicios y productos que solicita
              o contrata con nosotros.
            </p>
          </section>

          <section>
            <h2 className="mb-5 font-serif text-2xl font-bold text-[#12233a]">
              ¿Qué datos personales utilizaremos para estos fines?
            </h2>
            <p className="mb-4">
              Para llevar a cabo las finalidades descritas en el presente aviso
              de privacidad, utilizaremos los siguientes datos personales:
            </p>
            <ul className="list-inside list-disc space-y-2 pl-4 text-slate-700">
              <li>Nombre</li>
              <li>Correo electrónico</li>
              <li>Número de teléfono</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-5 font-serif text-2xl font-bold text-[#12233a]">
              Derechos ARCO: ¿Cómo acceder, rectificar, cancelar u oponerse?
            </h2>
            <p className="mb-4">
              Usted tiene derecho a conocer qué datos personales tenemos de
              usted, para qué los utilizamos y las condiciones del uso que les
              damos (<strong>Acceso</strong>). Asimismo, es su derecho solicitar
              la corrección de su información personal en caso de que esté
              desactualizada, sea inexacta o incompleta (
              <strong>Rectificación</strong>); que la eliminemos de nuestros
              registros o bases de datos cuando considere que la misma no está
              siendo utilizada adecuadamente (<strong>Cancelación</strong>); así
              como oponerse al uso de sus datos personales para fines
              específicos (<strong>Oposición</strong>). Estos derechos se
              conocen como derechos ARCO.
            </p>
            <p className="mb-6 font-medium text-slate-800">
              Para el ejercicio de cualquiera de los derechos ARCO, usted deberá
              presentar la solicitud respectiva a través del siguiente medio:{" "}
              <span className="text-blue-800">correo electrónico</span>.
            </p>

            <div className="rounded-2xl bg-slate-100 p-6 md:p-8">
              <h3 className="mb-4 font-bold text-slate-800">
                Procedimiento y requisitos:
              </h3>
              <ul className="space-y-4 text-sm md:text-base">
                <li>
                  <strong className="text-[#12233a]">
                    a) Acreditación de identidad:
                  </strong>{" "}
                  Correo electrónico.
                </li>
                <li>
                  <strong className="text-[#12233a]">
                    b) Información de la solicitud:
                  </strong>{" "}
                  Nombre completo, identificación oficial, motivos de la
                  solicitud.
                </li>
                <li>
                  <strong className="text-[#12233a]">
                    c) Tiempo de respuesta:
                  </strong>{" "}
                  15 días.
                </li>
                <li>
                  <strong className="text-[#12233a]">
                    d) Medio de respuesta:
                  </strong>{" "}
                  Correo electrónico.
                </li>
                <li>
                  <strong className="text-[#12233a]">
                    e) Medios de reproducción:
                  </strong>{" "}
                  Digitales.
                </li>
                <li>
                  <strong className="text-[#12233a]">
                    f) Mayor información:
                  </strong>{" "}
                  Ponemos a disposición el correo:{" "}
                  <a
                    href="mailto:rh.asesores@corporativoreco.com"
                    className="font-medium text-blue-800 hover:underline"
                  >
                    rh.asesores@corporativoreco.com
                  </a>
                </li>
              </ul>
            </div>
          </section>

          <section className="rounded-2xl border-l-4 border-blue-800 bg-blue-50 p-6 md:p-8">
            <h2 className="mb-4 font-serif text-xl font-bold text-[#12233a]">
              Departamento de Datos Personales
            </h2>
            <p className="mb-2 text-slate-700">
              Los datos de contacto del departamento a cargo de dar trámite a
              las solicitudes de derechos ARCO son:
            </p>
            <ul className="space-y-2 font-medium text-slate-800">
              <li>
                Departamento:{" "}
                <span className="font-normal">Recursos Humanos</span>
              </li>
              <li>
                Correo:{" "}
                <a
                  href="mailto:rh.asesores@corporativoreco.com"
                  className="font-normal text-blue-800 hover:underline"
                >
                  rh.asesores@corporativoreco.com
                </a>
              </li>
              <li>
                Teléfono: <span className="font-normal">(662) 260 13 17</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-5 font-serif text-2xl font-bold text-[#12233a]">
              Revocación de consentimiento
            </h2>
            <p className="mb-4">
              Usted puede revocar el consentimiento que, en su caso, nos haya
              otorgado para el tratamiento de sus datos personales. Sin embargo,
              es importante que tenga en cuenta que no en todos los casos
              podremos atender su solicitud o concluir el uso de forma
              inmediata, ya que es posible que por alguna obligación legal
              requiramos seguir tratando sus datos personales.
            </p>
            <p>
              Asimismo, usted deberá considerar que, para ciertos fines, la
              revocación de su consentimiento implicará que no le podamos seguir
              prestando el servicio que nos solicitó, o la conclusión de su
              relación con nosotros. Para revocar su consentimiento deberá
              presentar su solicitud a través de un correo electrónico.
            </p>
          </section>

          <section className="space-y-12">
            <div>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#12233a]">
                Limitación de uso o divulgación
              </h2>
              <p>
                Con objeto de que usted pueda limitar el uso y divulgación de su
                información personal, le ofrecemos los siguientes medios: correo
                a{" "}
                <a
                  href="mailto:rh.asesores@corporativoreco.com"
                  className="font-medium text-blue-800 hover:underline"
                >
                  rh.asesores@corporativoreco.com
                </a>
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#12233a]">
                Cambios en este aviso de privacidad
              </h2>
              <p>
                El presente aviso de privacidad puede sufrir modificaciones,
                cambios o actualizaciones derivadas de nuevos requerimientos
                legales; de nuestras propias necesidades por los productos o
                servicios que ofrecemos; de nuestras prácticas de privacidad; de
                cambios en nuestro modelo de negocio, o por otras causas. Nos
                comprometemos a mantenerlo informado sobre los cambios que pueda
                sufrir el presente aviso de privacidad, a través de la
                publicación del mismo en este medio.
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AvisoPrivacidad;
