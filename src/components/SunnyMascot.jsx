import { useEffect, useRef, useState } from "react";
const greetings = [
  "Hello, little sunshine!",
  "A little curiosity looks good on you.",
  "What will you discover today?",
  "Keep growing, little dreamer.",
];
export default function SunnyMascot() {
  const [message, setMessage] = useState(""),
    index = useRef(0),
    timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  function greet() {
    setMessage(greetings[index.current++ % greetings.length]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 5000);
  }
  return (
    <div className="relative">
      <span
        id="mascot-bubble"
        className="mascot-bubble"
        role="status"
        hidden={!message}
      >
        {message}
      </span>
      <button
        id="mascot-button"
        className="mascot"
        aria-label="Say hello to Sunny, our sun mascot"
        onClick={greet}
      >
        <svg className="h-full w-full text-honey" aria-hidden="true">
          <use href="#sun" />
        </svg>
      </button>
    </div>
  );
}
