import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';

class JLCHeader extends Component {
  render() {
    return (
      <div>
        <h1> Welcome to CourseCube!!!</h1>
        <ul className="nav justify-content-end">
          <li className="nav-item">
            <NavLink to="/" className="nav-link" end
              style={({ isActive }) => isActive ? { textDecoration: 'underline', fontSize: '1.2em' } : undefined}>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/courses" className="nav-link"
              style={({ isActive }) => isActive ? { textDecoration: 'underline', fontSize: '1.2em' } : undefined}>
              Courses
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className="nav-link"
              style={({ isActive }) => isActive ? { textDecoration: 'underline', fontSize: '1.2em' } : undefined}>
              About US
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className="nav-link"
              style={({ isActive }) => isActive ? { textDecoration: 'underline', fontSize: '1.2em' } : undefined}>
              Contact Us
            </NavLink>
          </li>
        </ul>
      </div>
    );
  }
}

export default JLCHeader;
