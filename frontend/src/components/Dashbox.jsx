import React from 'react';
import '../styles/Dashbox.css';

const Dashbox = ({ children }) => {
  return (
    <div className="dashbox">
      {children}
    </div>
  );
};

export default Dashbox;
