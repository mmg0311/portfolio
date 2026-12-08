import React from "react";
import ProjectCard from "./ProjectCard";
const Project = () => {
  const projects = [
    {
      index: 1,
      title: "Placement Automation Tool",
      detail:
        "A centralized platform for employers, students, and administrators to manage job postings, resume submissions, interview scheduling, and results.",
      git: "https://github.com/pictplacementmodule",
      live: "",
      tech: "React,Spring Boot,REST API,PostgreSQL,Figma",
    },
    {
      index: 2,
      title: "Integrated Library System",
      detail:
        "A web-based system for managing student data, books, borrowing transactions, reporting, tracking, and library financial services.",
      git: "https://github.com/mmg0311/E-bookFinder",
      live: "",
      tech: "Java,Servlets,HTML,CSS,Bootstrap,MySQL",
    },
    {
      index: 3,
      title: "Developers Community",
      detail:
        "A community platform where developers can ask project questions and share knowledge with one another.",
      git: "https://github.com/mmg0311/Developers-Community",
      live: "",
      tech: "React,Redux,Firebase",
    },
    {
      index: 4,
      title: "Pomodoro Clock",
      detail:
        "This app is inspired by Pomodoro Technique which is a time management method developed by Francesco Cirillo.",
      git: "https://github.com/mmg0311/pomodoro-clock-freecodecamp",
      live:
        "https://codesandbox.io/s/github/mmg0311/pomodoro-clock-freecodecamp",
      image: "../../assets/images/placementmodule.PNG",
      tech: "ReactJS,react hooks",
    },
  ];
  return (
    <section id="projects" className="project">
      <div className="project__container">
        <div className="project__header">
          <h3>My Projects</h3>
        </div>
        <div className="project__content">
          <ProjectCard data={projects[0]} />
          <ProjectCard data={projects[1]} />
          <ProjectCard data={projects[2]} />
          <ProjectCard data={projects[3]} />
        </div>
      </div>
    </section>
  );
};

export default Project;
