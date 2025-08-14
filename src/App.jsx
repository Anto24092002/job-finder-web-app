import {Route, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import HomePage from './pages/HomePage';
import MainLayout from './layout/mainlayout';
import JobsPages from './pages/JobsPages';
import NotFoundPage from './pages/NotFoundPage';
import JobPage, { jobLoader } from './pages/JobPage';
import AddJobPage from './pages/AddJobPage';
import EditJobPage from './pages/EditJobPage';



const App = () => {
  const [ _jobs, _setJobs] = useState([]);
  

  useEffect(() => {
    // fetch jobs data
    fetch('/api/jobs')
      .then(_res => {
        if (!_res.ok) {
          return _res.text().then(text => { throw new Error(text); });
        }
        return _res.json();
      })
      .then(data => _setJobs(data))
      .catch(err => console.error(err));
  }, []);

  // add new job function
  // This function will be passed to AddJobPage component
  const addJob = async (newJob) => {
    const _res = await fetch('/api/jobs', {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
      },
      body:JSON. stringify(newJob),
      
    });
    return;
  };

  // delete job function
  const deleteJob = async (id) => {
    const _res = await fetch(`api/jobs/${id}`, {
      method: 'DELETE'
    });
    return;
  };

  //update job function
  const updateJob = async (updatedJob) => {
    const _res = await fetch(`/api/jobs/${updatedJob.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedJob)
    });

    if (!_res.ok) {
      const errorText = await _res.text();
      throw new Error(errorText);
    }

    return await _res.json();
  }

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/jobs" element={<JobsPages />} />
      <Route path="/add-job" element={<AddJobPage addJobSubmit={addJob} />} />
      <Route path="/edit-job/:id" element={<EditJobPage updateJobSubmit={updateJob} />} loader={jobLoader}/>
      <Route path="jobs/:id" element={<JobPage deleteJob={deleteJob}/>} loader={jobLoader} />
      <Route path="*" element={<NotFoundPage />} />
      </Route>
    )
  );

    return <RouterProvider router={router} />
};

export default App