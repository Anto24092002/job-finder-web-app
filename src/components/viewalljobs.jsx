import React from 'react'
import {Link} from 'react-router-dom'

const ViewallJobs = () => {
  return (
        <section className="view-all-section" style={{ margin: '40px auto', maxWidth: '512px', padding: '0 24px' }}>
        <Link to="/jobs" className="view-all-button" style={{ 
          display: 'block', 
          backgroundColor: '#000', 
          color: 'white', 
          textAlign: 'center', 
          padding: '16px 24px', 
          borderRadius: '12px', 
          textDecoration: 'none',
          fontSize: '16px',
          fontWeight: '500'
        }}>
          View All Jobs
        </Link>
      </section>
  )
}

export default ViewallJobs