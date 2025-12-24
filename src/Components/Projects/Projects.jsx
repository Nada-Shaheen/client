import {useParams } from "react-router-dom"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from "react";
import { engServ, mediaServ, proServ } from "./data";
import { Helmet } from "react-helmet";
import Modal from "../Modal/Modal";
import { useQuery } from "react-query";
import axios from "axios";


export default function Projects() {
    let { service } = useParams();
    const [isModalOpen, setIsModalOpen] = useState(false);
    let [projectDetails, setProjectDetails] = useState(null)

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    //API calling
    function fetchCategory() {
        return axios.get('http://localhost:3000/api/v1/categories/')
    }
    let { data: categories } = useQuery(`fetchCategory`, fetchCategory)

    function fetchProjects() {
        return axios.get('http://localhost:3000/api/v1/projects')
    }
    let { data: projects } = useQuery(`fetchProjects`, fetchProjects)

    const categoryMap = {
        engineering: "680bfbeaee4674acd648fe36",
        programming: "68dd43127105aa2be1a4e21f",
        advertising: "68e402c4a18881946158591c",
    };
    let selectedCategory = categoryMap[service];

    const openModal = (item) => {
        setProjectDetails(item);
        setIsModalOpen(true);
    }
    const closeModal = () => {
        setProjectDetails(null);
        setIsModalOpen(false);
    };


    return (
        <>
            <div className="py-[82px] bg-gradient-to-r from-bage via-white to-grad_brown min-h-[100vh]">

                <div className=" h-[1220px] md:h-[760px] lg:h-[670px]" >
                    {
                        service === 'engineering' ? (
                            <div className="bg-engineering bg-no-repeat bg-cover h-[400px] lg:h-[550px]" >
                                <div className=" bg-black w-[100%] h-[100%] bg-opacity-50 px-[2%] md:px-[8%] py-5 md:pt-10">
                                    <div className="lg:w-[50%]">
                                        <h1 className="mb-12 text-3xl md:text-4xl font-bold text-bage"> الإستشارات الهندسية :</h1>
                                        <div className="lg:h-32">
                                            <p className="md:text-xl text-justify leading-relaxed lg:leading-loose text-bage font-bold">تميز بتقديم دراسات وتصاميم على تنوعها (الصناعية، التجارية، والسكنية والإدارية) لتغطي كافة مراحلها
                                                من تصميم ودراسات الجدوى وموازنة تكاليف المشروع والإشراف على التنفيذ والتسليم، مجالات الإستشارات الهندسية التي نقدمها :</p>
                                        </div>
                                    </div>
                                    <div className="mt-[60px] md:mt-[100px] lg:mt-[13%] md:flex md:flex-wrap md:justify-between  ">
                                        {
                                            engServ.map((item, index) => <div key={index}
                                                className={`bg-bage flex flex-col justify-between rounded-3xl mb-5 h-52 lg:h-60 p-6 lg:p-3 md:w-[45%] lg:w-[23%] relative
                                            group before:absolute before:transition-all before:duration-300 before:right-0 before:top-0 before:rounded-3xl before:bg-[url('/src/assets/images/work/engineering/christian-wiediger-kocWv2kTj5w-unsplash.webp')] before:bg-cover before:w-full before:h-0
                                            before:hover:h-full after:absolute after:transition-all after:duration-300 after:right-0 after:top-0 after:rounded-3xl after:bg-black after:bg-opacity-50 after:w-full after:h-0
                                            after:hover:h-full `}>
                                                <i className={`${item.icon} text-dark_brown text-3xl z-10 group-hover:text-bage`}></i>
                                                <h1 className="text-dark_brown text-xl font-bold z-10 group-hover:text-bage">{item.title}</h1>
                                                <div className="md:min-h-[95px] z-10">
                                                    <p className="text-gray-500 text-sm text-justify font-bold group-hover:text-bage">{item.data}</p>
                                                </div>
                                            </div>)
                                        }
                                    </div>
                                    <Helmet>
                                        <title> الإستشارات الهندسة </title>
                                    </Helmet>
                                </div>
                            </div>
                        ) : (
                            service === 'programming' ? (
                                <div className="bg-programming bg-no-repeat bg-cover h-[400px] lg:h-[550px]" >
                                    <div className=" bg-black w-[100%] h-[100%] bg-opacity-50 px-[2%] md:px-[8%] py-5 md:pt-10">
                                        <div className="lg:w-[50%]">
                                            <h1 className="mb-12 text-3xl md:text-4xl font-bold text-bage"> البرمجيات  :</h1>
                                            <div className="lg:h-32">
                                                <p className="md:text-xl text-justify leading-relaxed lg:leading-loose text-bage font-bold">نقدم خدمات برمجية تساعدك في تقديم نفسك وخبراتك، نقدم برمجة المواقع الالكترونية و تطبيقات المحمول وخدمات نظم المعلومات التي لا تخلو منظومة منها، نقدم هذه الخردمات بأعلى كفائة وبتصميمات جذابة وعصرية منها :</p>
                                            </div>
                                        </div>
                                        <div className="mt-[60px] md:mt-[100px] lg:mt-[13%] md:flex md:flex-wrap md:justify-between  ">
                                            {
                                                proServ.map((item, index) => <div key={index}
                                                    className={`bg-bage flex flex-col justify-between rounded-3xl mb-5 h-52 lg:h-60 p-6 lg:p-4 md:w-[45%] lg:w-[23%] relative
                                            group before:absolute before:transition-all before:duration-300 before:right-0 before:top-0 before:rounded-3xl before:bg-[url('/src/assets/images/work/programming/alvaro-reyes-zvmZiw3vdsQ-unsplash.webp')] before:bg-cover before:w-full before:h-0
                                            before:hover:h-full after:absolute after:transition-all after:duration-300 after:right-0 after:top-0 after:rounded-3xl after:bg-black after:bg-opacity-50 after:w-full after:h-0
                                            after:hover:h-full `}>
                                                    <i className={`${item.icon} text-dark_brown text-3xl z-10 group-hover:text-bage`}></i>
                                                    <h1 className="text-dark_brown text-xl font-bold z-10 group-hover:text-bage">{item.title}</h1>
                                                    <p className="text-gray-500 text-sm text-justify font-bold z-10 group-hover:text-bage">{item.data}</p>
                                                </div>)
                                            }
                                        </div>
                                        <Helmet>
                                            <title> البرمجيات </title>
                                        </Helmet>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-media bg-no-repeat bg-cover h-[400px] lg:h-[550px]" >
                                    <div className=" bg-black w-[100%] h-[100%] bg-opacity-50 px-[2%] md:px-[8%] py-5 md:pt-10">
                                        <div className="lg:w-[50%]">
                                            <h1 className="mb-12 text-3xl md:text-4xl font-bold text-bage"> الإنتاج الإعلامي  :</h1>
                                            <div className="lg:h-32">
                                                <p className="md:text-xl text-justify leading-relaxed lg:leading-loose text-bage font-bold">فريقنا المحترف يساعد في تحويل أفكارك إلى واقع مرئي يحقق الجذب ويحقق الانتشار السريع لمشروعك أو منتجك للوصول إلى الهدف المنشود. (ونحن دائماً نعتبر شركاء نجاح)</p>
                                            </div>
                                        </div>
                                        <div className="mt-[60px] md:mt-[100px] lg:mt-[13%] md:flex md:flex-wrap md:justify-between  ">
                                            {
                                                mediaServ.map((item, index) => <div key={index}
                                                    className={`bg-bage flex flex-col justify-between rounded-3xl mb-5 h-52 lg:h-60 p-6 lg:p-4 md:w-[45%] lg:w-[23%] relative
                                            group before:absolute before:transition-all before:duration-300 before:right-0 before:top-0 before:rounded-3xl before:bg-[url('/src/assets/images/work/ads/one.webp')] before:bg-cover before:w-full before:h-0
                                            before:hover:h-full after:absolute after:transition-all after:duration-300 after:right-0 after:top-0 after:rounded-3xl after:bg-black after:bg-opacity-50 after:w-full after:h-0
                                            after:hover:h-full `}>
                                                    <i className={`${item.icon} text-dark_brown text-3xl z-10 group-hover:text-bage`}></i>
                                                    <h1 className="text-dark_brown text-xl font-bold z-10 group-hover:text-bage">{item.title}</h1>
                                                    <p className="text-gray-500 text-sm text-justify font-bold z-10 group-hover:text-bage">{item.data}</p>
                                                </div>)
                                            }
                                        </div>
                                        <Helmet>
                                            <title> النشاط الإعلامي </title>
                                        </Helmet>
                                    </div>
                                </div>
                            )
                        )
                    }
                </div>
                <div className=" mx-[2%] md:mx-[8%] pt-20">
                    <div className='mx-auto w-40 border-b-2 border-main_brown pb-8'>
                        <h1 className='text-main_brown text-center text-2xl font-bold'>المشاريع </h1>
                    </div>
                    {
                        categories?.data.filter((cat)=>cat.category)
                        .filter(sub => sub.category === selectedCategory)
                        .map((subCat,index)=> <div className="pt-16" key={index}>
                            <p className="text-main_brown text-2xl font-bold ">{subCat.name}</p>
                            <div className="md:flex md:justify-between lg:justify-evenly md:flex-wrap">
                                {
                                    projects?.data?.Projects.filter((pro)=>pro.category ===subCat._id)
                                    .map((project)=><div key={project._id} className="shadow-right-bottom-gary rounded-3xl flex flex-col mt-10 h-[300px] 
                                        md:flex-row md:flex-wrap md:w-[45%] lg:w-[30%]"
                                        onClick={() => openModal(project)}
                                    >
                                        <div className="overflow-hidden relative w-full h-[70%]">
                                            <div className="absolute bg-text_white w-[95%] h-full rounded-3xl -rotate-[13deg]"></div>
                                            <div className="absolute bg-clients_brown shadow-xl w-[92.5%] h-full rounded-3xl -rotate-[7deg] "></div>
                                            <img src={`http://localhost:3000/${project.mainImage.url.replace(/\\/g, "/")}`} alt={project.mainImage.alt} className="absolute shadow-xl top-0 left-[10%] h-full w-[90%] rounded-tl-3xl rounded-xl
                                            transition-all hover:-rotate-3" />
                                        </div>
                                        <div className="h-[30%] w-full flex flex-col justify-evenly items-center ">
                                            <h1 className="text-dark_brown font-bold text-lg">{project.title}</h1>
                                            <a className="btn text-bage w-fit font-bold bg-bure_orange border-2 border-transparent py-4 px-10 rounded-lg  
                                                hover:border-2 hover:border-bure_orange hover:bg-opacity-80 transform transition-all " href="https://wa.me/201028217602" target="_blank">طلب خدمة</a>
                                        </div>

                                    </div>)
                                }
                            </div>
                        </div>)
                    }
                </div>
            </div>
            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                projectDetails={projectDetails}
            />

        </>

    )
}
