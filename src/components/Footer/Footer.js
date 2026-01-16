import React from 'react';
import './Footer.css';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { BsTwitterX } from 'react-icons/bs';

const Footer = () => {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer-container">
        <div className="copyright" aria-label="Copyright">
          <span>&copy; {new Date().getFullYear()} AOSSIE. All rights reserved.</span>
        </div>
        <div className="footer-socials" aria-label="Social media links">
          <a
            href="https://github.com/AOSSIE-Org"
            aria-label="AOSSIE GitHub"
            title="Visit AOSSIE on GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub style={{ color: '#fff', backgroundColor: '#24292e', borderRadius: '50%', padding: '2px' }} />
          </a>
          <a
            href="https://x.com/aossie_org"
            aria-label="AOSSIE Twitter/X"
            title="Visit AOSSIE on Twitter/X"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BsTwitterX style={{ color: '#fff', backgroundColor: '#000', borderRadius: '50%', padding: '2px' }} />
          </a>
          <a
            href="https://www.linkedin.com/company/aossie"
            aria-label="AOSSIE LinkedIn"
            title="Visit AOSSIE on LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn style={{ color: '#fff', backgroundColor: '#0077b5', borderRadius: '50%', padding: '2px' }} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
