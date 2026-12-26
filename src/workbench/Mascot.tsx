// Decorative artwork stays separate from the interactive previews.
export function Mascot({ logo }: { logo: string }) {
  return (
    <svg
      className="mascot"
      aria-hidden="true"
      viewBox="0 0 510 240"
      fill="none"
      stroke="#392334"
      strokeWidth="3.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse
        stroke="none"
        cx="240"
        cy="221"
        rx="203"
        ry="10"
        fill="#ff9ebf"
        opacity=".32"
      />
      <path d="M41 217h424M28 217h3m448 0h12" strokeWidth="2.6" />
      <g className="code-note" transform="rotate(-10 111 86)">
        <path
          d="M58 55h77q10 0 10 10v35q0 10-10 10h-8l4 15-22-15H58q-10 0-10-10V65q0-10 10-10Z"
          fill="#fff"
        />
        <path
          d="M51 94v6q0 7 7 7h52l16 11-2-11h10q8 0 8-8v-5Z"
          stroke="none"
          fill="#f7e7f6"
        />
        <path
          d="m82 72-13 10 13 9m29-19 13 10-13 9M101 68 91 96"
          stroke="#ef487b"
          strokeWidth="5"
        />
      </g>
      <path
        d="M334 185q34-49 86-26-26 6-16 29-24-9-27 14-14-7-27 6Z"
        fill="#ffa5c0"
      />
      <path d="M352 189q15-21 39-23" strokeWidth="2.3" />
      <path d="M215 214q0-77 73-77 68 0 77 77Z" fill="white" />
      <path d="M286 175q53-6 64 31l-1 8h-75Z" fill="#ffe2eb" stroke="none" />
      <image href={logo} x="179" y="6" width="208" height="172" />
      <path d="M287 211q5-27 27-24 16 3 13 21l-4 5" fill="#fff" />
      <path d="M300 203v6m10-7v7" strokeWidth="2.4" />
      <path fill="#fc76a4" d="M125 208h205q5 0 2 5l-4 4H135Z" />
      <g transform="translate(0 13.02) scale(.943 .94)">
        <path fill="#ffabca" d="M110 138q-2-8 6-8h138q7 0 9 7l21 80H131Z" />
        <path d="M117 135h136q5 0 6 5l17 65" stroke="#ffe6f3" strokeWidth="4" />
        <path d="M134 208h147l1 6H136Z" fill="#ff75a6" stroke="none" />
        <path
          d="M199 190c-44-17-28-43-10-25 11-20 38-2 10 25Z"
          fill="white"
          strokeWidth="2.6"
        />
        <path
          d="m241 147 2 6 7 2-6 3-1 7-4-6-7-1 6-4Z"
          fill="#ffea83"
          strokeWidth="2"
        />
      </g>
      <g transform="translate(-5 0)">
        <path d="M69 188q-26-7-20 10 3 8 22 8" fill="#fff" />
        <path d="M64 180h43l-4 29q-1 7-9 7H77q-8 0-9-7Z" fill="#ffdf83" />
        <path d="M72 185h29" stroke="#fff8db" />
        <path
          d="M79 170c-12-13 10-12-1-27m15 26c-5-7 6-10 2-16"
          stroke="#c47794"
          strokeWidth="2.7"
        />
      </g>
      <g className="floating-heart">
        <path d="M423 59c-40-42-57 15-13 34 51-4 48-59 13-34Z" fill="#ff6299" />
        <path d="M399 62q1-6 8-5" stroke="#fff" strokeWidth="4" />
      </g>
      <path
        d="m448 119 5 12 12 4-12 4-5 13-4-13-13-4 13-4ZM145 15l4 10 10 3-10 4-4 11-3-11-10-4 10-3Z"
        fill="#ffe079"
        strokeWidth="2.5"
      />
      <path
        d="M34 134v13m-6-7h12m368-31v10m-5-5h10"
        stroke="#ef6396"
        strokeWidth="3"
      />
      <g transform="translate(15 -1) rotate(12 439 198)" strokeWidth="3">
        <path d="m420 182 8 32 7-8 11 10 6-7-10-9 10-6Z" fill="#fff" />
        <path d="m413 175-6-6m18 4 2-8m-21 22-7 2" />
      </g>
    </svg>
  );
}
