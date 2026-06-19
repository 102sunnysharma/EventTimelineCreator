import TimelineItem from "./TimelineItem";

const Timeline = ({ milestones }) => {
  return (
    <div className="timeline-wrapper">
      <div className="timeline-line"></div>

      {milestones.length === 0 ? (
        <div className="empty-state">
          No milestones found
        </div>
      ) : (
        milestones.map((milestone, index) => (
          <TimelineItem
            key={milestone.id}
            milestone={milestone}
            index={index}
          />
        ))
      )}
    </div>
  );
};

export default Timeline;