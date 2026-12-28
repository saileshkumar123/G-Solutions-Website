import { useId, useRef } from 'react';
import { Link } from 'react-router';
import { useEnquiryForm } from '../hooks/useEnquiryForm';
import { cx } from '../lib/cx';
import { DESCRIPTION_LIMIT, qualificationOptions, serviceOptions, today } from '../lib/enquiry';
import { Button } from './Button';
import styles from './EnquiryForm.module.css';
import { EnquiryHandoff } from './EnquiryHandoff';
import { FormField } from './FormField';

export function EnquiryForm({ initialService }: { initialService: string | null }) {
  const { values, errors, isHandedOff, setValue, submit, edit } = useEnquiryForm(initialService);
  const consentErrorId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      {isHandedOff && <EnquiryHandoff values={values} onEdit={edit} />}
      {/* Hidden rather than removed, because a file input cannot be refilled when editing. */}
      <form className={styles.form} onSubmit={submit} hidden={isHandedOff} noValidate>
        <FormField label="Full Name" required error={errors.name}>
          {(control) => (
            <input
              {...control}
              name="name"
              autoComplete="name"
              maxLength={100}
              placeholder="Your full name"
              value={values.name}
              onChange={(event) => setValue('name', event.target.value)}
            />
          )}
        </FormField>

        <FormField label="Mobile Number" required error={errors.mobile}>
          {(control) => (
            <input
              {...control}
              name="mobile"
              type="tel"
              autoComplete="tel"
              maxLength={20}
              placeholder="+91 98765 43210"
              value={values.mobile}
              onChange={(event) => setValue('mobile', event.target.value)}
            />
          )}
        </FormField>

        <FormField label="Email Address" error={errors.email}>
          {(control) => (
            <input
              {...control}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={150}
              placeholder="name@example.com"
              value={values.email}
              onChange={(event) => setValue('email', event.target.value)}
            />
          )}
        </FormField>

        <FormField label="Academic Qualification">
          {(control) => (
            <select
              {...control}
              name="qualification"
              value={values.qualification}
              onChange={(event) => setValue('qualification', event.target.value)}
            >
              <option value="">Select</option>
              {qualificationOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          )}
        </FormField>

        <FormField label="College / Institution">
          {(control) => (
            <input
              {...control}
              name="institution"
              autoComplete="organization"
              maxLength={150}
              value={values.institution}
              onChange={(event) => setValue('institution', event.target.value)}
            />
          )}
        </FormField>

        <FormField label="Department / Subject">
          {(control) => (
            <input
              {...control}
              name="department"
              maxLength={150}
              value={values.department}
              onChange={(event) => setValue('department', event.target.value)}
            />
          )}
        </FormField>

        <FormField label="Required Service" required error={errors.service} wide>
          {(control) => (
            <select
              {...control}
              name="service"
              value={values.service}
              onChange={(event) => setValue('service', event.target.value)}
            >
              <option value="">Choose a service</option>
              {serviceOptions.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          )}
        </FormField>

        <FormField label="Project / Research Title" wide>
          {(control) => (
            <input
              {...control}
              name="title"
              maxLength={200}
              value={values.title}
              onChange={(event) => setValue('title', event.target.value)}
            />
          )}
        </FormField>

        <FormField
          label="Brief Description"
          required
          error={errors.description}
          hint={`${values.description.length} of ${DESCRIPTION_LIMIT} characters`}
          wide
        >
          {(control) => (
            <textarea
              {...control}
              name="description"
              maxLength={DESCRIPTION_LIMIT}
              placeholder="Tell us about your project, manuscript, data, or printing requirements..."
              value={values.description}
              onChange={(event) => setValue('description', event.target.value)}
            />
          )}
        </FormField>

        <fieldset className={styles.choices}>
          <legend>Preferred Consultation</legend>
          <div className={styles.choiceRow}>
            {(['Online', 'Offline'] as const).map((option) => (
              <label
                key={option}
                className={cx(styles.choiceTile, values.consultation === option && styles.choiceActive)}
              >
                <input
                  type="radio"
                  name="consultation"
                  checked={values.consultation === option}
                  onChange={() => setValue('consultation', option)}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        <FormField label="Expected Completion Date" error={errors.completionDate}>
          {(control) => (
            <input
              {...control}
              name="completionDate"
              type="date"
              min={today()}
              value={values.completionDate}
              onChange={(event) => setValue('completionDate', event.target.value)}
            />
          )}
        </FormField>

        <FormField
          label="Relevant Document"
          error={errors.file}
          hint="We add the file name to your message. You attach the file itself in WhatsApp or email before sending."
          wide
        >
          {(control) => (
            <div className={styles.fileWrap}>
              <input
                {...control}
                ref={fileInputRef}
                name="file"
                type="file"
                onChange={(event) => setValue('file', event.target.files?.[0] ?? null)}
              />
              {values.file && (
                <button
                  type="button"
                  className={styles.clearFile}
                  onClick={() => {
                    if (fileInputRef.current) fileInputRef.current.value = '';
                    setValue('file', null);
                  }}
                >
                  Remove
                </button>
              )}
            </div>
          )}
        </FormField>

        <fieldset className={`${styles.choices} ${styles.wide}`}>
          <legend>Send enquiry using</legend>
          <div className={styles.choiceRow}>
            <label className={cx(styles.choiceTile, values.channel === 'whatsapp' && styles.choiceActive)}>
              <input
                type="radio"
                name="channel"
                checked={values.channel === 'whatsapp'}
                onChange={() => setValue('channel', 'whatsapp')}
              />
              WhatsApp
            </label>
            <label className={cx(styles.choiceTile, values.channel === 'email' && styles.choiceActive)}>
              <input
                type="radio"
                name="channel"
                checked={values.channel === 'email'}
                onChange={() => setValue('channel', 'email')}
              />
              Email
            </label>
          </div>
        </fieldset>

        <div className={styles.wide}>
          <div className={styles.consent}>
            <input
              id="consent"
              type="checkbox"
              name="consent"
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? consentErrorId : undefined}
              checked={values.consent}
              onChange={(event) => setValue('consent', event.target.checked)}
            />
            <label htmlFor="consent">
              I agree to the{' '}
              <Link to="/privacy" target="_blank">
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.consent && (
            <p id={consentErrorId} className={styles.error}>
              {errors.consent}
            </p>
          )}
        </div>

        <div className={styles.wide}>
          <Button type="submit" variant="navy">
            Submit Enquiry
          </Button>
        </div>
      </form>
    </>
  );
}
