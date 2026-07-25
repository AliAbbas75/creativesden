import { useState } from 'react';
import Button from '../ui/Button';
import { contactPage } from '../../data/pages';
import { submitContactForm } from '../../lib/contact';

const { fields, submitLabel, submittingLabel, success, error } = contactPage.form;

const FIELD_CLASSES =
  'rounded-[3px] border border-cream/15 bg-surface px-4 py-3.5 text-[15px] text-cream';

const EMPTY_FORM = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('submitting');

    try {
      const result = await submitContactForm(values);
      setStatus(result.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="max-w-[480px] rounded border border-accent/30 bg-accent/10 p-7"
      >
        <p className="m-0 mb-2 font-display text-lg font-bold text-accent">{success.title}</p>
        <p className="m-0 text-sm text-cream/70">{success.body}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-[480px] flex-col gap-4.5">
      <label className="flex flex-col">
        <span className="sr-only">{fields.name.label}</span>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder={fields.name.placeholder}
          autoComplete="name"
          required
          className={FIELD_CLASSES}
        />
      </label>

      <label className="flex flex-col">
        <span className="sr-only">{fields.email.label}</span>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder={fields.email.placeholder}
          autoComplete="email"
          required
          className={FIELD_CLASSES}
        />
      </label>

      <label className="flex flex-col">
        <span className="sr-only">{fields.message.label}</span>
        <textarea
          name="message"
          value={values.message}
          onChange={handleChange}
          placeholder={fields.message.placeholder}
          rows={5}
          required
          className={`${FIELD_CLASSES} resize-y`}
        />
      </label>

      {status === 'error' && (
        <div role="alert" className="rounded border border-accent/30 bg-accent/10 p-5">
          <p className="m-0 mb-1 font-display font-bold text-accent">{error.title}</p>
          <p className="m-0 text-sm text-cream/70">{error.body}</p>
        </div>
      )}

      <Button type="submit" disabled={status === 'submitting'} className="self-start">
        {status === 'submitting' ? submittingLabel : submitLabel}
      </Button>
    </form>
  );
}
