import React from 'react'

const Heroe = ({title= 'Become a react Dev', subtitle =  'find the react job that fits your skill set' }) => {
  return (
        <section className="hero-section" style={{ backgroundColor: '#4338ca', padding: '80px 0', marginBottom: '16px' }}>
        <div className="hero-container" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px', textAlign: 'center' }}>
          <h1 className="hero-title" style={{ fontSize: '48px', fontWeight: 'bold', color: 'white', marginBottom: '16px' }}>
            { title }
          </h1>
          <p className="hero-subtitle" style={{ fontSize: '20px', color: 'white' }}>
          { subtitle }
          </p>
        </div>
      </section>
  )
}

export default Heroe