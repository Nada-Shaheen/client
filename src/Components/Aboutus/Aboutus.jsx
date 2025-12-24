import { Helmet } from 'react-helmet'
import decomentry from '../../assets/videos/decomentry.mp4'
import poster from '../../assets/images/OJK92B1.webp'
import { data } from './data'
import ceo from '../../assets/images/other/ceo.webp'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react'
export default function Aboutus() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 7000,
    arrows: false,
    rtl: true,
  };

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // React.useEffect(() => {
  //   // Load the FlippingBook script after the component mounts
  //   const script = document.createElement("script");
  //   script.src = "https://online.flippingbook.com/EmbedScriptUrl.aspx?m=redir&hid=808441251";
  //   script.async = true;
  //   script.defer = true;
  //   document.body.appendChild(script);

  //   // Cleanup the script when the component unmounts
  //   return () => {
  //     document.body.removeChild(script);
  //   };
  // }, []);

  return (
    <>
      <div className="py-28 bg-gradient-to-r from-bage via-white to-grad_brown">
        <div className=" mx-[2%] md:mx-[8%]">
          <div className='pb-8'>
            <h1 className='text-main_brown text-4xl md:text-5xl font-bold'>من نكون </h1>
          </div>
          <div className='flex flex-col md:flex-row md:justify-between md:items-center mt-10 rounded-3xl w-[100%]'>
            <video src={decomentry} controls onContextMenu={(e) => e.preventDefault()} controlsList="nodownload" className='rounded-3xl mb-5 md:w-[50%] lg:w-[48%]' poster={poster} />
            <div
              className="relative w-full bg-white rounded-3xl overflow-hidden shadow-lg min-h-[380px] sm:min-h-[420px] md:min-h-[500px] lg:min-h-[unset] lg:w-[50%] "
              style={{ aspectRatio: "3 / 2" }}
            >
              <iframe
                className="absolute inset-0 w-full h-full border-0 bg-transparent"
                src="https://online.fliphtml5.com/BAFANA-Company/gafr/?singlePage=true&showToolbar=true&enableZoom=true&showPageNumber=true"
                scrolling="no"
                allowFullScreen
                title="FlipHTML5 Book"
              ></iframe>
            </div>

          </div>
          <h1 className='mt-20 text-main_brown text-2xl font-bold'>تعرف أكثر على مدير الشركة : </h1>
          <div className='mt-10 flex flex-col-reverse md:flex-row justify-between items-center p-2 md:px-10 md:py-7 rounded-3xl shadow-xl' data-aos="fade-up">
            <div className='rounded-xl p-5 w-[100%] md:w-[60%] relative'>
              <i className="fa-solid fa-quote-right text-5xl text-dark_brown" />
              <Slider  {...settings}>
                {data.map((item, index) => <div className='h-32' key={index}>
                  <p dir='rtl' className=' text-justify text-xl'>{item}</p>
                </div>)}
              </Slider>
              <i className="fa-solid fa-quote-left text-dark_brown text-5xl absolute left-0 bottom-0" />
            </div>
            <img src={ceo} onContextMenu={(e) => e.preventDefault()} alt="CEO" className='rounded-3xl md:w-[27%] mb-10 md:mb-0' />
          </div>
        </div>
      </div>
      <Helmet>
        <title>من نكون  </title>
      </Helmet>
    </>

  )
}
