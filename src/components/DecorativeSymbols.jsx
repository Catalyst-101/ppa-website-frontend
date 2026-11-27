export default function DecorativeSymbols() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="absolute h-0 w-0 overflow-hidden"
      aria-hidden="true"
    >
      <defs>
        {/* Small decorative symbols have padded white outlines; character outlines use the existing styles. */}

        {/* sun */}
        <symbol id="sun" viewBox="0 0 100 100" overflow="hidden">
          <g transform="translate(8 8) scale(0.84)">
            <g fill="currentColor">
              <path d="M50 0 59 15 75 7 76 25 94 25 86 42 100 50 85 59 93 75 75 76 75 94 58 86 50 100 41 85 25 93 24 75 6 75 14 58 0 50 15 41 7 25 25 24 25 6 42 14Z" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill" />
              <circle cx="50" cy="50" r="32" />
            </g>
            <g fill="#0C2151">
              <ellipse cx="39" cy="45" rx="3" ry="5" />
              <ellipse cx="61" cy="45" rx="3" ry="5" />
            </g>
            <path d="M39 60 Q50 72 62 59" fill="none" stroke="#0C2151" strokeWidth="3.3" strokeLinecap="round" />
          </g>
        </symbol>

        {/* flower */}
        <symbol id="flower" viewBox="0 0 100 100" overflow="hidden">
          <g transform="translate(8 8) scale(0.84)">
            <g stroke="#FFFFFF" strokeLinejoin="round" strokeLinecap="round">
              <ellipse cx="50" cy="20" rx="13" ry="19" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="72" cy="28" rx="13" ry="19" transform="rotate(45 72 28)" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="80" cy="50" rx="13" ry="19" transform="rotate(90 80 50)" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="72" cy="72" rx="13" ry="19" transform="rotate(135 72 72)" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="50" cy="80" rx="13" ry="19" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="28" cy="72" rx="13" ry="19" transform="rotate(45 28 72)" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="20" cy="50" rx="13" ry="19" transform="rotate(90 20 50)" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="28" cy="28" rx="13" ry="19" transform="rotate(135 28 28)" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx="50" cy="50" r="27" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx="50" cy="50" r="20" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="43" cy="47" rx="2.5" ry="3.6" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <ellipse cx="57" cy="47" rx="2.5" ry="3.6" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <path d="M43 57q7 7 14 0" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g fill="currentColor">
              <ellipse cx="50" cy="20" rx="13" ry="19" />
              <ellipse cx="72" cy="28" rx="13" ry="19" transform="rotate(45 72 28)" />
              <ellipse cx="80" cy="50" rx="13" ry="19" transform="rotate(90 80 50)" />
              <ellipse cx="72" cy="72" rx="13" ry="19" transform="rotate(135 72 72)" />
              <ellipse cx="50" cy="80" rx="13" ry="19" />
              <ellipse cx="28" cy="72" rx="13" ry="19" transform="rotate(45 28 72)" />
              <ellipse cx="20" cy="50" rx="13" ry="19" transform="rotate(90 20 50)" />
              <ellipse cx="28" cy="28" rx="13" ry="19" transform="rotate(135 28 28)" />
              <circle cx="50" cy="50" r="27" />
            </g>
            <circle cx="50" cy="50" r="20" fill="#EAAA1F" />
            <ellipse cx="43" cy="47" rx="2.5" ry="3.6" fill="#0C2151" />
            <ellipse cx="57" cy="47" rx="2.5" ry="3.6" fill="#0C2151" />
            <path d="M43 57q7 7 14 0" fill="none" stroke="#0C2151" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </symbol>

        {/* spark */}
        <symbol id="spark" viewBox="0 0 32 32" overflow="hidden">
          <g transform="translate(2.56 2.56) scale(0.84)">
            <path d="m16 2 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="currentColor" stroke="#FFFFFF" strokeWidth="1.2" strokeLinejoin="round" paintOrder="stroke fill" />
          </g>
        </symbol>

        {/* heart */}
        <symbol id="heart" viewBox="0 0 32 32" overflow="hidden">
          <clipPath id="ppa-heart-outside" clipPathUnits="userSpaceOnUse">
            <path d="M-8 -8 H40 V40 H-8 Z M16 27S3 19 3 10a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 9-13 17-13 17Z" clipRule="evenodd" />
          </clipPath>
          <g transform="translate(2.56 2.56) scale(0.84)">
            <g clipPath="url(#ppa-heart-outside)" fill="none" stroke="#FFFFFF" strokeLinejoin="round" strokeLinecap="round">
              <path d="M16 27S3 19 3 10a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 9-13 17-13 17Z" strokeWidth="3.4" />
            </g>
            <path d="M16 27S3 19 3 10a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 9-13 17-13 17Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </symbol>

        {/* book */}
        <symbol id="book" viewBox="0 0 32 32" overflow="hidden">
          <clipPath id="ppa-book-outside" clipPathUnits="userSpaceOnUse">
            <path d="M-8 -8 H40 V40 H-8 Z M16 8c-4-4-9-4-13-3v20c5-1 9 0 13 3 4-3 8-4 13-3V5c-4-1-9-1-13 3Z" clipRule="evenodd" />
          </clipPath>
          <g transform="translate(2.56 2.56) scale(0.84)">
            <g clipPath="url(#ppa-book-outside)" fill="none" stroke="#FFFFFF" strokeLinejoin="round" strokeLinecap="round">
              <path d="M16 8c-4-4-9-4-13-3v20c5-1 9 0 13 3 4-3 8-4 13-3V5c-4-1-9-1-13 3Z" strokeWidth="3.2" />
            </g>
            <path d="M16 8c-4-4-9-4-13-3v20c5-1 9 0 13 3 4-3 8-4 13-3V5c-4-1-9-1-13 3Zm0 0v20M7 10l5 1M7 15l5 1m8-5 5-1m-5 6 5-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </symbol>

        {/* leaf */}
        <symbol id="leaf" viewBox="0 0 32 32" overflow="hidden">
          <clipPath id="ppa-leaf-outside" clipPathUnits="userSpaceOnUse">
            <path d="M-8 -8 H40 V40 H-8 Z M6 26C-2 7 14 2 28 4c2 16-4 28-20 20Z" clipRule="evenodd" />
          </clipPath>
          <g transform="translate(2.56 2.56) scale(0.84)">
            <g clipPath="url(#ppa-leaf-outside)" fill="none" stroke="#FFFFFF" strokeLinejoin="round" strokeLinecap="round">
              <path d="M6 26C-2 7 14 2 28 4c2 16-4 28-20 20" strokeWidth="3.4" />
              <path d="M4 29l5-6" strokeWidth="3.4" />
            </g>
            <path d="M6 26C-2 7 14 2 28 4c2 16-4 28-20 20L22 10M15 18l-2-8m2 8 9 1M4 29l5-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </symbol>

        {/* check */}
        <symbol id="check" viewBox="0 0 24 24" overflow="hidden">
          <g transform="translate(1.92 1.92) scale(0.84)">
            <path d="m5 12 4 4L19 6" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </symbol>

        {/* shield */}
        <symbol id="shield" viewBox="0 0 32 32" overflow="hidden">
          <clipPath id="ppa-shield-outside" clipPathUnits="userSpaceOnUse">
            <path d="M-8 -8 H40 V40 H-8 Z M16 3 28 8v8c0 7-12 13-12 13S4 23 4 16V8Z" clipRule="evenodd" />
          </clipPath>
          <g transform="translate(2.56 2.56) scale(0.84)">
            <g clipPath="url(#ppa-shield-outside)" fill="none" stroke="#FFFFFF" strokeLinejoin="round" strokeLinecap="round">
              <path d="M16 3 28 8v8c0 7-12 13-12 13S4 23 4 16V8Z" strokeWidth="3.2" />
            </g>
            <path d="M16 3 28 8v8c0 7-12 13-12 13S4 23 4 16V8Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="m10 15 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </symbol>

          <symbol id="buddy-bear" viewBox="0 0 220 250">
            <path
              d="M79 190 68 224q-10 17-26 7-8-10 8-18l8-33m85 10 10 35q10 16 25 4 7-11-10-17l-7-32"
              fill="#EAAA1F"
            ></path>
            <ellipse cx="111" cy="166" rx="61" ry="64" fill="#EAAA1F"></ellipse>
            <ellipse cx="111" cy="167" rx="40" ry="43" fill="#FFF1CE"></ellipse>
            <circle cx="60" cy="48" r="27" fill="#EAAA1F"></circle>
            <circle cx="162" cy="48" r="27" fill="#EAAA1F"></circle>
            <circle cx="60" cy="48" r="15" fill="#F4CB73"></circle>
            <circle cx="162" cy="48" r="15" fill="#F4CB73"></circle>
            <rect
              x="43"
              y="38"
              width="136"
              height="111"
              rx="53"
              fill="#EAAA1F"
            ></rect>
            <ellipse cx="88" cy="87" rx="5" ry="8" fill="#0C2151"></ellipse>
            <ellipse cx="135" cy="87" rx="5" ry="8" fill="#0C2151"></ellipse>
            <ellipse cx="112" cy="112" rx="26" ry="21" fill="#FFF1CE"></ellipse>
            <path d="M104 103q8-7 16 0l-8 8Z" fill="#0C2151"></path>
            <path
              d="M112 110v7m-11 0q11 13 22 0"
              stroke="#0C2151"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            ></path>
            <ellipse
              cx="69"
              cy="104"
              rx="10"
              ry="6"
              fill="#F63E02"
              opacity=".25"
            ></ellipse>
            <ellipse
              cx="153"
              cy="104"
              rx="10"
              ry="6"
              fill="#F63E02"
              opacity=".25"
            ></ellipse>
            <path
              d="m63 153 48 7 48-7v50l-48 9-48-9Z"
              fill="#0C2151"
              stroke="#FFFDF5"
              strokeWidth="3"
            ></path>
            <path
              d="M111 161v48m-34-39 23 4m-23 7 23 4m23-11 23-4m-23 15 23-4"
              stroke="#FFFDF5"
              strokeWidth="2"
              strokeLinecap="round"
            ></path>
            <ellipse
              cx="57"
              cy="174"
              rx="15"
              ry="19"
              fill="#EAAA1F"
              transform="rotate(-18 57 174)"
            ></ellipse>
            <ellipse
              cx="164"
              cy="174"
              rx="15"
              ry="19"
              fill="#EAAA1F"
              transform="rotate(18 164 174)"
            ></ellipse>
            <path d="m82 35 30-15 29 15-29 10Z" fill="#F63E02"></path>
            <path d="m141 35 13 8v15" fill="none" strokeLinecap="round" stroke="#F63E02" strokeWidth="3"></path>
            <circle cx="154" cy="61" r="4" fill="#F63E02"></circle>
          </symbol>
          <symbol id="buddy-bunny" viewBox="0 0 220 250">
            <ellipse
              cx="80"
              cy="47"
              rx="19"
              ry="45"
              fill="#F63E02"
              transform="rotate(-13 80 47)"
            ></ellipse>
            <ellipse
              cx="135"
              cy="44"
              rx="19"
              ry="43"
              fill="#F63E02"
              transform="rotate(9 135 44)"
            ></ellipse>
            <ellipse
              cx="80"
              cy="43"
              rx="8"
              ry="31"
              fill="#FFD1A9"
              transform="rotate(-13 80 43)"
            ></ellipse>
            <ellipse
              cx="135"
              cy="42"
              rx="8"
              ry="29"
              fill="#FFD1A9"
              transform="rotate(9 135 42)"
            ></ellipse>
            <path
              d="m77 181-6 40q-22 1-24 13h48l7-44m24-9 6 40q22 1 24 13h-48l-7-44"
              fill="#0C2151"
            ></path>
            <path
              d="M63 144q-25 20-32 46m125-43q28-23 29-51"
              stroke="#F63E02"
              strokeWidth="17"
              strokeLinecap="round"
            ></path>
            <path
              d="m184 96-5-14m7 13 7-11"
              stroke="#F63E02"
              strokeWidth="9"
              strokeLinecap="round"
            ></path>
            <rect
              x="65"
              y="126"
              width="91"
              height="82"
              rx="34"
              fill="#F63E02"
            ></rect>
            <rect x="73" y="151" width="75" height="47" rx="8" fill="#FFFDF5"></rect>
            <path
              d="M79 166h63m-63 16h63"
              stroke="#EAAA1F"
              strokeWidth="7"
              strokeLinecap="round"
            ></path>
            <rect
              x="48"
              y="65"
              width="123"
              height="89"
              rx="44"
              fill="#F63E02"
            ></rect>
            <ellipse cx="86" cy="102" rx="5" ry="7" fill="#0C2151"></ellipse>
            <ellipse cx="132" cy="102" rx="5" ry="7" fill="#0C2151"></ellipse>
            <ellipse cx="110" cy="122" rx="24" ry="17" fill="#FFD1A9"></ellipse>
            <path d="m103 114 7 9 8-9Z" fill="#0C2151"></path>
            <path
              d="M99 130q11 10 22 0"
              stroke="#0C2151"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            ></path>
          </symbol>
          <symbol id="buddy-owl" viewBox="0 0 220 250">
            <path
              d="m87 210-5 23m44-23 6 23m-62 0h24m26 0h24"
              stroke="#EAAA1F"
              strokeWidth="8"
              strokeLinecap="round"
            ></path>
            <path
              d="m49 80 5-52 42 28q17-5 33 0l41-28 5 52v87q-2 60-64 61-63-2-62-61Z"
              fill="#0C2151"
            ></path>
            <ellipse cx="111" cy="164" rx="45" ry="46" fill="#EAAA1F"></ellipse>
            <path
              d="M80 153h62m-62 15h62m-49 15h36"
              stroke="#FFFDF5"
              strokeWidth="4"
              strokeLinecap="round"
            ></path>
            <ellipse cx="82" cy="94" rx="32" ry="36" fill="#FFFDF5"></ellipse>
            <ellipse cx="140" cy="94" rx="32" ry="36" fill="#FFFDF5"></ellipse>
            <circle cx="87" cy="94" r="12" fill="#0C2151"></circle>
            <circle cx="135" cy="94" r="12" fill="#0C2151"></circle>
            <circle cx="91" cy="90" r="4" fill="#fff"></circle>
            <circle cx="139" cy="90" r="4" fill="#fff"></circle>
            <path d="m101 115 10 17 11-17Z" fill="#F63E02"></path>
            <path
              d="M48 129Q1 147 28 192l31-32m116-31q47 18 20 63l-31-32"
              fill="#0C2151"
            ></path>
            <path
              d="M31 178q9-27 22-31m138 31q-9-27-22-31"
              stroke="#FFFDF5"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            ></path>
            <path
              d="M69 50q39-15 81 0"
              stroke="#F63E02"
              strokeWidth="7"
              fill="none"
            ></path>
          </symbol>
          <symbol id="buddy-pencil" viewBox="0 0 180 250">
            <path
              d="m67 185-6 41-16 7m65-48 9 42 17 6"
              stroke="#0C2151"
              strokeWidth="9"
              strokeLinecap="round"
            ></path>
            <path
              d="m51 110-22 12-9-19m106 8 23-17-4-18"
              stroke="#0C2151"
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
            ></path>
            <rect
              x="51"
              y="49"
              width="76"
              height="143"
              rx="8"
              fill="#EAAA1F"
            ></rect>
            <path
              d="M74 54v133m30-133v133"
              stroke="#FFF1CE"
              strokeWidth="7"
            ></path>
            <path d="m51 51 38-47 38 47Z" fill="#FFD6A6"></path>
            <path d="m76 21 13-17 14 17Z" fill="#0C2151"></path>
            <rect x="51" y="174" width="76" height="25" fill="#0C2151"></rect>
            <path
              d="M51 199h76v10q0 15-16 15H67q-16 0-16-15Z"
              fill="#F63E02"
            ></path>
            <ellipse cx="76" cy="108" rx="5" ry="7" fill="#0C2151"></ellipse>
            <ellipse cx="104" cy="108" rx="5" ry="7" fill="#0C2151"></ellipse>
            <path
              d="M76 129q14 16 28 0"
              stroke="#0C2151"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            ></path>
          </symbol>
        </defs>
    </svg>
  );
}
