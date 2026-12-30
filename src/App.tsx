import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { SECTION_PAGES } from './data/sitemap';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ImpactPage } from './pages/ImpactPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SectionPage } from './pages/SectionPage';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />

        {Object.entries(SECTION_PAGES).map(([slug, spec]) => (
          <Route key={slug} path={`/${slug}`} element={<SectionPage spec={spec} />} />
        ))}

        <Route path="/impact" element={<ImpactPage />} />
        <Route path="/impact/:category" element={<ImpactPage />} />

        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/:category" element={<GalleryPage />} />

        <Route path="/careers" element={<CareersPage section="overview" />} />
        <Route path="/careers/openings" element={<CareersPage section="openings" />} />
        <Route path="/careers/departments" element={<CareersPage section="departments" />} />
        <Route path="/careers/benefits" element={<CareersPage section="benefits" />} />
        <Route path="/careers/apply" element={<CareersPage section="apply" />} />

        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
