export default function Waves() {
  return (
    <svg className="waves" aria-hidden="true" viewBox="0 0 1440 340" preserveAspectRatio="none">
      <defs>
        <path id="w" d="M0 0Q180-60 360 0T720 0T1080 0T1440 0T1800 0T2160 0" fill="none" stroke="#7DD3FC" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </defs>
      <g className="wv">
        <use href="#w" y="70" />
        <use href="#w" y="100" />
        <use href="#w" y="130" />
      </g>
      <g className="wv" style={{ animationDuration: "34s", animationDelay: "-9s" }}>
        <use href="#w" y="160" opacity=".7" />
        <use href="#w" y="190" opacity=".7" />
      </g>
      <g className="wv" style={{ animationDuration: "42s", animationDelay: "-17s" }}>
        <use href="#w" y="220" opacity=".45" />
        <use href="#w" y="250" opacity=".45" />
        <use href="#w" y="280" opacity=".3" />
      </g>
    </svg>
  );
}
