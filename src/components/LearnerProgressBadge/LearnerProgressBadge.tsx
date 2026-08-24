import React from "react";
import "./LearnerProgressBadge.css";

type ProgressStatus =
  | "default"
  | "in-progress"
  | "completed"
  | "disabled";

interface LearnerProgressBadgeProps {
  status: ProgressStatus;
  label?: string;
}

const LearnerProgressBadge: React.FC<LearnerProgressBadgeProps> = ({
  status,
  label,
}) => {
  const defaultLabels = {
    default: "Not Started",
    "in-progress": "In Progress",
    completed: "Completed",
    disabled: "Disabled",
  };

  return (
    <span className={`progress-badge progress-badge--${status}`}>
      {label || defaultLabels[status]}
    </span>
  );
};

export default LearnerProgressBadge;