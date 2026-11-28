import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { SiItchdotio } from 'react-icons/si';
import { ComponentType } from 'react';
import '../assets/styles/Main.scss';
import pfp from '../assets/images/pfp.jpg';

const ItchIcon = SiItchdotio as unknown as ComponentType;

const socials: { href: string; label: string; Icon: ComponentType }[] = [
  { href: 'https://github.com/hefnavalravn', label: 'GitHub', Icon: GitHubIcon },
  { href: 'https://www.linkedin.com/in/nicolasbenedettigonzalez/', label: 'LinkedIn', Icon: LinkedInIcon },
  { href: 'https://hefnavalravn.itch.io', label: 'itch.io', Icon: ItchIcon },
];


function Main() {
  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={pfp} alt="Avatar" />
        </div>
        <div className="content">
          <div className="social_icons">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
          <h1>Nicolás Benedetti González</h1>
          <p>Student &amp; Game Developer</p>

          <div className="mobile_social_icons">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;

