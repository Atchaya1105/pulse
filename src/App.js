import React, { useState } from "react";
import "./styles.css";

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      project_name: "AI Chatbot System",
      client_name: "TechNova Pvt Ltd",
      project_head: "Arun Kumar",
      sow_file: "/sow/dataanalysis_SOW.pdf",
      status: "Ongoing",
      team: [
        { employee_id: "EMP101", name: "Rahul", role: "Frontend Dev" },
        { employee_id: "EMP102", name: "Sneha", role: "Backend Dev" }
      ],
      tasks: [
        { task_name: "UI Design", status: "Completed" },
        { task_name: "API Development", status: "Ongoing" }
      ]
    },
    {
      id: 2,
      project_name: "E-Commerce Platform",
      client_name: "ShopEase",
      project_head: "Priya Sharma",
      sow_file: "/sow/sample1.pdf",
      status: "Ongoing",
      team: [
        { employee_id: "EMP104", name: "Ajay", role: "Full Stack Dev" }
      ],
      tasks: [
        { task_name: "Payment Gateway", status: "Ongoing" }
      ]
    },
    {
      id: 3,
      project_name: "Hospital Management System",
      client_name: "MediCare Hospitals",
      project_head: "Ramesh Kumar",
      sow_file: "/sow/sample.pdf",
      status: "Ongoing",
      team: [
        { employee_id: "EMP201", name: "Divya", role: "Backend Dev" },
        { employee_id: "EMP202", name: "Karthik", role: "Database Admin" },
        { employee_id: "EMP203", name: "Nisha", role: "QA Engineer" }
      ],
      tasks: [
        { task_name: "Patient Registration", status: "Completed" },
        { task_name: "Doctor Scheduling", status: "Ongoing" },
        { task_name: "Billing Integration", status: "Ongoing" }
      ]
    },
    {
      id: 4,
      project_name: "Banking Analytics Dashboard",
      client_name: "SecureBank Ltd",
      project_head: "Naveen Raj",
      sow_file:"/sow/dataanalysis_SOW.pf",
      status: "Completed",
      team: [
        { employee_id: "EMP204", name: "Anjali", role: "React Dev" },
        { employee_id: "EMP205", name: "Manoj", role: "API Dev" },
        { employee_id: "EMP206", name: "Surya", role: "Data Analyst" }
      ],
      tasks: [
        { task_name: "Authentication Module", status: "Completed" },
        { task_name: "Transaction Reports", status: "Completed" },
        { task_name: "Audit Logs", status: "Completed" }
      ]
    },
    {
      id: 5,
      project_name: "University ERP System",
      client_name: "GreenField University",
      project_head: "Sathish Kumar",
      sow_file: "/sow/sample1.pdf",
      status: "Ongoing",
      team: [
        { employee_id: "EMP207", name: "Lakshmi", role: "Frontend Dev" },
        { employee_id: "EMP208", name: "Gopi", role: "Backend Dev" },
        { employee_id: "EMP209", name: "Arun", role: "DevOps Engineer" }
      ],
      tasks: [
        { task_name: "Student Portal", status: "Completed" },
        { task_name: "Faculty Management", status: "Ongoing" },
        { task_name: "Attendance System", status: "Ongoing" }
      ]
    },
    {
      id: 6,
      project_name: "Retail Inventory System",
      client_name: "MegaMart Retail",
      project_head: "Priya Verma",
      sow_file: "/sow/sample.pdf",
      status: "Ongoing",
      team: [
        { employee_id: "EMP210", name: "Rahul", role: "Full Stack Dev" },
        { employee_id: "EMP211", name: "Meena", role: "UI/UX Designer" },
        { employee_id: "EMP212", name: "Vikram", role: "Testing Engineer" }
      ],
      tasks: [
        { task_name: "Inventory Tracking", status: "Completed" },
        { task_name: "Supplier Integration", status: "Ongoing" },
        { task_name: "Sales Analytics", status: "Ongoing" }
      ]
    }
  ]);

  const toggleTaskStatus = (pIndex, tIndex) => {
    const updated = [...projects];
    updated[pIndex].tasks[tIndex].status =
      updated[pIndex].tasks[tIndex].status === "Ongoing"
        ? "Completed"
        : "Ongoing";
    setProjects(updated);
  };

  const toggleProjectStatus = (pIndex) => {
    const updated = [...projects];
    updated[pIndex].status =
      updated[pIndex].status === "Completed"
        ? "Ongoing"
        : "Completed";
    setProjects(updated);

    // 🔥 Here you can later call backend API to trigger email
  };

  const handleSowUpload = (e, pIndex) => {
    const file = e.target.files[0];
    if (!file) return;

    const updated = [...projects];
    updated[pIndex].sow_file = URL.createObjectURL(file);
    setProjects(updated);
  };

  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === "Completed").length;
  const ongoingProjects = projects.filter(p => p.status === "Ongoing").length;

  return (
    <div className="container">
      <h1>Pulse Project Dashboard</h1>

      <div className="dashboard">
        <div className="summary-card">Total: {totalProjects}</div>
        <div className="summary-card completed-card">
          Completed: {completedProjects}
        </div>
        <div className="summary-card ongoing-card">
          Ongoing: {ongoingProjects}
        </div>
      </div>

      {projects.map((project, pIndex) => (
        <div key={project.id} className="card">
          <h2>{project.project_name}</h2>
          <p><strong>Client:</strong> {project.client_name}</p>
          <p><strong>Head:</strong> {project.project_head}</p>

          <div className={`status ${project.status === "Completed" ? "completed" : "ongoing"}`}>
            {project.status}
          </div>

          <button
            className="toggle-btn"
            onClick={() => toggleProjectStatus(pIndex)}
          >
            {project.status === "Completed"
              ? "Mark as Ongoing"
              : "Mark as Completed"}
          </button>

          <h3>SOW Document</h3>
          
          {project.sow_file && (
            <p>
              <a href={project.sow_file} target="_blank" rel="noreferrer">
                View Uploaded SOW
              </a>
            </p>
          )}

          <h3>Team Members</h3>
          {project.team.map((member, i) => (
            <div key={i} className="item">
              {member.name} ({member.role}) - {member.employee_id}
            </div>
          ))}

          <h3>Tasks</h3>
          {project.tasks.map((task, tIndex) => (
            <div key={tIndex} className="task-item">
              {task.task_name} — {task.status}
              <button
                className="small-btn"
                onClick={() => toggleTaskStatus(pIndex, tIndex)}
              >
                Toggle
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default App;