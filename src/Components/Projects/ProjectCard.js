import React from "react";
const ProjectCard = ({ data }) => {
  return (
    <article className="project__card">
      <div className="card__details">
        <div className="project__cardTopline">
          <span className="project__number">{String(data.index).padStart(2, "0")}</span>
          <span className="project__type">PROJECT</span>
        </div>
        <h3>{data.title}</h3>
        <p>{data.detail}</p>
        <div className="chips-container">
          {data.tech.split(",").map((t, ind) => (
            <span key={ind} className="chip">
              {"#" + t.toLowerCase()}
            </span>
          ))}
        </div>
        <div className="project__cardlinks">
          <a href={data.git} target="_blank" rel="noreferrer">
            <i className="fab fa-github fa-lg"></i> Github
          </a>
          {data.live && (
            <a href={data.live} target="_blank" rel="noreferrer">
              <i className="far fa-play-circle fa-lg"></i> Live Preview
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
