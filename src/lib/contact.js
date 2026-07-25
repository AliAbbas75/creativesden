/**
 * Contact form submission.
 *
 * TODO: Wire this to a real endpoint. The wireframe had no backend, so this
 * stub resolves successfully without sending anything. Everything else in the
 * form (validation, pending state, success and error panels) is already wired,
 * so swapping the body below is the only change needed.
 *
 * Example — Formspree:
 *   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *     body: JSON.stringify(values),
 *   });
 *   return { ok: response.ok };
 *
 * @param {{ name: string, email: string, message: string }} values
 * @returns {Promise<{ ok: boolean }>}
 */
export async function submitContactForm(values) {
  console.info('[contact] Stub submission — not sent anywhere yet:', values);
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { ok: true };
}
