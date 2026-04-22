'use client';
import { useState, useRef } from 'react';
import { X } from './Icons';

export default function ApplyModal({ position, location, onClose }) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = async e => {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 1200));
    setSending(false);
    setSent(true);
  };

  return (
    <>
      <div className="overlay show" onClick={onClose} />
      <div className="apply-modal" role="dialog" aria-modal="true">
        <button className="apply-modal-close icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>

        {sent ? (
          <div className="apply-sent">
            <div className="apply-sent-icon">✓</div>
            <h2>Application received</h2>
            <p>Thank you for your interest in the <strong>{position}</strong> role. We review applications carefully and will be in touch if your profile matches our requirements.</p>
            <button className="btn-solid" onClick={onClose} style={{ marginTop: 24 }}>Close</button>
          </div>
        ) : (
          <>
            <div className="apply-modal-head">
              <div className="eyebrow">Apply now</div>
              <h2>{position}</h2>
              <p style={{ color: 'var(--muted)', fontSize: 13 }}>{location}</p>
            </div>
            <form ref={formRef} onSubmit={handleSubmit} className="apply-form">
              <div className="form-row">
                <label>First name <input name="firstName" required /></label>
                <label>Last name <input name="lastName" required /></label>
              </div>
              <label>Email address <input name="email" type="email" required /></label>
              <label>Phone number <input name="phone" type="tel" /></label>
              <label>
                Cover letter
                <textarea name="cover" rows={5} required placeholder="Tell us why you would be a great fit for this role..." />
              </label>
              <label className="file-label">
                <span>Résumé / CV</span>
                <input name="resume" type="file" accept=".pdf,.doc,.docx" required className="file-input" />
                <span className="file-hint">PDF, DOC or DOCX · Max 5 MB</span>
              </label>
              <button type="submit" className="btn-solid" style={{ marginTop: 8 }} disabled={sending}>
                {sending ? 'Sending…' : 'Submit application'}
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
}
