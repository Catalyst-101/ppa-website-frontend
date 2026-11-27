import { useRef, useState } from "react";
const blank = { guardian: "", stage: "", term: "", documents: [] };
const stages = [
  "Pre School",
  "Primary · Grades 1–6",
  "Middle · Grades 7–8",
  "High School · Grades 9–10",
  "I’d like some guidance",
];
const terms = [
  "Next available term",
  "Next academic year",
  "Just exploring for now",
];
const storageKey = "pen-page.admission.v1";
function restore() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey));
    if (
      value &&
      typeof value.guardian === "string" &&
      stages.includes(value.stage) &&
      terms.includes(value.term) &&
      Array.isArray(value.documents)
    )
      return {
        ...value,
        documents: value.documents.filter((item) => typeof item === "string"),
      };
  } catch {}
  return { ...blank, documents: [] };
}
export function useAdmissionPlanner() {
  const [plan, setPlan] = useState(restore),
    [step, setStep] = useState(0),
    [saved, setSaved] = useState(false),
    [saveMessage, setSaveMessage] = useState("");
  const formRef = useRef(null),
    labels = [
      "Find your chapter",
      "Gather your questions",
      "Review your little plan",
    ];
  const update = (field, value) => setPlan((p) => ({ ...p, [field]: value }));
  const toggleDocument = (value, checked) =>
    setPlan((p) => ({
      ...p,
      documents: checked
        ? [...new Set([...p.documents, value])]
        : p.documents.filter((item) => item !== value),
    }));
  function nextStep() {
    if (step === 0) {
      const field = formRef.current.elements.guardian;
      field.setCustomValidity(
        plan.guardian.trim() ? "" : "Please enter your first name.",
      );
      if (!formRef.current.reportValidity()) return;
    }
    setStep((s) => Math.min(2, s + 1));
  }
  function savePlan(event) {
    event.preventDefault();
    if (step !== 2) return;
    const value = { ...plan, guardian: plan.guardian.trim() };
    let stored = false;
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
      stored = true;
    } catch {}
    setSaved(true);
    setSaveMessage(
      stored
        ? `${value.guardian}, your ${value.stage.toLowerCase()} checklist is saved on this device. No application has been sent.`
        : "Your checklist is ready on this page. Device storage is unavailable. No application has been sent.",
    );
  }
  function clearPlan() {
    try {
      localStorage.removeItem(storageKey);
    } catch {}
    setPlan({ ...blank, documents: [] });
    setStep(0);
    setSaved(false);
    requestAnimationFrame(() => formRef.current?.elements.guardian.focus());
  }
  const reviewRows = [
    ["Your name", plan.guardian],
    ["Learning stage", plan.stage],
    ["Starting point", plan.term],
    ["Conversation prompts ready", `${plan.documents.length} of 5`],
  ];
  return {
    plan,
    step,
    setStep,
    saved,
    setSaved,
    saveMessage,
    formRef,
    labels,
    reviewRows,
    update,
    toggleDocument,
    nextStep,
    savePlan,
    clearPlan,
  };
}
