import React from "react";

function ProjectCard({ project, toggleStatus }) {
  return (
    <div className="card">
      <h2>{project.project_name}</h2>
      <p><strong>Project Head:</strong> {project.project_head}</p>
      <p><strong>Client:</strong> {project.client_name}</p>
      <p><strong>Start Date:</strong> {project.start_date}</p>
      <p><strong>End Date:</strong> {project.end_date}</p>
      <p>
        <strong>SOW:</strong>{" "}
        <a href={project.sow_link} target="_blank" rel="noreferrer">
          View Document
        </a>
      </p>

      <div className="status">
        <span>Status: {project.status}</span>
        <button onClick={toggleStatus}>
          {project.status === "Ongoing" ? "Mark Completed" : "Mark Ongoing"}
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
