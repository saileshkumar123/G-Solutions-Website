import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import { HomePage } from '../pages/HomePage';
import { Layout } from './Layout';
import { RouteError } from './RouteError';

const AboutPage = lazy(() => import('../pages/AboutPage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage'));
const PharmacyProjectsPage = lazy(() => import('../pages/PharmacyProjectsPage'));
const ResearchPage = lazy(() => import('../pages/ResearchPage'));
const ScientificPage = lazy(() => import('../pages/ScientificPage'));
const EducationalPage = lazy(() => import('../pages/EducationalPage'));
const PrintingPage = lazy(() => import('../pages/PrintingPage'));
const DepartmentsPage = lazy(() => import('../pages/DepartmentsPage'));
const WhyChooseUsPage = lazy(() => import('../pages/WhyChooseUsPage'));
const HowItWorksPage = lazy(() => import('../pages/HowItWorksPage'));
const FaqPage = lazy(() => import('../pages/FaqPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const IntegrityPage = lazy(() => import('../pages/IntegrityPage'));
const PrivacyPage = lazy(() => import('../pages/PrivacyPage'));
const TermsPage = lazy(() => import('../pages/TermsPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      errorElement: <RouteError />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'about', element: <AboutPage /> },
        { path: 'services', element: <ServicesPage /> },
        { path: 'pharmacy-projects', element: <PharmacyProjectsPage /> },
        { path: 'research-publication', element: <ResearchPage /> },
        { path: 'scientific-documentation', element: <ScientificPage /> },
        { path: 'educational-resources', element: <EducationalPage /> },
        { path: 'printing', element: <PrintingPage /> },
        { path: 'departments', element: <DepartmentsPage /> },
        { path: 'why-choose-us', element: <WhyChooseUsPage /> },
        { path: 'how-it-works', element: <HowItWorksPage /> },
        { path: 'faq', element: <FaqPage /> },
        { path: 'contact', element: <ContactPage /> },
        { path: 'academic-integrity', element: <IntegrityPage /> },
        { path: 'privacy', element: <PrivacyPage /> },
        { path: 'terms', element: <TermsPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
