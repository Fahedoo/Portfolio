import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Window from './Window';

export default function ContactForm() {
  const form = useRef();
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('success');
  const [sending, setSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus('');
    setSending(true);

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error('EmailJS: missing env vars', { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY });
      setStatusType('error');
      setStatus('Erreur : configuration EmailJS manquante. Vérifiez vos variables d\'environnement.');
      setSending(false);
      return;
    }

    try {
      const result = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        e.target,
        PUBLIC_KEY
      );
      console.log('EmailJS result:', result);
      setStatusType('success');
      setStatus('Message envoyé, merci !');
      e.target.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      const msg = error?.text || error?.message || JSON.stringify(error);
      setStatusType('error');
      setStatus(`Erreur lors de l'envoi : ${msg}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <Window title="CONTACT.EXE" className="contact-window" bodyClassName="contact-window-body">
      <h3 className="contact-window-title">Contactez-moi via ce formulaire&nbsp;!</h3>
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <div className="contact-form-row">
          <div className="field">
            <label htmlFor="contact-name">Nom</label>
            <input id="contact-name" type="text" name="user_name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" type="email" name="user_email" autoComplete="email" required />
          </div>
        </div>

        <div className="field">
          <label htmlFor="contact-title">Objet</label>
          <input id="contact-title" type="text" name="title" required />
        </div>

        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="5" required />
        </div>

        <div className="contact-form-actions">
          <button type="submit" className="btn btn--jelly" disabled={sending}>
            Envoyer
          </button>
          <div role="status" aria-live="polite" className="contact-form-status">
            {status && (
              <p className={`form-status form-status--${statusType}`}>{status}</p>
            )}
          </div>
        </div>
      </form>
    </Window>
  );
}
