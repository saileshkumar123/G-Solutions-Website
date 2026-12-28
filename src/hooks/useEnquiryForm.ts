import { type FormEvent, useState } from 'react';
import {
  createEnquiry,
  type EnquiryErrors,
  type EnquiryValues,
  openEnquiry,
  validateEnquiry,
} from '../lib/enquiry';

export function useEnquiryForm(initialService: string | null) {
  const [values, setValues] = useState(() => createEnquiry(initialService));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [isHandedOff, setIsHandedOff] = useState(false);

  function setValue<K extends keyof EnquiryValues>(name: K, value: EnquiryValues[K]) {
    const next = { ...values, [name]: value };
    setValues(next);
    // Once a field has shown an error, keep its message up to date while it is corrected.
    if (errors[name]) setErrors({ ...errors, [name]: validateEnquiry(next)[name] });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const fields = Array.from(event.currentTarget.elements);
      const firstInvalid = fields.find((field) => (field.getAttribute('name') ?? '') in found);
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }
    openEnquiry(values.channel, values);
    setIsHandedOff(true);
  }

  return { values, errors, isHandedOff, setValue, submit, edit: () => setIsHandedOff(false) };
}
