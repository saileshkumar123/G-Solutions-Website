import { createBrowserRouter } from 'react-router';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { DepartmentsPage } from '../pages/DepartmentsPage';
import { EducationalPage } from '../pages/EducationalPage';
import { FaqPage } from '../pages/FaqPage';
import { HomePage } from '../pages/HomePage';
import { HowItWorksPage } from '../pages/HowItWorksPage';
import { IntegrityPage } from '../pages/IntegrityPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PharmacyProjectsPage } from '../pages/PharmacyProjectsPage';
import { PrintingPage } from '../pages/PrintingPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { ResearchPage } from '../pages/ResearchPage';
import { ScientificPage } from '../pages/ScientificPage';
import { ServicesPage } from '../pages/ServicesPage';
import { TermsPage } from '../pages/TermsPage';
import { WhyChooseUsPage } from '../pages/WhyChooseUsPage';
import { Layout } from './Layout';
import { RouteError } from './RouteError';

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
