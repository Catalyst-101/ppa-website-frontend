import { useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";
export default function WonderGang() {
  const { celebrate } = useSchool();
  const [speech, setSpeech] = useState("A whole little gang, cheering you on.");
  return (
    <>
      <div className="wrap buddy-group">
        <div className="text-center reveal">
          <p className="eyebrow text-flame">
            A FEW EXTRA FRIENDS ALONG THE WAY
          </p>
          <h2 className="section-title">Meet the Wonder Gang.</h2>
          <p className="section-intro mx-auto">
            Our little champions of curiosity, kindness, creativity, and
            courage. Give a friend a tap for a tiny bit of encouragement.
          </p>
        </div>
        <div className="buddy-stage">
          <button
            className="buddy-tap reveal"
            data-buddy="Barnaby"
            data-quote="Barnaby says: A little kindness can make someone’s whole day."
            aria-label="Say hello to Barnaby"
            onClick={(event) => {
              setSpeech(
                "Barnaby says: A little kindness can make someone’s whole day.",
              );
              celebrate(event.currentTarget);
            }}
          >
            <svg className="bob" aria-hidden="true">
              <use href="#buddy-bear"></use>
            </svg>
            <strong>Barnaby</strong>
            <span>The kindness keeper</span>
          </button>
          <button
            className="buddy-tap reveal"
            data-buddy="Pip"
            data-quote="Pip says: You don’t have to get it right the first time. Let’s give it a go!"
            aria-label="Say hello to Pip"
            onClick={(event) => {
              setSpeech(
                "Pip says: You don’t have to get it right the first time. Let’s give it a go!",
              );
              celebrate(event.currentTarget);
            }}
          >
            <svg className="bob" aria-hidden="true">
              <use href="#buddy-bunny"></use>
            </svg>
            <strong>Pip</strong>
            <span>The brave little explorer</span>
          </button>
          <button
            className="buddy-tap reveal"
            data-buddy="Ollie"
            data-quote="Ollie says: Great discoveries often start with a tiny “why?”"
            aria-label="Say hello to Ollie"
            onClick={(event) => {
              setSpeech(
                "Ollie says: Great discoveries often start with a tiny “why?”",
              );
              celebrate(event.currentTarget);
            }}
          >
            <svg className="bob" aria-hidden="true">
              <use href="#buddy-owl"></use>
            </svg>
            <strong>Ollie</strong>
            <span>The question collector</span>
          </button>
          <button
            className="buddy-tap reveal"
            data-buddy="Penny"
            data-quote="Penny says: Your next wonderful idea might start with one little scribble."
            aria-label="Say hello to Penny"
            onClick={(event) => {
              setSpeech(
                "Penny says: Your next wonderful idea might start with one little scribble.",
              );
              celebrate(event.currentTarget);
            }}
          >
            <svg className="bob" aria-hidden="true">
              <use href="#buddy-pencil"></use>
            </svg>
            <strong>Penny</strong>
            <span>The big idea maker</span>
          </button>
        </div>
        <p id="buddy-speech" className="buddy-speech" role="status">
          {speech}
        </p>
      </div>
    </>
  );
}
