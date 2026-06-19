import { useEffect, useRef } from "react";
import gsap from "gsap";

const TimelineItem = ({ milestone, index }) => {
  const cardRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      {
        opacity: 0,
        y: 80,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: index * 0.15,
        ease: "power3.out",
      }
    );
  }, [index]);

  const getStatusClass = () => {
    switch (milestone.status) {
      case "Completed":
        return "completed";

      case "In Progress":
        return "progress";

      case "Delayed":
        return "delayed";

      default:
        return "planned";
    }
  };

  return (
    <div
      className={`timeline-item ${
        index % 2 === 0 ? "left" : "right"
      }`}
    >
      <div className="timeline-dot"></div>

      <div
        ref={cardRef}
        className={`timeline-card ${getStatusClass()}`}
      >
        <div className="card-top">
          <span className={`status-badge ${getStatusClass()}`}>
            {milestone.status}
          </span>

          <span className="date">
            {milestone.date}
          </span>
        </div>

        <h3>{milestone.title}</h3>

        <p>{milestone.description}</p>
      </div>
    </div>
  );
};

export default TimelineItem;