import React from "react";
import MicrosoftLogo from "../../assets/images/microsoft.svg";
import CienaLogo from "../../assets/images/ciena.svg";
import DailykitLogo from "../../assets/images/dailykit.svg";

const skillGroups = [
  { label: "Languages", items: ["C++", "Python", "Java", "Bash", "C#"] },
  { label: "Frameworks & APIs", items: ["React", "Spring Boot", "REST API", "Gtest"] },
  { label: "Data", items: ["MySQL", "PostgreSQL", "ClickHouse"] },
  { label: "Tools", items: ["Git", "Azure", "Postman", "Vim", "VS Code", "Figma"] },
];

const focusAreas = [
  ["01", "Build for reliability", "Idempotency, failure recovery, observability, and production health."],
  ["02", "Improve performance", "Data processing, traffic distribution, latency, and throughput."],
  ["03", "Automate the routine", "Developer tooling and workflows that make teams move faster."],
];

const Skills = () => (
  <section id="skills" className="skills">
    <div className="skills__container">
      <div className="skills__header">
        <p className="sectionEyebrow">My toolkit</p>
        <h3>Skills</h3>
        <p>Tools and technologies I use to build reliable software.</p>
      </div>
      <div className="skills__layout">
        <div className="skills__content">
          {skillGroups.map((group) => (
            <div className="skillGroup" key={group.label}>
              <h4>{group.label}</h4>
              <div className="skillGroup__items">
                {group.items.map((skill) => (
                  <span className="skillTag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <aside className="skills__aside">
          <div className="skills__asideTop">
            <span>Engineering focus</span>
            <span className="skills__status"><i></i> Always learning</span>
          </div>
          <div className="focusList">
            {focusAreas.map(([number, title, detail]) => (
              <div className="focusItem" key={number}>
                <span className="focusItem__number">{number}</span>
                <div>
                  <h4>{title}</h4>
                  <p>{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="skills__companyStrip">
            <span>Across teams at</span>
            <div className="skills__companyMarks">
              <div className="skills__companyMark"><span className="skills__companyLogo"><img src={MicrosoftLogo} alt="Microsoft" /></span><span>Microsoft</span></div>
              <div className="skills__companyMark"><span className="skills__companyLogo skills__companyLogo--ciena"><img src={CienaLogo} alt="Ciena" /></span><span>Ciena</span></div>
              <div className="skills__companyMark"><span className="skills__companyLogo skills__companyLogo--dailykit"><img src={DailykitLogo} alt="Dailykit" /></span><span>Dailykit</span></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default Skills;
