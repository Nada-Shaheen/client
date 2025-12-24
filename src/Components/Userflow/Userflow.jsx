// import React from 'react'

import { Outlet} from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import AOS from 'aos';
import { useEffect } from 'react';
export default function Userflow() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); 
  }, []);
  return (
    <>
      <div className=" w-full min-h-[100vh] pt-[83px] lg:flex ">
        <Sidebar />
        <div className="bg-gradient-to-bl from-bage via-white to-grad_brown pt-5 min-h-[100vh] px-[2%] md:px-[5%] lg:w-[80%] " data-aos="fade-left">
          <Outlet />
        </div>
      </div>
    </>
  )
}
