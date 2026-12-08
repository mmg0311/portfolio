import React from "react";

const resumeUrl = "https://drive.google.com/file/d/1NSwWu0qtjJfLXwB5mR-IVowIJlY0f1ty/view?usp=sharing";

const Float = () => (
  <div className="float">
    <a href={resumeUrl} target="_blank" rel="noreferrer" aria-label="View Mohak Gadge resume">
      <i className="fas fa-file-alt" aria-hidden="true"></i>
      <span>View resume</span>
      <i className="fas fa-arrow-up-right-from-square float__arrow" aria-hidden="true"></i>
    </a>
  </div>
);

export default Float;
