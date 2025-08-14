import React from 'react'
import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const mainlayout = () => {
  return (
    <>
    <Navbar />
    {/* This Outlet will render the child routes defined in the router */}
    <Outlet />
    <ToastContainer />
    </>
  )
}

export default mainlayout
