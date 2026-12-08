import React from "react";

const ExperienceCard = ({ role, company, dates, location, logo, logoAlt, bullets }) => (
  <article className="exp__card">
    <div className="exp__cardContainer">
      <div className="exp__cardHeader">
        <div className="exp__identity">
          {logo && (
            <div className="exp__logoFrame">
              <img className="exp__logo" src={logo} alt={logoAlt || company} />
              <span className="exp__brandName">{company}</span>
            </div>
          )}
          <div className="exp__titleBlock">
          <h3>{role}</h3>
          <p className="exp__company">
              {location}
          </p>
          </div>
        </div>
        <span className="exp__dates">{dates}</span>
      </div>
      <ul>
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  </article>
);

export default ExperienceCard;
