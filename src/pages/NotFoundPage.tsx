import { Button } from '../components/Button';
import { MessagePanel } from '../components/MessagePanel';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta('Page not found', 'This page does not exist.');

  return (
    <MessagePanel
      title="We can’t find that page"
      text="The address may be mistyped, or the page may have moved. Start again from the home page or browse our services."
    >
      <Button to="/">Go to Home</Button>
      <Button to="/services" variant="outline">
        Browse Services
      </Button>
    </MessagePanel>
  );
}
