// import React from 'react'
import { useState } from "react";
import Register from "../Register/Register"
import Login from "../Login/Login"
import pic from "../../assets/images/WHITE-small.webp"
export default function Auth() {
  const [isRegister, setIsRegister] = useState(true);

  return (
    <div className="bg-gradient-to-r from-bage via-white to-grad_brown pt-[83px] min-h-[100vh] ">
      <div className="bg-bage relative mx-[2%] md:mx-[8%] mt-5 lg:flex lg:justify-between rounded-2xl shadow-xl">
        <div className="lg:w-[50%] lg:flex lg:justify-center lg:items-center">
          <Login />
        </div>
        <div className="lg:w-[50%] lg:flex lg:justify-center lg:items-center">
          <Register />
        </div>
        <div
          className={`
            hidden lg:flex
            absolute bg-bure_orange text-white flex-col items-center justify-center 
            transition-all duration-700 ease-in-out
            w-full h-full lg:w-1/2 lg:h-full rounded-2xl
            ${isRegister 
              ? "top-1/2 left-0 lg:top-0 lg:left-0" 
              : "top-0 left-0 lg:top-0 lg:left-1/2"}

          `}
        >
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            {isRegister ? "أهلا و سهلا بك في حسابك الخاص" : "مرحبا بك في شركة بافانا..."}
          </h2>
          <img src={pic} className="w-[150px]" alt="" />
          <p className="mb-6 text-center px-6 text-sm lg:text-base">
            {isRegister
              ? " في حالة عدم وجود حساب شخصي لك، بالرجاء إنشئ حسابك الشخصي أولا "
              : "هل لديك حساب؟ إذا اذهب وسجل الدخول"}
          </p>

          <button
            onClick={() => setIsRegister(!isRegister)}
            className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-grad_brown transition"
          >
            {isRegister ?  "إنشاء حساب": "تسجيل الدخول"}
          </button>
        </div>
      </div>
    </div>
  )
}

