import "./App.css";
import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, BrowserRouter, useLocation } from "react-router-dom";
import { ChatWidget } from "./components/chat/ChatWidget";
import { EmergencyCallButton } from "./components/EmergencyCallButton";

const Index = lazy(() => import("./views/Index"));
const Obituarios = lazy(() => import("./views/Obituarios"));
const Mapa = lazy(() => import("./views/Folio"));
const Funeraria = lazy(() => import("./views/Funeraria"));
const Planes = lazy(() => import("./views/Planes"));
const Parque = lazy(() => import("./views/Parque"));
const Contacto = lazy(() => import("./views/Contacto"));
const Facturacion = lazy(() => import("./views/Facturacion"));
const Tanatologia = lazy(() => import("./views/Tanatologia"));
const Pullman = lazy(() => import("./views/Pullman"));
const EstadoCuenta = lazy(() => import("./views/EstadoCuenta"));
const AvisoPrivacidad = lazy(() => import("./views/AvisoPrivacidad"));
const PrevisionQuote = lazy(() => import("./views/PrevisionQuotePage"));
const Servicio = lazy(() => import("./views/Servicio"));
const EsquelaGeneratorPage = lazy(
  () => import("./views/esquelas/EsquelaGeneratorPage"),
);
const EsquelaEditorPage = lazy(
  () => import("./views/esquelas/EsquelaEditorPage"),
);
const EsquelaPreviewPage = lazy(
  () => import("./views/esquelas/EsquelaPreviewPage"),
);

const SCHEMA_ORG = {
  "@context": "https://schema.org",
  "@type": "FuneralHome",
  name: "Funeraria San Martín",
  url: "https://funerariasanmartin.com.mx/",
  image: "https://funerariasanmartin.com.mx/ogimage.webp",
  telephone: "+52 662 212 0500",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Blvd. Luis Encinas J. 1, Centro",
    addressLocality: "Hermosillo",
    addressRegion: "Sonora",
    postalCode: "83000",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.083880724110315,
    longitude: -110.95178577655973,
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(SCHEMA_ORG);
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<>Cargando..</>}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/servicios" element={<Servicio />} />
          <Route path="/funeraria" element={<Funeraria />} />
          <Route path="/planes-prevision" element={<Planes />} />
          <Route path="/parque" element={<Parque />} />
          <Route path="/obituarios" element={<Obituarios />} />
          <Route path="/obituario-mapa" element={<Mapa />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/facturacion" element={<Facturacion />} />
          <Route path="/tanatologia" element={<Tanatologia />} />
          <Route path="/pullman" element={<Pullman />} />
          <Route path="/estado-de-cuenta" element={<EstadoCuenta />} />
          <Route path="/aviso-privacidad" element={<AvisoPrivacidad />} />
          <Route path="/cotizador" element={<PrevisionQuote />} />
          <Route path="/esquelas" element={<EsquelaGeneratorPage />} />
          <Route
            path="/esquelas/editor/:templateId"
            element={<EsquelaEditorPage />}
          />
          <Route
            path="/esquelas/preview/:templateId"
            element={<EsquelaPreviewPage />}
          />
        </Routes>
      </Suspense>
      <ChatWidget />
      <EmergencyCallButton />
    </BrowserRouter>
  );
}

export default App;
