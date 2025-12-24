// import React from 'react'
import { useFormik } from "formik"
import * as Yup from 'yup'
import { arabicCountries, arabianNationalities } from "./data";
import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { ThreeDots } from "react-loader-spinner";


export default function Register() {
    let [isLoading, setIsLoading] = useState(false)
    const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/
    const passwordRules = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;


    async function register(values) {
        setIsLoading(true)
        const { countryCode, phone, mobile, ...rest } = values;
        const updatedValues = {
            ...rest,
            phone: countryCode + phone,
            mobile: countryCode + mobile,
            dateOfBirth: "1990-01-01",
            userType: "individual",
            address: {
                city: "Not Provided",
                street: "Not Provided",
                buildingNumber: "0",
                floorNumber: "0",
                apartmentNumber: "0"
            }
        };
        let { data } = await axios.post(`http://localhost:3000/api/v1/auth/register`, updatedValues)
            .catch(
                (error) => {
                    setIsLoading(false)
                    const message = error.response?.data?.message;
                    if (message) toast.error(message);
                }
            )

        if (data.message) {
            setIsLoading(false)
            toast.success(data.message)
        }

    }

    let validation = Yup.object({
        email: Yup.string().email('email is invalid').required('email is required'),
        password: Yup.string().matches(passwordRules, 'must include at least one (number,lowercase and uppercase), minimum length is 8').required(),
        userName: Yup.string().min(5, 'minimum length is 5').max(30, 'maximum length is 30').required('username is required'),
        firstName: Yup.string().min(3, 'minimum length is 3').max(20, 'maximum length is 20').required('first name is required'),
        middleName: Yup.string().min(3, 'minimum length is 3').max(20, 'maximum length is 20').required('middle name is required'),
        lastName: Yup.string().min(3, 'minimum length is 3').max(20, 'maximum length is 20').required('last name is required'),
        nationality: Yup.string().required('natinality is required'),
        nationalId: Yup.string().required('national ID is required'),
        phone: Yup.string().matches(phoneRegExp, 'wrong phone number').required('phone number is required'),
        mobile: Yup.string().matches(phoneRegExp, 'wrong phone number').required('second phone number is required'),
        countryCode: Yup.string().required('country code is required')
    })


    let formik = useFormik({
        initialValues: {
            countryCode: '',
            email: "",
            password: "",
            userName: "",
            firstName: "",
            middleName: "",
            lastName: "",
            nationality: "",
            nationalId: "",
            phone: "",
            mobile: ""
        },
        validationSchema: validation,
        onSubmit: register,
    })

    return (
        <div className="lg:w-[95%] mt-10">
            <h1 className="text-center text-main_brown text-2xl">تسجيل الدخول</h1>
            <form onSubmit={formik.handleSubmit} className='flex flex-col mt-4'>
                <div className="flex flex-wrap justify-between bg-red">
                    <input type="text" className='w-[48%] mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                        placeholder='الإسم الأول' name='firstName' value={formik.values.firstName} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    <input type="text" className='w-[48%] mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                        placeholder='الإسم الأوسط ' name='middleName' value={formik.values.middleName} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    <div className="w-[100%] flex justify-between mb-3">
                        {formik.errors.firstName && formik.touched.firstName ? <div className="w-[48%] bg-red-200 text-red-600 text-center rounded-md p-1 text-sm">* {formik.errors.firstName}</div> : <></>}
                        {formik.errors.middleName && formik.touched.middleName ? <div className="w-[48%] bg-red-200 text-red-600 text-center rounded-md p-1 text-sm">* {formik.errors.middleName}</div> : <></>}
                    </div>

                    <input type="text" className='w-[48%] mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                        placeholder='الإسم الأخير ' name='lastName' value={formik.values.lastName} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    <input type="text" className='w-[48%] mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                        placeholder='إسم المستخدم ' name='userName' value={formik.values.userName} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    <div className="w-[100%] flex justify-between mb-3">
                        {formik.errors.lastName && formik.touched.lastName ? <div className="w-[48%] bg-red-200 text-red-600 text-center rounded-md p-1 text-sm">* {formik.errors.lastName}</div> : <></>}
                        {formik.errors.userName && formik.touched.userName ? <div className="w-[48%] bg-red-200 text-red-600 text-center rounded-md p-1 text-sm">* {formik.errors.userName}</div> : <></>}
                    </div>
                </div>
                <input type="email" className='mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                    placeholder='البريد الإلكتروني' name='email' value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                {formik.errors.email && formik.touched.email ? <div className=" bg-red-200 text-red-600 rounded-md p-1 text-sm mb-3">* {formik.errors.email}</div> : <></>}
                <div className="flex flex-wrap justify-between bg-red">
                    <select
                        name="countryCode"
                        value={formik.values.countryCode}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className="w-[100%] mb-3 h-11 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4"
                    >
                        <option className="text-grad_brown" value="" disabled> كود البلد</option>
                        {arabicCountries.map((country) => (
                            <option key={country.code} value={country.code}>
                                {country.name} ({country.code})
                            </option>
                        ))}
                    </select>
                    {formik.errors.countryCode && formik.touched.countryCode ? <div className="w-[100%] mb-3 bg-red-200 text-red-600 rounded-md p-1 text-sm">* {formik.errors.countryCode}</div> : <></>}
                    <input type="tel" dir="rtl" className='w-[48%] mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                        placeholder='1 رقم الهاتف' name='phone' value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    <input type="tel" dir="rtl" className='w-[48%] mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                        placeholder='2 رقم الهاتف' name='mobile' value={formik.values.mobile} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    <div className="w-[100%] flex justify-between mb-3">
                        {formik.errors.phone && formik.touched.phone ? <div className="w-[48%] bg-red-200 text-red-600 text-center rounded-md p-1 text-sm">* {formik.errors.phone}</div> : <></>}
                        {formik.errors.mobile && formik.touched.mobile ? <div className="w-[48%] bg-red-200 text-red-600 text-center rounded-md p-1 text-sm">* {formik.errors.mobile}</div> : <></>}
                    </div>
                </div>
                <input type="password" className='mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                    placeholder='كلمة السر' name='password' value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                {formik.errors.password && formik.touched.password ? <div className="mb-3 bg-red-200 text-red-600 rounded-md p-1 text-sm">* {formik.errors.password}</div> : <></>}
                <input type="text" className='mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
                    placeholder=' رقم الهوية' name='nationalId' value={formik.values.nationalId} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                {formik.errors.nationalId && formik.touched.nationalId ? <div className="mb-3 bg-red-200 text-red-600 rounded-md p-1 text-sm">* {formik.errors.nationalId}</div> : <></>}
                <select
                    name="nationality"
                    value={formik.values.nationality}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-[100%] mb-3 h-11 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4"
                >
                    <option className="text-grad_brown" value="" disabled> الجنسية</option>
                    {arabianNationalities.map((natinality, index) => <option key={index} value={natinality.value}>
                        {natinality.label}
                    </option>)}
                </select>
                {formik.errors.nationality && formik.touched.nationality ? <div className="mb-3 bg-red-200 text-red-600 rounded-md p-1 text-sm">* {formik.errors.nationality}</div> : <></>}
                {isLoading ? (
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
                ) : (
                    <button
                        disabled={!(formik.isValid && formik.dirty)}
                        type="submit"
                        className="btn text-main_brown font-bold bg-bage border-2 border-main_brown py-1 px-3 rounded-lg flex items-center justify-center"
                    >
                        تسجيل الدخول
                    </button>
                )
                }

            </form>
            <Toaster />
        </div>
    )
}
