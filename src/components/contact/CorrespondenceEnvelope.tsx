import { useId, useState, type FormEvent } from 'react';
import { Loader2, X } from 'lucide-react';
import {
  CONTACT_CARD_DATA,
  CONTACT_COPY,
  CONTACT_FORM_ENDPOINT,
  INQUIRY_OPTIONS,
  type InquiryType,
} from '../../config/contactConfig';

type EnvelopePhase = 'sealed' | 'open';
type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'delivered' }
  | { status: 'error'; text: string };

export function CorrespondenceEnvelope() {
  const [phase, setPhase] = useState<EnvelopePhase>('sealed');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('freelance');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const nameId = useId();
  const emailId = useId();
  const inquiryId = useId();
  const msgId = useId();

  const handleOpen = () => {
    if (phase === 'sealed') {
      setSubmitState({ status: 'idle' });
      setPhase('open');
    }
  };

  const handleClose = () => {
    setPhase('sealed');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setSubmitState({
        status: 'error',
        text: 'Please complete your name, email address, and message.',
      });
      return;
    }

    if (!CONTACT_FORM_ENDPOINT) {
      setSubmitState({
        status: 'error',
        text: `Delivery service not configured. Please write directly to ${CONTACT_CARD_DATA.email}.`,
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          to: CONTACT_CARD_DATA.email,
          name: fullName.trim(),
          email: email.trim(),
          inquiryType,
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      // Confirmed backend delivery: slide letter back in and reseal wax
      setFullName('');
      setEmail('');
      setMessage('');
      setSubmitState({ status: 'delivered' });
      setPhase('sealed');
    } catch {
      setSubmitState({
        status: 'error',
        text: `Delivery could not be confirmed. Please write directly to ${CONTACT_CARD_DATA.email}.`,
      });
    }
  };

  return (
    <div
      className="correspondence-stage"
      data-phase={phase}
    >
      {/* Closed / Opening Envelope */}
      <div
        className="envelope-shell"
        role={phase === 'sealed' ? 'button' : undefined}
        tabIndex={phase === 'sealed' ? 0 : undefined}
        aria-label={
          phase === 'sealed'
            ? 'Open Private Correspondence letter form'
            : undefined
        }
        onClick={phase === 'sealed' ? handleOpen : undefined}
        onKeyDown={
          phase === 'sealed'
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen();
                }
              }
            : undefined
        }
      >
        <div className="envelope-back" aria-hidden="true" />

        {/* Sliding Letter Form */}
        <div
          className="letter-sheet"
          aria-hidden={phase === 'sealed'}
        >
          <div className="letter-header-row">
            <p className="letter-greeting">{CONTACT_COPY.letterGreeting}</p>
            <button
              type="button"
              className="letter-close-btn"
              onClick={handleClose}
              aria-label="Fold letter back into envelope"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <form className="letter-form" onSubmit={handleSubmit} noValidate>
            <div className="letter-row-2col">
              <div className="letter-field">
                <label htmlFor={nameId}>Full name</label>
                <input
                  id={nameId}
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="letter-field">
                <label htmlFor={emailId}>Email address</label>
                <input
                  id={emailId}
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="letter-field">
              <label htmlFor={inquiryId}>Enquiry type</label>
              <select
                id={inquiryId}
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value as InquiryType)}
              >
                {INQUIRY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="letter-field">
              <label htmlFor={msgId}>Message</label>
              <textarea
                id={msgId}
                rows={2}
                required
                placeholder="Write your note..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="letter-actions">
              <button
                type="submit"
                className="letter-submit-btn"
                disabled={submitState.status === 'submitting'}
              >
                {submitState.status === 'submitting' ? (
                  <>
                    <Loader2 size={13} className="contact-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>{CONTACT_COPY.submitLabel}</span>
                )}
              </button>

              {submitState.status === 'error' && (
                <p className="letter-status is-error" role="alert">
                  {submitState.text}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Envelope Front Pocket & Label */}
        <div className="envelope-pocket" aria-hidden="true">
          <div className="envelope-pocket-fold" />
          <span className="envelope-label">{CONTACT_COPY.envelopeLabel}</span>
        </div>

        {/* Folded Triangular Flap */}
        <div className="envelope-flap" aria-hidden="true" />

        {/* Terracotta Wax Seal with Embossed MK Monogram */}
        <div className="wax-seal" aria-hidden="true">
          <div className="wax-seal-half wax-seal-half--top" />
          <div className="wax-seal-half wax-seal-half--bottom" />
          <span className="wax-seal-monogram">MK</span>
        </div>
      </div>

      {submitState.status === 'delivered' && phase === 'sealed' && (
        <p className="envelope-delivered-note" role="status" aria-live="polite">
          Correspondence sealed and delivered.
        </p>
      )}
    </div>
  );
}
