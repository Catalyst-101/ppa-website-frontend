import { useRef, useState } from "react";
export function useContactDraft() {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [reviewing, setReviewing] = useState(false),
    [copyStatus, setCopyStatus] = useState("");
  const formRef = useRef(null);
  const draft = `From: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\nTopic: ${fields.subject}\n\n${fields.message.trim()}`;
  function submitDraft(event) {
    event.preventDefault();
    const form = formRef.current;
    form.elements.name.setCustomValidity(
      fields.name.trim() ? "" : "Please enter your name.",
    );
    form.elements.message.setCustomValidity(
      fields.message.trim().length >= 10
        ? ""
        : "Please write a message of at least 10 characters.",
    );
    if (form.reportValidity()) setReviewing(true);
  }
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Draft copied. Nothing has been sent.");
    } catch {
      setCopyStatus(
        "Copy is unavailable in this browser. You can select and copy the draft text above.",
      );
    }
  }
  return {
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
  };
}
