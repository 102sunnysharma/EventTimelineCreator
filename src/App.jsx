import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";

import AddMilestone from "./Componets/AddMilestone";
import FilterBar from "./Componets/FilterBar";
import ProgressBar from "./Componets/ProgressBar";
import Timeline from "./Componets/Timeline";

function App() {
  const [milestones, setMilestones] = useState(() => {
    const saved = localStorage.getItem("milestones");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: uuidv4(),
            title: "Project Planning",
            description: "Gather requirements and create roadmap",
            date: "2026-06-20",
            status: "Completed",
          },
          {
            id: uuidv4(),
            title: "UI Design",
            description: "Create wireframes and design system",
            date: "2026-06-25",
            status: "In Progress",
          },
          {
            id: uuidv4(),
            title: "Development",
            description: "Build core functionality",
            date: "2026-07-01",
            status: "Planned",
          },
        ];
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("milestones", JSON.stringify(milestones));
  }, [milestones]);

  const addMilestone = (data) => {
    setMilestones([
      ...milestones,
      {
        id: uuidv4(),
        ...data,
      },
    ]);
  };

  const filteredMilestones =
    filter === "All"
      ? milestones
      : milestones.filter((item) => item.status === filter);

  const completedCount = milestones.filter(
    (item) => item.status === "Completed"
  ).length;

  const progress =
    milestones.length === 0
      ? 0
      : Math.round((completedCount / milestones.length) * 100);

  return (
    <div className="app">
      <div className="container">
        <h1 className="main-title">Event Timeline Creator</h1>
        <p className="subtitle">
          Track milestones, monitor progress and visualize your roadmap
        </p>

        <ProgressBar progress={progress} />

        <AddMilestone addMilestone={addMilestone} />

        <FilterBar filter={filter} setFilter={setFilter} />

        <Timeline milestones={filteredMilestones} />
      </div>
    </div>
  );
}

export default App;