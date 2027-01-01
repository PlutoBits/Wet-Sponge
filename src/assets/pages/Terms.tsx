function Terms() {
  return (
    <>
      <div className="intro">
        <div className="handing">LEGAL</div>
        <div className="title">Terms of Service</div>
        <div className="aboutwebsite">
          Please read these terms carefully before using Wet Sponge.
        </div>
      </div>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        {/* Diagonal manga panel split */}
        <line x1="3" y1="10" x2="21" y2="8" />
        <line x1="12" y1="9" x2="10" y2="21" />
      </svg>
    </>
  );
}

export default Terms;
