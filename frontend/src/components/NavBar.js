import React from 'react';
import { NavLink } from 'react-router-dom';

const navStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'transparent',
  boxShadow: '0 2px 8px #0002',
  padding: '0.5em 0',
  gap: '2em',
  position: 'sticky',
  top: 0,
  zIndex: 100,
};

const linkStyle = {
  color: '#222',
  textDecoration: 'none',
  fontWeight: 'bold',
  fontSize: '1.1em',
  padding: '0.5em 1em',
  borderRadius: '6px',
};

const activeStyle = {
  background: '#ff5722',
  color: 'white',
};

const NavBar = () => (
  <nav style={navStyle}>
    <NavLink to="/Home" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle} end>Home</NavLink>
    <NavLink to="/About" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>About Us</NavLink>
    <NavLink to="/Menu" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Menu</NavLink>
    <NavLink to="/Contact" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Contact Us</NavLink>
    <NavLink to="/Gallery" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Gallery</NavLink>
  </nav>
);

export default NavBar;
