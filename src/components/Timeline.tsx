import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career History</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="2026 - present"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">MA Game Studies & Engineer Student</h3>
            <h4 className="vertical-timeline-element-subtitle">Klagenfurt, Austria</h4>
            <p>
              Game Studies, Game Theory, Game Development, Gender Studies, Game Jams
            </p>
            <div className="timeline-link">
              <a href="https://www.aau.at/en/studien/master-game-studies-and-engineering/" target="_blank" rel="noopener noreferrer">
                Learn more →
              </a>
            </div>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2026"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Junior Game Developer</h3>
            <h4 className="vertical-timeline-element-subtitle">Zaventem, Belgium</h4>
            <p>
              Game Development, Game Design, VR Development
            </p>
            <div className="timeline-link">
              <a href="https://raven-zaventem.be/" target="_blank" rel="noopener noreferrer">
                Learn more →
              </a>
            </div>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2026"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Junior Game Developer Intern</h3>
            <h4 className="vertical-timeline-element-subtitle">Zaventem, Belgium</h4>
            <p>
              Game Development, Game Design, VR Development
            </p>
            <div className="timeline-link">
              <a href="https://raven-zaventem.be/" target="_blank" rel="noopener noreferrer">
                Learn more →
              </a>
            </div>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2023 - 2026"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Computer Science Student</h3>
            <h4 className="vertical-timeline-element-subtitle">Leuven, Belgium</h4>
            <p>
              Programming, Software Development, Web Development, Computer Graphics, Artificial Intelligence
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
