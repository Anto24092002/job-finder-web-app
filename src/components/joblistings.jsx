import React from 'react';
import { useEffect, useState } from 'react';
import JobListing from './joblisting';
import Spinner from './Spinner';

const JobListings = ({ isHome = false }) => {
  const apiUrl = isHome ? '/api/jobs?_limit=3' : '/api/jobs';
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => { 
    const fetchJobs = async () => {

      try {
        const res = await fetch(apiUrl);
      const data = await res.json();
      setJobs(data);

      } catch (error) {
        console.error('Error fetching jobs:', error);
        
      } finally {
        setLoading(false);
      }
      
    };
    fetchJobs();
  }, []);

  return (
    
    <section className="browse-jobs-section" style={{ backgroundColor: '#eff6ff', padding: '40px 16px' }}>
      <div className="browse-jobs-container" style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <h2 className="browse-jobs-title" style={{ fontSize: '36px', fontWeight: 'bold', color: '#4338ca', marginBottom: '24px', textAlign: 'center' }}>
          {isHome ? 'Recent Jobs' : 'Browse Jobs'}
        </h2>
        <div className="jobs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          { loading ? (
            <Spinner loading={loading} />
          ) : (
            <>
             {jobs.map((job) => (
            <JobListing key={job.id} job={job} />
          ))}
            </>
          )  }
         
        </div>
      </div>
    </section>
  );
};

export default JobListings