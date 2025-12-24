import { Helmet } from 'react-helmet'
import logo from "../../assets/images/WHITE-small.webp"
import bromo from "../../assets/videos/promo BAVANA.mp4"
import poster from "../../assets/images/OJK92B1.webp"
import { useEffect} from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import { clients, images, services, works } from './data';

export default function Home() {

  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); 
  }, []);

  // const form = useRef();
  // const sendEmail = (e) => {
  //   e.preventDefault();
  //   emailjs
  //     .sendForm("service_jz19c3c", "template_ksj8tha", form.current, {
  //       publicKey: "09jAQ3uxZuo4ocw6E",
  //     })
  //     .then(
  //       () => {

  //         e.target.reset();
  //         console.log("SUCCESS!");
  //       },
  //       (error) => {
  //         console.log("FAILED...", error.text);
  //       }
  //     );
  // };
  return (
    <>

      {/* first part------------------------------------------------------------------------------------------------------------------------------ */}

      <div className='bg-main_brown overflow-hidden flex flex-col lg:h-[100vh]'>
        <div className='flex items-center justify-evenly ml-1 md:justify-start md:mr-[2%] mt-28'> 
          <div className='bg-dark_brown hidden lg:flex w-5 h-[90%] md:ml-10'>.</div>
          <img src={logo} alt="logo" className='w-28 md:ml-10 md:w-44' data-aos="fade-left"/>
          <div className='md:w-[50%] lg:w-[46%] flex flex-col' data-aos="fade-right">
            <p className='text-bage leading-loose font-bold text-lg md:text-3xl mb-3  '>  بافانا، بابك الواسع <br/> لكل ما هو هندسي وإبداعي ...</p>
            <p className='text-bage leading-loose text-xs md:text-base text-justify mb-3 '>نعمل معكم خطوة بخطوة لتحقيق افكاركم لواقع ملموس ،نقدم لكم خدماتنا على أفضل وجه من الإحترافية في مجالات الإستشارات الهندسية، البرمجيات و المجال الإعلامي، يمكنك طلب اي خدة من خلال موقعنا في اي مجال .</p>
            <a className="text-bage w-fit font-bold bg-bure_orange border-2 border-transparent py-4 px-10 rounded-lg  
            hover:border-2 hover:border-bure_orange hover:bg-opacity-80 transform transition-all " href="https://wa.me/201028217602" target="_blank">طلب خدمة</a>
          </div>
        </div>
        <div className='flex flex-col flex-wrap md:flex-row justify-between items-center mt-12 lg:mt-[50px] mb-5 mx-[2%] md:mx-[8%]'>
          {
            images.map((item,index)=> <img data-aos="fade-right" key={index} src={item} alt='image' className='shadow-right-bottom rounded-3xl h-60 mt-6 md:mt-6 lg:mt-0 w-[80%] md:w-[45%] md:h-[200px] lg:w-[23%] lg:h-[100%] ' 
            onContextMenu={(e) => e.preventDefault()} />)
          }
        </div>
      </div>

      {/* aboutus part---------------------------------------------------------------------------------------------------------------------------- */}
      <div className="py-20 bg-gradient-to-br from-bage via-white to-grad_brown" >
        <div className='mx-auto w-40 border-b-2 border-main_brown pb-8'>
          <h1 className='text-main_brown text-center text-2xl font-bold'>من نكون</h1>
        </div>
        <div className=' mt-20 mx-[2%] md:mx-[8%] pb-10 rounded-3xl shadow-xl flex flex-col items-center justify-between
        md:flex-row-reverse md:p-10' data-aos="fade-up">
          <video onContextMenu={(e) => e.preventDefault()} src={bromo} controls controlsList="nodownload" className='rounded-3xl md:w-[55%] h-[400px]' poster={poster} />
          <div className='mt-5 px-1 md:w-[40%]'>
            <h1 className='font-bold text-3xl text-main_brown'>بافانا، الإبتكار والإبداع في كل خطوة . . .</h1>
            <p className='text-justify leading-relaxed mt-10'>
              نحن شركة متخصصة في تقديم حلول شاملة ومتكاملة في مجالات الاستشارات الهندسية، البرمجة و الإنتاج الإعلامي .
              تم تأسيس الشركة عام 2023 تحت إدارة
              <span className='text-main_brown font-bold'> م/ محمد شاهين </span>
              معتمدة على فكر عميق وابتكارات حديثة لتلبية احتياجات عملائنا .
            </p>
          </div>
        </div>
      </div>

      {/* services part -----------------------------------------------------------------------------------------------------------------------  */}
      <div className='pb-20 bg-gradient-to-bl from-grad_brown via-white to-bage'>
        <div className='mx-auto w-40 border-b-2 border-main_brown pb-8'>
          <h1 className='text-main_brown text-center text-2xl font-bold'>خدماتنا </h1>
        </div>
        <div className='mt-20 mx-[2%] md:mx-[8%]' data-aos="fade-up">
          {
            services.map((item, index) => <div className='shadow-xl mb-14 lg:h-60 p-1 lg:flex lg:flex-row lg:justify-between lg:items-center rounded-3xl
               border-b-2 border-deep_red md:border-l-2 transition-all transform hover:-translate-y-2 duration-300' key={index}>
              <img src={item.icon} alt="" className='rounded-t-3xl md:rounded-r-3xl w-screen h-[240px] md:h-[300px] lg:w-[25%] lg:h-[200px]' />
              <div data-aos="fade-right" className='lg:w-[72%] p-2 lg:p-0 min-h-[150px]'>
                <h1 className='text-2xl text-main_brown font-bold mb-3'>{item.title}</h1>
                <p className='text-justify leading-relaxed mb-3'>{item.data}</p>
                <div className='flex flex-row justify-between items-center lg:w-[260px] lg:mx-auto'>
                  <Link className='btn text-main_brown font-bold bg-bage border-2 border-main_brown py-1 px-3 rounded-lg transition-all
                  hover:transform hover:scale-110' to={item.path}>تفاصيل الخدمة</Link>
                  <a className="btn text-bage font-bold bg-bure_orange border-2 border-transparent py-1 px-3 rounded-lg  
                hover:text-main_brown hover:border-2 hover:border-bure_orange hover:bg-transparent transition-all " href="https://wa.me/201028217602" target="_blank">طلب خدمة</a>
                </div>

              </div>
            </div>)
          }
        </div>
      </div>


      {/* hint on our projects part-------------------------------------------------------------------------------------------------------------------- */}

      <div className='pb-20 bg-gradient-to-br from-bage via-white to-grad_brown' >
        <div className='mx-auto w-40 border-b-2 border-main_brown pb-8'>
          <h1 className='text-main_brown text-center text-2xl font-bold'>نبذة عن أعمالنا </h1>
        </div>
        <div className='mt-20 mx-[2%] md:mx-[8%] md:flex md:justify-between md:items-center md:flex-wrap' data-aos="fade-up">
          {
            works.map((item,index)=><div key={index} className='bg-base-100 md:w-[45%] lg:w-[30%] shadow-xl rounded-3xl h-[350px] mb-5 
            flex flex-col justify-between transition ease-linear duration-200 transform hover:-translate-y-2 hover:glass overflow-hidden'>
              <img 
                src={item.image} 
                alt="image" 
                className='h-[220px] w-screen rounded-3xl transition-all hover:transform hover:scale-105'
                onContextMenu={(e) => e.preventDefault()}
              />
              <div className='border-r-4 flex flex-col justify-center border-dark_brown pr-5 pl-1 h-[50px]' >
                <h1 className='text-lg text-dark_brown font-bold'>{item.title}</h1> 
                {/* <p className='text-sm text-justify'>{item.details}</p> */}
              </div>
              <div className='flex justify-between p-3'>
                <Link className='group text-sm text-dark_brown font-bold pb-3 transition ease-linear duration-200 hover:text-bure_orange ml-4 relative before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:bg-bure_orange 
                before:transition-all before:duration-300 hover:before:w-full' to={`/serviceandprojects/${item.route}`}>
                  <i className="fa-solid fa-arrow-left text-dark_brown ml-1 group-hover:text-bure_orange "></i>
                  المزيد من المشاريع
                </Link>
                <p className='text-bure_orange text-xs'> {item.service}</p>
              </div>
            </div>)
          }
        </div>
      </div>

      {/* our clients--------------------------------------------------------------------------------------------------------------------------- */}

      <div className='pb-20 bg-gradient-to-bl from-grad_brown via-white to-bage' >
        <div className='mx-auto w-40 border-b-2 border-main_brown pb-8'>
          <h1 className='text-main_brown text-center text-2xl font-bold'>عملائنا </h1>
        </div>
        <div className='mt-20 mx-[2%] md:mx-[8%] bg-new md:flex md:justify-between md:items-center md:flex-wrap'  data-aos="fade-up">
          {
            clients.map((item, index) => <div className='md:w-[33.2%] lg:w-[20%]  border-[1px] border-main_brown flex justify-center items-center h-28 p-3 md:p-2 lg:p-1' key={index}>
              <img className='h-[100%]' src={item} alt="clients" />
            </div>)
          }
        </div>
      </div>
      <Helmet>
        <title>BAFANA Company - شركة بافانا</title>
      </Helmet>
    </>
  )
}
