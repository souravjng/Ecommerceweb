import React from 'react';

const Footer = () => (
  <footer><div className='wrap'>
    <strong className='logo'>AuraCart</strong>
    <p className='row'>
      <a href='https://www.facebook.com'>Facebook</a>
      <a href='https://www.instagram.com'>Instagram</a>
      <a href='https://www.linkedin.com'>LinkedIn</a>
    </p>
    <p>© {new Date().getFullYear()} AuraCart</p>
  </div></footer>
);
export default Footer;
