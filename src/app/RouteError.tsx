import { Button } from '../components/Button';
import { MessagePanel } from '../components/MessagePanel';
import { contact, whatsappUrl } from '../config/contact';

/** Shown when a page fails to load, for example after losing the connection. */
export function RouteError() {
  return (
    <main>
      <MessagePanel
        title="This page could not be loaded"
        text={`Check your internet connection and reload. You can also reach us on WhatsApp at ${contact.phoneDisplay}.`}
      >
        <Button onClick={() => window.location.reload()}>Reload page</Button>
        <Button href={whatsappUrl()} variant="outline">
          WhatsApp Us
        </Button>
      </MessagePanel>
    </main>
  );
}
