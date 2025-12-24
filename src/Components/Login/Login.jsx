// import React from 'react'

import axios from "axios";
import { useFormik } from "formik"
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { ThreeDots } from "react-loader-spinner";
import * as Yup from 'yup'
import { UserContext } from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";
export default function Login() {
  let navigate = useNavigate()
  let { setUserToken } = useContext(UserContext)
  let [isLoading, setIsLoading] = useState(false)
  const passwordRegExp = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;


  async function logIn(values) {
    setIsLoading(true)
    let { data } = await axios.post(`http://localhost:3000/api/v1/auth/login`, values)
      .catch((error) => {
        setIsLoading(false)
        let message = error.response?.data?.message
        toast.error(message)
      })
    if (data.accessToken) {
      setIsLoading(false)
      localStorage.setItem(`userToken`, data.accessToken)
      setUserToken(data.accessToken)
      navigate(`/username`)

    }
  }

  let validation = Yup.object({
    email: Yup.string().email('email is invalid').required('email is required'),
    password: Yup.string().matches(passwordRegExp, 'must include at least one (number,lowercase and uppercase), minimum length is 8').required(),
  })

  let formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema: validation,
    onSubmit: logIn
  })
  return (
    <div className=" lg:w-[75%]">
      <h1 className="text-center text-main_brown text-2xl">تسجيل الدخول</h1>
      <form onSubmit={formik.handleSubmit} className='flex flex-col mt-4'>
        <input type="email" className='mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
          placeholder='البريد الإلكتروني' name='email' value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} />
        {formik.errors.email && formik.touched.email ? <div className=" bg-red-200 text-red-600 rounded-md p-1 text-sm mb-3">* {formik.errors.email}</div> : <></>}
        <input type="password" className='mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
          placeholder='كلمة السر' name='password' value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} />
        {formik.errors.password && formik.touched.password ? <div className="mb-3 bg-red-200 text-red-600 rounded-md p-1 text-sm">* {formik.errors.password}</div> : <></>}
        
        {isLoading ?
          <button type="button" disabled className="  bg-bage border-2 border-main_brown rounded-lg flex justify-center h-12">
          <ThreeDots
            visible={true}
            height="50"
            width="50"
            color="#FF6B00"
            radius="9"
            ariaLabel="three-dots-loading"
            wrapperStyle={{}}
            wrapperClass=""
          />
        </button>
          : <button
            disabled={!(formik.isValid && formik.dirty)}
            type="submit"
            className="btn text-main_brown font-bold bg-bage border-2 border-main_brown py-1 px-3 rounded-lg flex items-center justify-center"
          >
            تسجيل الدخول
          </button>}

      </form>
    </div>
  )
}
