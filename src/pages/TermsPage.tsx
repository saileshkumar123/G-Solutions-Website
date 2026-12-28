import { Link } from 'react-router';
import { LegalText } from '../components/LegalText';
import { PageHero } from '../components/PageHero';
import { contact, mailtoUrl } from '../config/contact';
import { usePageMeta } from '../hooks/usePageMeta';

export default function TermsPage() {
  usePageMeta('Terms & Conditions', 'Terms of service for customers of G³ SOLUTIONS.');

  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" lead="The terms that apply when you use our services." />
      <LegalText>
        <ol>
          <li>Customers must provide accurate information and genuine source documents.</li>
          <li>Service scope and pricing will be communicated before order confirmation.</li>
          <li>Work begins after the agreed confirmation and payment requirements are completed.</li>
          <li>Delivery timelines are estimates and may depend on customer feedback or third-party services.</li>
          <li>Revisions are limited to the scope agreed in the quotation.</li>
          <li>Printing, courier, laboratory and third-party charges are communicated separately.</li>
          <li>Publication acceptance and academic evaluation are outside our control.</li>
          <li>Customers retain responsibility for academic integrity and institutional compliance.</li>
          <li>
            Confidentiality and personal information are handled under our{' '}
            <Link to="/privacy">privacy policy</Link>.
          </li>
          <li>Refunds and cancellations are governed by the agreed service and cancellation policy.</li>
        </ol>
        <p>
          For questions about these terms, contact{' '}
          <a href={mailtoUrl('Question about terms')}>{contact.email}</a>.
        </p>
      </LegalText>
    </>
  );
}
