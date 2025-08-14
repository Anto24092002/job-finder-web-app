import React from 'react'

const Card = ({ children  }) => {
  return (
    <div
      className="emp-cards"
      style={{
        backgroundColor: '#f3f4f6', // softer grey
        borderRadius: '12px',
        padding: '16px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}
    >
      {children}
    </div>
  );
}

export default Card