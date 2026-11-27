import { useEffect, useRef, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";
import { programs } from "../data/programs.js";
import { stories } from "../data/stories.js";
function Icon({ name, className = "icon" }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}
function DialogShell({
  id,
  className = "modal",
  labelledBy,
  label,
  closeLabel,
  children,
}) {
  const ref = useRef(null);
  const { closeModal } = useSchool();
  useEffect(() => {
    const dialog = ref.current,
      overflow = document.body.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  function backdrop(event) {
    if (event.target !== ref.current) return;
    const r = ref.current.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      closeModal();
  }
  return (
    <dialog
      ref={ref}
      id={id}
      className={className}
      aria-labelledby={labelledBy}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      onClick={backdrop}
    >
      <button
        className="modal-close"
        aria-label={closeLabel}
        onClick={closeModal}
      >
        ×
      </button>
      {children}
    </dialog>
  );
}
const visitKey = "pen-page.sampleVisit.v1";
const blankVisit = { parentName: "", program: "", date: "" };
function readVisit() {
  try {
    const value = JSON.parse(localStorage.getItem(visitKey));
    if (
      value &&
      typeof value.parentName === "string" &&
      (programs[value.program] || value.program === "unsure") &&
      /^\d{4}-\d{2}-\d{2}$/.test(value.date)
    )
      return value;
  } catch {}
  return null;
}
function nextDay() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function VisitPlanner({ program = "" }) {
  const [initial] = useState(readVisit);
  const [fields, setFields] = useState(() => ({
    ...blankVisit,
    ...initial,
    program: program || initial?.program || "",
  }));
  const [plan, setPlan] = useState(() => (program ? null : initial)),
    [stored, setStored] = useState(Boolean(initial));
  const nameRef = useRef(null);
  const minimum = nextDay();
  const update = (field, value) =>
    setFields((old) => ({ ...old, [field]: value }));
  function save(event) {
    event.preventDefault();
    const form = event.currentTarget,
      data = new FormData(form);
    const value = {
      parentName: String(data.get("parentName") || "").trim(),
      program: String(data.get("program") || ""),
      date: String(data.get("date") || ""),
    };
    nameRef.current.setCustomValidity(
      value.parentName ? "" : "Please enter your name.",
    );
    const validDate =
      /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
      Number.isFinite(new Date(value.date + "T12:00:00").getTime());
    form.elements.date.setCustomValidity(
      validDate ? "" : "Please choose a valid day.",
    );
    if (!form.reportValidity()) return;
    setFields(value);
    try {
      localStorage.setItem(visitKey, JSON.stringify(value));
      setStored(true);
    } catch {
      setStored(false);
    }
    setPlan(value);
  }
  function edit() {
    setFields(plan);
    setPlan(null);
    requestAnimationFrame(() => nameRef.current?.focus());
  }
  function clear() {
    try {
      localStorage.removeItem(visitKey);
    } catch {}
    setFields({ ...blankVisit });
    setPlan(null);
    setStored(false);
    requestAnimationFrame(() => nameRef.current?.focus());
  }
  const dateText = plan
    ? new Date(`${plan.date}T12:00:00`).toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
  return (
    <DialogShell
      id="visit-dialog"
      labelledBy="visit-title"
      closeLabel="Close visit planner"
    >
      <div className="p-7 sm:p-10">
        <Icon name="sun" className="mb-5 h-14 w-14 text-honey" />
        <h2 id="visit-title" className="text-4xl">
          Let’s say hello.
        </h2>
        <p className="mt-3 text-base text-navy/70">
          Make a little plan for your first visit.
        </p>
        <p className="mt-3 rounded-xl bg-honey/15 p-3 text-sm text-navy/80">
          Demo planner: your details stay in this browser. This does not book or
          send an appointment.
        </p>
        <form id="visit-form" onSubmit={save} hidden={Boolean(plan)}>
          <label className="field-label" htmlFor="parent-name">
            Your name
          </label>
          <input
            ref={nameRef}
            id="parent-name"
            className="form-field"
            name="parentName"
            autoComplete="given-name"
            maxLength="70"
            placeholder="What should we call you?"
            required
            value={fields.parentName}
            onChange={(event) => {
              event.target.setCustomValidity("");
              update("parentName", event.target.value);
            }}
          />
          <label className="field-label" htmlFor="child-program">
            Your child’s little adventure
          </label>
          <div className="select-wrap">
            <select
              id="child-program"
              name="program"
              className="form-field"
              required
              value={fields.program}
              onChange={(e) => update("program", e.target.value)}
            >
              <option value="">Choose a program</option>
              <option value="sprouts">Early years · Ages 2–6</option>
              <option value="explorers">Brave Explorers · 3–4 years</option>
              <option value="grow">Ready, Set, Grow! · 4–6 years</option>
              <option value="primary">Primary · Grades 1–5</option>
              <option value="secondary">Secondary · Grades 6–10</option>
              <option value="unsure">Let’s explore the options</option>
            </select>
          </div>
          <label className="field-label" htmlFor="visit-date">
            A day that works for you
          </label>
          <input
            id="visit-date"
            name="date"
            type="date"
            className="form-field"
            required
            min={minimum}
            value={fields.date}
            onChange={(e) => {
              e.target.setCustomValidity("");
              update("date", e.target.value);
            }}
            onInput={(e) => {
              e.currentTarget.setCustomValidity("");
              update("date", e.currentTarget.value);
            }}
          />
          <button className="btn btn-flame mt-6 w-full" type="submit">
            Save my sample visit plan
          </button>
        </form>
        {plan && (
          <div id="visit-success" className="mt-6">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-honey">
              <Icon name="check" />
            </div>
            <h3 className="text-2xl">Your little plan is ready.</h3>
            <p id="plan-summary" className="mt-3 text-base text-navy/75">
              {plan.parentName}, your sample visit is planned for {dateText}.
              Program: {programs[plan.program]?.title || "Explore the options"}.
            </p>
            <p id="plan-storage-status" className="mt-4 text-sm text-navy/65">
              {stored
                ? "Saved on this device only. No appointment has been booked and no details have been sent."
                : "Your plan is available while this page stays open. Browser storage is unavailable. No appointment has been booked."}
            </p>
            <button
              id="edit-plan"
              className="btn btn-honey mt-6 w-full"
              onClick={edit}
            >
              Edit my plan
            </button>
            <button
              id="delete-plan"
              className="mt-4 w-full text-sm font-bold underline decoration-navy/40 underline-offset-4"
              onClick={clear}
            >
              Clear my saved details
            </button>
          </div>
        )}
      </div>
    </DialogShell>
  );
}
function ProgramDialog({ id }) {
  const { openVisit } = useSchool();
  const program = programs[id];
  if (!program) return null;
  return (
    <DialogShell
      id="program-dialog"
      labelledBy="program-title"
      closeLabel="Close program details"
    >
      <div className="p-7 sm:p-10">
        <span id="program-age" className="chip mb-5 bg-honey/20">
          {program.age}
        </span>
        <h2 id="program-title" className="text-4xl">
          {program.title}
        </h2>
        <p id="program-description" className="mt-4 text-base text-navy/75">
          {program.description}
        </p>
        <h3 className="mb-4 mt-7 text-xl">A few little discoveries</h3>
        <ul id="program-features" className="space-y-3 text-base">
          {program.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span className="font-extrabold text-flame" aria-hidden="true">
                ✓
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-navy/60">
          Illustrative program details for this school website concept.
        </p>
        <button
          id="program-visit"
          className="btn btn-flame mt-6 w-full"
          onClick={() => openVisit(id)}
        >
          Plan a little visit
        </button>
      </div>
    </DialogShell>
  );
}
function StoryDialog({ id }) {
  const story = stories[id];
  if (!story) return null;
  return (
    <DialogShell
      id="story-dialog"
      className="modal story-modal"
      labelledBy="story-title"
      closeLabel="Close story"
    >
      <img
        id="story-image"
        alt={`Illustrative photo for ${story.title}`}
        className="story-cover"
        src={`/assets/${story.image}.jpg`}
      />
      <div className="p-7 sm:p-10">
        <p id="story-meta" className="eyebrow text-flame">
          {story.meta}
        </p>
        <h2 id="story-title" className="text-4xl">
          {story.title}
        </h2>
        <div id="story-body" className="story-body">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-6 text-sm text-navy/60">
          Sample editorial content for this school website concept.
        </p>
      </div>
    </DialogShell>
  );
}
function PhotoDialog({ photo }) {
  return (
    <DialogShell
      id="lightbox"
      className="lightbox"
      label="School moment photo"
      closeLabel="Close photo"
    >
      <figure>
        <img id="lightbox-image" src={photo.src} alt={photo.alt} />
        <figcaption id="lightbox-caption">{photo.caption}</figcaption>
      </figure>
    </DialogShell>
  );
}
export default function Dialogs() {
  const { modal } = useSchool();
  if (!modal) return null;
  if (modal.type === "visit")
    return (
      <VisitPlanner key={`visit-${modal.program}`} program={modal.program} />
    );
  if (modal.type === "program")
    return (
      <ProgramDialog key={`program-${modal.program}`} id={modal.program} />
    );
  if (modal.type === "story")
    return <StoryDialog key={`story-${modal.story}`} id={modal.story} />;
  if (modal.type === "photo")
    return <PhotoDialog key={modal.photo.src} photo={modal.photo} />;
  return null;
}
