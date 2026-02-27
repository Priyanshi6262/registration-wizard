function ProgressBar({ step }) {
  return (
    <div className="progress-container">
      <p>Step {step} of 3</p>
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${(step / 3) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;