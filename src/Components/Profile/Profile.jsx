// import React from 'react'
import avatar from "../../assets/images/other/icon-7797704_640.webp"
import { countries } from "./data"
export default function Profile() {

  console.log('profile')
  return (
    <>
      <div className=" w-[100%] bg-red-400" >
        <div className="flex items-center w-[100%]">
          <img src={avatar} alt="avatar" className="rounded-full w-20 ml-5" />
          <p>مرحبا ندى شاهين</p>
        </div>
        <form className="bg-yellow-600 mt-10 w-[100%] h-[300px] py-3">
          <div className="bg-slate-500 w-[100%] h-[100%] flex flex-col justify-between md:flex-row md:flex-wrap md:items-center">
            <div className=" flex justify-between w-[100%] md:w-[45%]">
              <label htmlFor="">الإسم كامل </label>
              <input type="text" className="w-[70%]" />
            </div>
            <div className=" flex justify-between w-[100%] md:w-[45%]">
              <label htmlFor="">الإيميل</label>
              <input type="email" className="w-[70%]"/>
            </div>
            <div className=" flex justify-between w-[100%] md:w-[45%]">
              <label htmlFor="">رقم الهاتف</label>
              <input type="phone" className="w-[70%]" />
            </div>
            <div className=" flex justify-between w-[100%] md:w-[45%]">
              <label htmlFor="">البلد</label>
              <select name="" id="" className="w-[70%]">
                {countries.map((country, index) => <option key={index}>{country}</option>)}
              </select>
            </div>
            <div className=" flex justify-between w-[100%] md:w-[45%]">
              <label htmlFor="">رقم البطاقة</label>
              <input type="number" name="" id="" className="w-[70%]" />
            </div>
            <button>تعديل</button>
          </div>
        </form>
      </div>
    </>
  )
}
