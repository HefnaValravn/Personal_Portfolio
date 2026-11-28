import React from "react";
import type { ComponentType } from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { SiItchdotio } from 'react-icons/si';
import '../assets/styles/Footer.scss'


const ItchIcon = SiItchdotio as unknown as ComponentType;

function Footer() {
  return (
    <footer>
      <div>
        <a href="https://github.com/hefnavalravn" target="_blank" rel="noreferrer"><GitHubIcon /></a>
        <a href="https://www.linkedin.com/in/nicolasbenedettigonzalez/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
        <a href="https://hefnavalravn.itch.io" target="_blank" rel="noreferrer"><ItchIcon /></a>
      </div>
      <p>Portfolio template designed & built by <a href="https://github.com/yujisatojr/react-portfolio-template" target="_blank" rel="noreferrer">Yuji Sato</a> with 💜</p>
    </footer>
  );
}

export default Footer;
