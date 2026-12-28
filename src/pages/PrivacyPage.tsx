import { LegalText } from '../components/LegalText';
import { PageHero } from '../components/PageHero';
import { contact, mailtoUrl } from '../config/contact';
import { usePageMeta } from '../hooks/usePageMeta';

export default function PrivacyPage() {
  usePageMeta('Privacy Policy', 'How G³ SOLUTIONS handles personal information and academic documents.');

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Your Privacy Matters"
        lead="G³ SOLUTIONS respects customer privacy and aims to handle personal information and academic documents responsibly."
      />
      <LegalText>
        <h2>Information we collect</h2>
        <p>
          Information collected through our website may include names, contact details, educational information,
          service requirements and uploaded documents.
        </p>
        <h2>How we use it</h2>
        <p>We use this information only for purposes such as:</p>
        <ul>
          <li>Responding to enquiries.</li>
          <li>Preparing quotations.</li>
          <li>Delivering requested services.</li>
          <li>Communicating about orders.</li>
          <li>Maintaining business records.</li>
          <li>Improving our services.</li>
        </ul>
        <h2>Sharing and access</h2>
        <p>We do not sell customer academic documents or personal information.</p>
        <p>
          Access to customer files is restricted to authorized personnel and relevant service providers where
          necessary.
        </p>
        <h2>Retention and deletion</h2>
        <p>
          Documents are retained only for the period required for service delivery, legal compliance or agreed
          customer support, and are securely deleted when no longer required, subject to applicable obligations.
        </p>
        <h2>Your requests</h2>
        <p>
          Customers may contact us to request access, correction or deletion of personal information, subject to
          legal requirements.
        </p>
        <p>
          Contact: <a href={mailtoUrl('Privacy request')}>{contact.email}</a>
        </p>
      </LegalText>
    </>
  );
}
