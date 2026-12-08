import React from "react";
import MicrosoftLogo from "../../assets/images/microsoft.svg";
import CienaLogo from "../../assets/images/ciena.svg";
import DailykitLogo from "../../assets/images/dailykit.svg";

const highlights = [
  ["Millions", "transactions supported through a zero-downtime SAP migration"],
  ["3× faster", "netflow throughput improved from 40k/sec to 120k/sec"],
  ["Event-driven", "onboarding platforms with scheduling, idempotency, and recovery"],
  ["8 languages", "delivered through internationalized web applications"],
];

const About = () => (
  <section id="about" className="about">
    <div className="about__layout">
      <div className="about__card">
        <p className="sectionEyebrow">A little about me</p>
        <h3 className="about__cardHeader">Building systems people can rely on.</h3>
        <p className="about__cardContent">
          I’m Mohak Gadge, a Software Engineer II at Microsoft based in
          Hyderabad. I work across distributed systems, data platforms,
          telemetry, cloud migrations, and developer tooling. My earlier work
          at Ciena focused on network data processing, performance, automation,
          and production stability.
        </p>
        <div className="about__companies" aria-label="Companies I have worked with">
          <span className="about__companiesLabel">Experience across</span>
          <div className="companyMarks">
            <div className="companyMarks">
              <div className="companyMark"><img src={MicrosoftLogo} alt="Microsoft" /><span>Microsoft</span></div>
              <div className="companyMark"><img src={CienaLogo} alt="Ciena" /><span>Ciena</span></div>
              <div className="companyMark"><img src={DailykitLogo} alt="Dailykit" /><span>Dailykit</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="about__highlights">
        {highlights.map(([value, detail]) => (
          <div className="about__highlight" key={value}>
            <strong>{value}</strong>
            <span>{detail}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
