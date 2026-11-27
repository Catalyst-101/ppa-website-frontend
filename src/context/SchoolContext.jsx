import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
const SchoolContext = createContext(null);
function readMotion() {
  try {
    return localStorage.getItem("pen-page.motion");
  } catch {
    return null;
  }
}
export function SchoolProvider({ children }) {
  const [preference, setPreference] = useState(readMotion);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [modal, setModal] = useState(null),
    [particles, setParticles] = useState([]);
  const opener = useRef(null),
    timers = useRef(new Set()),
    sequence = useRef(0);
  const motion = !reduced && preference !== "off";
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    document.body.dataset.motion = motion ? "on" : "off";
    if (!motion) setParticles([]);
  }, [motion]);
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );
  const toggleMotion = useCallback(
    () =>
      setPreference((value) => {
        const next = value === "off" ? "on" : "off";
        try {
          localStorage.setItem("pen-page.motion", next);
        } catch {}
        return next;
      }),
    [],
  );
  const show = useCallback((value) => {
    setModal((current) => {
      if (!current) opener.current = document.activeElement;
      return value;
    });
  }, []);
  const closeModal = useCallback(() => {
    setModal(null);
    requestAnimationFrame(() => {
      if (opener.current?.isConnected)
        opener.current.focus({ preventScroll: true });
    });
  }, []);
  const openVisit = useCallback(
    (program = "") => show({ type: "visit", program }),
    [show],
  );
  const openProgram = useCallback(
    (program) => show({ type: "program", program }),
    [show],
  );
  const openStory = useCallback(
    (story) => show({ type: "story", story }),
    [show],
  );
  const openPhoto = useCallback(
    (photo) => show({ type: "photo", photo }),
    [show],
  );
  const celebrate = useCallback(
    (element) => {
      if (!motion) return;
      const rect = element.getBoundingClientRect(),
        batch = ++sequence.current;
      const colors = ["#EAAA1F", "#F63E02", "#0C2151"];
      setParticles((old) => [
        ...old,
        ...Array.from({ length: 15 }, (_, index) => ({
          id: `${batch}-${index}`,
          batch,
          style: {
            "--start-x": `${rect.left + rect.width / 2}px`,
            "--start-y": `${rect.top + rect.height * 0.45}px`,
            "--end-x": `${(Math.random() - 0.5) * 240}px`,
            "--end-y": `${-50 - Math.random() * 135}px`,
            "--spin": `${Math.random() * 600 - 300}deg`,
            "--color": colors[index % 3],
          },
        })),
      ]);
      const timer = setTimeout(() => {
        setParticles((old) => old.filter((p) => p.batch !== batch));
        timers.current.delete(timer);
      }, 1000);
      timers.current.add(timer);
    },
    [motion],
  );
  const value = useMemo(
    () => ({
      motion,
      toggleMotion,
      modal,
      closeModal,
      openVisit,
      openProgram,
      openStory,
      openPhoto,
      celebrate,
    }),
    [
      motion,
      toggleMotion,
      modal,
      closeModal,
      openVisit,
      openProgram,
      openStory,
      openPhoto,
      celebrate,
    ],
  );
  return (
    <SchoolContext.Provider value={value}>
      {children}
      <div id="confetti-layer" aria-hidden="true">
        {particles.map((p) => (
          <i key={p.id} className="confetti-piece" style={p.style} />
        ))}
      </div>
    </SchoolContext.Provider>
  );
}
export function useSchool() {
  const value = useContext(SchoolContext);
  if (!value) throw new Error("School components require SchoolProvider.");
  return value;
}
