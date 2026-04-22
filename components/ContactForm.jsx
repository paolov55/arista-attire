'use client';
export default function ContactForm() {
  return (
    <form className="info-form" onSubmit={e => { e.preventDefault(); alert('Message sent. We will respond within 2 business days.'); }}>
      <label className="field"><span className="field-label">Name</span><input placeholder=" " /></label>
      <label className="field"><span className="field-label">Email</span><input type="email" placeholder=" " /></label>
      <label className="field"><span className="field-label">Subject</span><input placeholder=" " /></label>
      <textarea rows="5" placeholder="Your message…" />
      <button className="btn-solid" type="submit">Send message</button>
    </form>
  );
}
