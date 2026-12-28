import { useEffect } from 'react';
import { contact } from '../config/contact';

export function usePageMeta(title: string, description: string): void {
  useEffect(() => {
    document.title = `${title} | ${contact.company}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
