import { useAdmissionPlanner } from "../hooks/useAdmissionPlanner.js";
import { useSchool } from "../context/SchoolContext.jsx";
export default function AdmissionPlanner() {
  const { openVisit } = useSchool();
  const {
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
  } = useAdmissionPlanner();
  return (
    <>
      <div className="planner-shell">
        <p className="mini-label mb-5">Personal checklist · no application is sent</p>
        <div className="planner-progress" aria-hidden="true">
          <span className={step >= 0 ? "active" : undefined}></span>
          <span className={step >= 1 ? "active" : undefined}></span>
          <span className={step >= 2 ? "active" : undefined}></span>
        </div>
        <p
          id="planner-step-label"
          className="eyebrow text-flame"
          aria-live="polite"
        >
          Step {step + 1} of 3 · {labels[step]}
        </p>
        <form
          id="admission-form"
          onSubmit={savePlan}
          hidden={saved}
          ref={formRef}
        >
          <div className="planner-step" data-step="0" hidden={step !== 0}>
            <h3>Let’s get acquainted.</h3>
            <label className="field-label" htmlFor="guardian-name">
              Your first name
            </label>
            <input
              className="form-field"
              id="guardian-name"
              name="guardian"
              autoComplete="given-name"
              maxLength="70"
              required
              placeholder="What should we call you?"
              value={plan.guardian}
              onChange={(e) => {
                e.target.setCustomValidity("");
                update("guardian", e.target.value);
              }}
            />
            <label className="field-label" htmlFor="admission-stage">
              Learning stage
            </label>
            <div className="select-wrap">
              <select
                className="form-field"
                name="stage"
                id="admission-stage"
                required
                value={plan.stage}
                onChange={(e) => update("stage", e.target.value)}
              >
                <option value="">Choose a stage</option>
                <option>Pre School</option>
                <option>Primary · Grades 1–6</option>
                <option>Middle · Grades 7–8</option>
                <option>High School · Grades 9–10</option>
                <option>I’d like some guidance</option>
              </select>
            </div>
            <label className="field-label" htmlFor="admission-term">
              Preferred starting point
            </label>
            <div className="select-wrap">
              <select
                className="form-field"
                id="admission-term"
                name="term"
                required
                value={plan.term}
                onChange={(e) => update("term", e.target.value)}
              >
                <option value="">Choose a preference</option>
                <option>Next available term</option>
                <option>Next academic year</option>
                <option>Just exploring for now</option>
              </select>
            </div>
          </div>
          <div className="planner-step" data-step="1" hidden={step !== 1}>
            <h3>A few things to discuss.</h3>
            <p className="mt-3 text-base text-navy/70">
              Use these prompts to prepare for a conversation with the school.
              Our admissions team can confirm which documents are required.
            </p>
            <label className="checklist-label">
              <input
                type="checkbox"
                name="documents"
                value="Age or identity information"
                checked={plan.documents.includes("Age or identity information")}
                onChange={(e) =>
                  toggleDocument(e.target.value, e.target.checked)
                }
              />
              Age or identity information
            </label>
            <label className="checklist-label">
              <input
                type="checkbox"
                name="documents"
                value="Previous learning records, if applicable"
                checked={plan.documents.includes(
                  "Previous learning records, if applicable",
                )}
                onChange={(e) =>
                  toggleDocument(e.target.value, e.target.checked)
                }
              />
              Previous learning records, if applicable
            </label>
            <label className="checklist-label">
              <input
                type="checkbox"
                name="documents"
                value="Questions about fees and term dates"
                checked={plan.documents.includes(
                  "Questions about fees and term dates",
                )}
                onChange={(e) =>
                  toggleDocument(e.target.value, e.target.checked)
                }
              />
              Questions about fees and term dates
            </label>
            <label className="checklist-label">
              <input
                type="checkbox"
                name="documents"
                value="Notes about learning and settling-in needs"
                checked={plan.documents.includes(
                  "Notes about learning and settling-in needs",
                )}
                onChange={(e) =>
                  toggleDocument(e.target.value, e.target.checked)
                }
              />
              Notes about learning and settling-in needs
            </label>
            <label className="checklist-label">
              <input
                type="checkbox"
                name="documents"
                value="A little list of our child’s interests"
                checked={plan.documents.includes(
                  "A little list of our child’s interests",
                )}
                onChange={(e) =>
                  toggleDocument(e.target.value, e.target.checked)
                }
              />
              A little list of our child’s interests
            </label>
          </div>
          <div className="planner-step" data-step="2" hidden={step !== 2}>
            <h3>Your next chapter, at a glance.</h3>
            <dl id="admission-review" className="review-list">
              {reviewRows.map(([label, value]) => (
                <div key={label} className="review-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="planner-note">
              This is your personal checklist. Saving keeps it on this
              device only and does not apply for a place.
            </p>
          </div>
          <div className="planner-actions">
            <button
              type="button"
              id="planner-back"
              className="btn btn-outline"
              hidden={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              Back
            </button>
            <button
              type="button"
              id="planner-next"
              className="btn btn-flame"
              hidden={step === 2}
              onClick={nextStep}
            >
              Continue
            </button>
            <button
              type="submit"
              id="planner-save"
              className="btn btn-flame"
              hidden={step !== 2}
            >
              Save my checklist
            </button>
          </div>
        </form>
        <div id="admission-success" className="form-success" hidden={!saved}>
          <h3>A little more ready!</h3>
          <p id="admission-saved-status" className="mt-3 text-base">
            {saveMessage}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              className="btn btn-honey"
              id="planner-edit"
              onClick={() => {
                setSaved(false);
                setStep(0);
              }}
            >
              Edit checklist
            </button>
            <button
              className="btn btn-outline"
              id="planner-clear"
              onClick={clearPlan}
            >
              Clear details
            </button>
          </div>
          <button
            className="text-link mt-5"
            data-visit=""
            onClick={() => openVisit()}
          >
            Save visit preferences
          </button>
        </div>
        <p className="planner-note">
          No documents are uploaded. Nothing is sent to a school.
        </p>
      </div>
    </>
  );
}
