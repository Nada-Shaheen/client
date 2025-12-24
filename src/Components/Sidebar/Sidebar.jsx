// import React from 'react'

import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";

export default function Sidebar() {
    let {userToken,setUserToken } =useContext(UserContext);
    let navigate=useNavigate();
    const location = useLocation();
    const [mainTitle, setMainTitle] = useState("");

    let [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const path = location.pathname;

        if (path === "/username") {
            setMainTitle("الأقسام");
        } else if (path === "/username/mydeals") {
            setMainTitle("جميع خدماتي");
        } else if (path === "/username/profile") {
            setMainTitle("الملف الشخصي");
        } else if (path === "/username/categories") {
            setMainTitle("الأقسام");
        } else if (path === "/username/projects") {
            setMainTitle("المشاريع");
        } else if (path === "/username/users") {
            setMainTitle("المستخدمين");
        }else {
            setMainTitle("");
        }

        setIsOpen(false);
    }, [location.pathname]);

    const menuTreger = () => {
        setIsOpen(!isOpen)
    }

    function logOut(){
        localStorage.removeItem(`userToken`);
        setUserToken(null);
        navigate('/login');

    }

    return (
        <>
            <div className="bg-new w-[100%] h-auto py-3 lg:pt-5 lg:w-[20%]">
                <div className="flex justify-between items-center mx-[2%] md:mx-[8%]" onClick={menuTreger}>
                    <h1 className="text-xl lg:text-4xl">{mainTitle}</h1>
                    <div className="lg:hidden transform">
                        <i className={`fa-solid fa-angle-down transition ease-linear duration-200 ${isOpen ? "rotate-180" : ""}`}></i>
                    </div>
                </div>

                <div className={` min-h-[150px] pr-5 flex flex-col mx-[2%] md:mx-[8%] justify-evenly  ${isOpen ? "block" : "hidden"} lg:block lg:pt-5 `}>
                    {userToken? <><div className="lg:py-3 ">
                        <Link to='/username' className="group text-main_brown lg:text-base lg:font-bold transition ease-linear duration-200 hover:text-bure_orange ">
                            <i className="fa-solid fa-arrow-left text-main_brown text-xs ml-3 lg:text-base transition ease-linear duration-200 group-hover:text-bure_orange"></i>
                        الأقسام
                        </Link>
                    </div>
                    <div className="lg:py-3 ">
                        <Link to='/username/projects' className="group text-main_brown lg:text-base lg:font-bold transition ease-linear duration-200 hover:text-bure_orange ">
                            <i className="fa-solid fa-arrow-left text-main_brown text-xs ml-3 lg:text-base transition ease-linear duration-200 group-hover:text-bure_orange"></i>
                        المشاريع
                        </Link>
                    </div>
                    <div className="lg:py-3 ">
                        <Link to='/username/users' className="group text-main_brown lg:text-base lg:font-bold transition ease-linear duration-200 hover:text-bure_orange ">
                            <i className="fa-solid fa-arrow-left text-main_brown text-xs ml-3 lg:text-base transition ease-linear duration-200 group-hover:text-bure_orange"></i>
                        المستخدمين
                        </Link>
                    </div></> :<>
                        <div className="lg:py-3 ">
                        <Link to='/username' className="group text-main_brown lg:text-base lg:font-bold transition ease-linear duration-200 hover:text-bure_orange ">
                            <i className="fa-solid fa-arrow-left text-main_brown text-xs ml-3 lg:text-base transition ease-linear duration-200 group-hover:text-bure_orange"></i>
                        خدمة جديدة
                        </Link>
                    </div>
                    <div className="lg:py-3 ">
                        <Link to='/username/mydeals' className="group text-main_brown lg:text-base lg:font-bold transition ease-linear duration-200 hover:text-bure_orange ">
                            <i className="fa-solid fa-arrow-left text-main_brown text-xs ml-3 lg:text-base transition ease-linear duration-200 group-hover:text-bure_orange"></i>
                        جميع خدماتي
                        </Link>
                    </div>
                    <div className="lg:py-3 ">
                        <Link to='/username/profile' className="group text-main_brown lg:text-base lg:font-bold transition ease-linear duration-200 hover:text-bure_orange ">
                            <i className="fa-solid fa-arrow-left text-main_brown text-xs ml-3 lg:text-base transition ease-linear duration-200 group-hover:text-bure_orange"></i>
                        الملف الشخصي
                        </Link>
                    </div>
                    </>}
                    
                    <div className="lg:py-3 ">
                        <Link onClick={()=> logOut()} to='' className="group text-main_brown lg:text-base lg:font-bold transition ease-linear duration-200 hover:text-bure_orange ">
                            <i className="fa-solid fa-arrow-left text-main_brown text-xs ml-3 lg:text-base transition ease-linear duration-200 group-hover:text-bure_orange"></i>
                        تسجيل خروج
                        </Link>
                    </div>
                </div>


            </div>
            <Helmet>
                <title>{mainTitle}</title>
            </Helmet>
        </>

    )
}



