import React from 'react'
import { useState } from 'react'
import { FaMapMarker } from 'react-icons/fa'
import {Link} from 'react-router-dom'


const JobListing = ({job}) => {
const [showFullDescription, setShowFullDescription] = useState(false);

let description = job.description;

if (!showFullDescription) {
    description = description.substring(0,90) + '...';
}

  return (
    <div className="job-card" style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '16px' }}>
              <div className="job-header" style={{ marginBottom: '24px' }}>
                <div className="job-type" style={{ color: '#6b7280', marginBottom: '8px' }}>{job.type}</div>
                <h3 className="job-title" style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>{job.title}</h3>
              </div>
              <div className="job-description" style={{ marginBottom: '20px', color: '#374151' }}>
                {description}
              </div>

                <button onClick={() => setShowFullDescription((prevState)=> !prevState )}
                  className="show-More-Button"
                  style={{ marginBottom: '5px', fontWeight: '500',  }}
                >
                  {showFullDescription ? 'Show Less' : 'Show More'}
                </button>

              <h3 className="job-salary" style={{ color: '#4338ca', marginBottom: '8px', fontSize: '18px', fontWeight: '600' }}>{job.salary}</h3>
              <div className="job-divider" style={{ borderTop: '1px solid #e5e7eb', margin: '20px 0' }}></div>
              <div className="job-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div className="job-location" style={{ color: '#ea580c', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <FaMapMarker  className="marker" style={{display: 'inline',fontSize: '1.125rem',marginBottom: '1'  }}/>
                   {job.location}
                </div>
                <Link to={`/jobs/${job.id}`} 
                className="job-read-more" style={{ backgroundColor: '#4338ca', color: 'white', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px' }}>
                  Read More
                </Link>
              </div>
            </div>
  )
}

export default JobListing