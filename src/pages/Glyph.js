import PropTypes from 'prop-types';
import React from 'react';

const paths = {
  conference: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M16 5a3.5 3.5 0 0 1 0 6.5m2 3a5 5 0 0 1 4 5V20" />
    </>
  ),
  journal: <path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14" />,
  moon: (
    <>
      <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  scholar: (
    <>
      <path d="M1 9 12 3l11 6-11 6zM5 12v5q7 5 14 0v-5M22 10v7" />
    </>
  ),
  git: (
    <>
      <path
        fill="currentColor"
        stroke="none"
        d="M12 .9a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.6-1.5.1-3.1 0 0 .9-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.1-1.2 3.1-1.2.7 1.6.3 2.8.2 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.5.4.8 1.1.8 2.1v3.1c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .9Z"
      />
    </>
  ),
  linkedin: (
    <>
      <path
        stroke="none"
        fill="currentColor"
        fillRule="evenodd"
        d="M4 1h16q3 0 3 3v16q0 3-3 3H4q-3 0-3-3V4q0-3 3-3Zm1 8v10h3V9zm1.5-5.1a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9v10h3v-5.2c0-2.8 3.5-3.1 3.5 0V19h3v-6c0-5-4.7-5-6.5-2.8V9Z"
      />
    </>
  ),
  down: (
    <>
      <path d="m6 9 6 6 6-6" />
    </>
  ),
  trophy: (
    <>
      <path d="M6 3h12v5c0 10-12 10-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 4v4m-4 1h8" />
    </>
  ),
  paper: (
    <>
      <path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h5" />
    </>
  ),
  menu: (
    <>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </>
  ),
  close: (
    <>
      <path d="m5 5 14 14M19 5 5 19" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.8" />
      <path d="m16 16 5.5 5.5" />
    </>
  ),
  up: <path d="M5 11l7-7 7 7M12 4v16" />,
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M16 4v-1H3v13h1" />
    </>
  ),
  cite: <path d="M4 6h6v7l-4 5H4l3-5H4zM14 6h6v7l-4 5h-2l3-5h-3z" />,
  prompt: <path strokeWidth="2.6" d="m3 5 7 7-7 7m10 0h8" />,
};
const Glyph = ({ name }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {paths[name]}
  </svg>
);

Glyph.propTypes = { name: PropTypes.string.isRequired };

export default Glyph;
