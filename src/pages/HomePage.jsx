import React from 'react';
import Heroe from '../components/heroe';
import HomeCards from '../components/homecards';
import JobListings from '../components/joblistings';
import ViewallJobs from '../components/viewalljobs';

const HomePage = () => {
  return (
  <>
  <Heroe />
  <HomeCards/>
  <JobListings isHome={true} />
  <ViewallJobs />
  </>
  )
}

export default HomePage

