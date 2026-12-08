import React from "react";
import ExperienceCard from "./ExperienceCard";
import MicrosoftLogo from "../../assets/images/microsoft.svg";
import CienaLogo from "../../assets/images/ciena.svg";
import DailykitLogo from "../../assets/images/dailykit.svg";

const experiences = [
  {
    role: "Software Engineer II",
    company: "Microsoft",
    dates: "May 2025 – Present",
    location: "Hyderabad, India",
    logo: MicrosoftLogo,
    bullets: [
      "Led a zero-downtime SAP pipeline migration across sovereign clouds, supporting millions of transactions with zero data loss.",
      "Built an event-driven data onboarding platform with automated scheduling, idempotency, and failure recovery.",
      "Automated workflows and resolved telemetry bottlenecks, reducing P95 latency and execution timeouts.",
      "Drove S360 compliance by remediating critical infrastructure vulnerabilities and production health alerts.",
    ],
  },
  {
    role: "Software Engineer II",
    company: "Ciena",
    dates: "Jan 2024 – May 2025",
    location: "Pune, India",
    logo: CienaLogo,
    bullets: [
      "Designed an OR-Tools algorithm for optimal netflow exporter-to-recorder mapping.",
      "Developed an automation framework to test pull requests for report inconsistencies and inaccuracies.",
      "Addressed critical memory leaks and performance bottlenecks to improve product stability.",
      "Created Bash scripts to automate recurring engineering workflows.",
    ],
  },
  {
    role: "Software Engineer I",
    company: "Ciena",
    dates: "Aug 2021 – Dec 2023",
    location: "Pune, India",
    logo: CienaLogo,
    bullets: [
      "Redesigned Traffic Explorer architecture to increase received netflows from 40k/sec to 120k/sec.",
      "Improved performance by bypassing the application layer and managing traffic distribution effectively.",
      "Resolved customer-critical issues to improve application stability and user satisfaction.",
    ],
  },
  {
    role: "Full Stack Development Intern",
    company: "Dailykit",
    dates: "Feb 2020 – Jun 2020",
    location: "Bengaluru, India",
    logo: DailykitLogo,
    bullets: [
      "Built responsive interfaces and interactive features for an ingredient web application.",
      "Developed a mailing service and template engine for dynamic email templates.",
      "Translated web applications into eight languages using internationalization workflows.",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="exp">
    <div className="exp__container">
      <div className="exp__header">
        <h3>Experience</h3>
      </div>
      <div className="exp__content">
        <div className="row">
          {experiences.map((experience) => (
            <div className="col" key={`${experience.company}-${experience.dates}`}>
              <ExperienceCard {...experience} />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
