import { useContactDraft } from "../hooks/useContactDraft.js";
export default function ContactForm() {
  const {
    fields,
    setFields,
    reviewing,
    setReviewing,
    copyStatus,
    setCopyStatus,
    formRef,
    draft,
    submitDraft,
    copyDraft,
  } = useContactDraft();
  return (
    <>
      <div className="contact-form">
        <p className="eyebrow text-flame">A LITTLE NOTE GOES A LONG WAY</p>
        <h3>What’s on your mind?</h3>
        <p className="contact-note">
          Write your message here, then copy it to send by email. This form
          does not send automatically.
        </p>
        <form
          id="contact-form"
          hidden={reviewing}
          onSubmit={submitDraft}
          ref={formRef}
        >
          <div className="grid gap-x-5 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="contact-name">
                Your name
              </label>
              <input
                className="form-field"
                id="contact-name"
                name="name"
                required
                maxLength="80"
                autoComplete="name"
                placeholder="Your name"
                value={fields.name}
                onChange={(e) => {
                  e.target.setCustomValidity("");
                  setFields((v) => ({ ...v, name: e.target.value }));
                }}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="contact-email">
                Your email
              </label>
              <input
                className="form-field"
                id="contact-email"
                name="email"
                required
                type="email"
                maxLength="160"
                autoComplete="email"
                placeholder="Email address"
                value={fields.email}
                onChange={(e) => {
                  e.target.setCustomValidity("");
                  setFields((v) => ({ ...v, email: e.target.value }));
                }}
              />
            </div>
          </div>
          <label className="field-label" htmlFor="contact-subject">
            Let’s talk about
          </label>
          <div className="select-wrap">
            <select
              className="form-field"
              id="contact-subject"
              name="subject"
              required
              value={fields.subject}
              onChange={(e) => {
                e.target.setCustomValidity("");
                setFields((v) => ({ ...v, subject: e.target.value }));
              }}
            >
              <option value="">Choose a topic</option>
              <option>Admissions and visits</option>
              <option>Academics and learning</option>
              <option>Student life</option>
              <option>A general hello</option>
            </select>
          </div>
          <label className="field-label" htmlFor="contact-message">
            Your little message
          </label>
          <textarea
            className="form-field"
            id="contact-message"
            name="message"
            required
            minLength="10"
            maxLength="3000"
            placeholder="Every question is welcome."
            value={fields.message}
            onChange={(e) => {
              e.target.setCustomValidity("");
              setFields((v) => ({ ...v, message: e.target.value }));
            }}
          ></textarea>
          <button type="submit" className="btn btn-flame mt-6 w-full">
            Preview my message
          </button>
          <p className="contact-note">
            This preview stays on this page and is not saved to your device.
          </p>
        </form>
        <div
          id="contact-success"
          className="form-success mt-6"
          hidden={!reviewing}
        >
          <h3>Your message draft.</h3>
          <pre id="message-preview" className="message-preview">
            {draft}
          </pre>
          <p className="contact-note">Copy your message and email it to the school.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              className="btn btn-honey"
              id="contact-edit"
              onClick={() => {
                setReviewing(false);
                setCopyStatus("");
                requestAnimationFrame(() =>
                  formRef.current?.querySelector("input")?.focus(),
                );
              }}
            >
              Edit message
            </button>
            <button
              className="btn btn-outline"
              id="contact-copy"
              onClick={copyDraft}
            >
              Copy draft
            </button>
          </div>
          <p id="copy-status" className="contact-note" role="status">
            {copyStatus}
          </p>
        </div>
      </div>
    </>
  );
}
