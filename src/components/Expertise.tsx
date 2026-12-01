import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode, faGamepad } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
  "React",
  "TypeScript",
  "Java",
  "JavaScript",
  "HTML5",
  "CSS3",
  "SASS",
  "Prisma",
  "Git",
  "Github Actions",
  "Python",
  "SQL",
  "Bash",
  "PostgreSQL",
  "Postman",
  "Gherkin",
  "Cucumber",
  "Jest",
  "Node.js",
  "npm",
];

const labelsSecond = [
  "Unity",
  "C#",
  "Godot",
  "Blender",
  "VR Development",
  "Oculus Quest",
  "HTC Vive",

];


function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>Expertise</h1>
        <div className="skills-grid">
          <div className="skill">
            <FontAwesomeIcon icon={faLaptopCode} size="3x" />
            <h3>General Computer Science & Full Stack Web Development</h3>
            <p>During my professional career so far I have developed a few web applications and projects. I have a strong proficiency in the SDLC process and frontend + backend development, as well as some knowledge in server administration and networks.</p>
            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>
              {labelsFirst.map((label, index) => (
                <Chip key={index} className='chip' label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faGamepad} size="3x" />
            <h3>Game Development</h3>
            <p>Through my Bachelor's degree as well as an internship and some time in the industry, I have experience in game development, mostly through Unity, both in VR and non-VR projects.</p>
            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>
              {labelsSecond.map((label, index) => (
                <Chip key={index} className='chip' label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;
