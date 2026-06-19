const ProgressBar = ({ progress }) => {
  return (
    <div className="progress-card">
      <div className="progress-header">
        <h2>Project Progress</h2>
        <span>{progress}%</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;