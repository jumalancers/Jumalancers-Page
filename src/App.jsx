import Navbar from "./sections/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import ClientsStrip from "./sections/ClientsStrip.jsx";
import Services from "./sections/Services.jsx";
import Portafolio from "./sections/Portafolio.jsx";
import Process from "./sections/Process.jsx";
import WhyChooserUs from "./sections/why.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import Plans from "./sections/Plans.jsx";
import Quote from "./sections/Quote.jsx";
import Faq from "./sections/Faq.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";
import BackgroundDots from "./components/BackgroundDots.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import ProcessPage from "./pages/ProcessPage.jsx";
import { BlogIndex, BlogPost } from "./pages/BlogPages.jsx";
import NotFound from "./pages/NotFound.jsx";
import TijuanaPage from "./pages/TijuanaPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import TemporadaPage from "./pages/TemporadaPage.jsx";
import { useLang } from "./i18n.jsx";
import { getPage } from "./routes.js";
import { TemporadaProvider, CapaTemporada, SeccionTemporada } from "./temporada/index.jsx";

function Home() {
  return (
    <>
      <Hero />
      <ClientsStrip />
      <Services />
      <Portafolio />
      <Process />
      <WhyChooserUs />
      <Testimonials />
      <SeccionTemporada />
      <Plans />
      <Quote />
      <Faq />
      <Contact />
    </>
  );
}

function App() {
  const { page: key } = useLang();
  const page = getPage(key);
  return (
    <TemporadaProvider>
      <CapaTemporada />
      <BackgroundDots baseAlpha={0.04} hoverAlpha={0.2} spacing={24} />
      <Navbar />
      <main id="main">
        {page.type === "service" ? (
          <ServicePage id={page.key} />
        ) : page.type === "project" ? (
          <ProjectPage id={page.id} />
        ) : page.type === "process" ? (
          <ProcessPage />
        ) : page.type === "blog" ? (
          <BlogIndex />
        ) : page.type === "post" ? (
          <BlogPost id={page.id} />
        ) : page.type === "privacy" ? (
          <PrivacyPage />
        ) : page.type === "terms" ? (
          <PrivacyPage terminos />
        ) : page.type === "temporada" ? (
          <TemporadaPage />
        ) : page.type === "local" ? (
          <TijuanaPage />
        ) : page.type === "notfound" ? (
          <NotFound />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
    </TemporadaProvider>
  );
}

export default App;
