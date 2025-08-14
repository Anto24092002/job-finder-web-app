import React from 'react'
import Card from './card';

const HomeCards = () => {
  return (
    <section className="cards-section" style={{ padding: '16px 0' }}>
        <div className="cards-container" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', padding: '16px' }}>
           <Card style={{ backgroundColor: '#5dac36ff' }}>
            <h2 className="card-title" style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>For Developers</h2>
              <p className="card-text" style={{ marginBottom: '16px' }}>Browse our React jobs and start your career today</p>
              <a href="#" className="card-button" style={{ display: 'inline-block', backgroundColor: '#000', color: 'white', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none' }}>
                Browse Jobs
              </a>
           </Card>
            <Card>
                 <h2 className="card-title" style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>For Employers</h2>
              <p className="card-text" style={{ marginBottom: '16px' }}>List your job to find the perfect developer for the role</p>
              <a href="#" className="card-button" style={{ display: 'inline-block', backgroundColor: '#4338ca', color: 'white', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none' }}>
                Add Job
              </a>
            </Card>
          </div>
        </div>
      </section>
  )
}

export default HomeCards