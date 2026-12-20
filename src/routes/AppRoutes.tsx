import { Route, Routes, useLocation } from 'react-router-dom';
import { ScrollToTop } from '../components/ScrollToTop';
import { SiteLayout } from '../layouts/SiteLayout';
import { AboutPage } from '../pages/AboutPage';
import { AdminPage } from '../pages/AdminPage';
import { ClientLoginPage } from '../pages/ClientLoginPage';
import { ContactPage } from '../pages/ContactPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ServicesPage } from '../pages/ServicesPage';
import { TestimonialsPage } from '../pages/TestimonialsPage';

export function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <Routes location={location} key={location.pathname}>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/client-login" element={<ClientLoginPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
