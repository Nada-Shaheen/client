import { Link } from "react-router-dom"
import Image from "../../assets/images/other/WHITE.webp"
import { info } from "./data"

export default function Footer() {

  return (
    <>
      <footer className="bg-main_brown">
        <div className="mx-[2%] md:mx-[8%] flex flex-col justify-between items-start md:items-center md:flex-wrap md:flex-row py-10">
          <div className="flex flex-col items-center md:w-[40%] lg:w-fit">
            <img className="w-40" src={Image} alt="logo" />
            <p className="text-bage text-sm md:text-base">شركة بافانا بدايتك للنجاح في مشروعك الخاص</p> 
          </div>
          <div className="flex flex-col justify-between mt-5 items-start h-60 overflow-hidden md:w-[40%] lg:w-fit ">   
            <h1 className="text-2xl text-bage mb-2">روابط مهمة :</h1>      
            <ul className="flex flex-col justify-between items-start w-[100%] mb-2">
              <li>
                <Link className="text-text_white text-xs md:text-sm hover:text-bure_orange hover:border-b-2 hover:border-bure_orange transition-all" to="/">الرئيسية</Link>
              </li>
              <li>
                <Link className="text-text_white text-xs md:text-sm hover:text-bure_orange hover:border-b-2 hover:border-bure_orange transition-all" to="/aboutus">من نكون</Link>
              </li>
              <li>
                <Link className="text-text_white text-xs md:text-sm hover:text-bure_orange hover:border-b-2 hover:border-bure_orange transition-all" to="/serviceandprojects/engineering">الإستشارات الهندسية</Link>
              </li>
              <li>
                <Link className="text-text_white text-xs md:text-sm hover:text-bure_orange hover:border-b-2 hover:border-bure_orange transition-all" to="/serviceandprojects/programming">البرمجيات</Link>
              </li>
              <li>
                <Link className="text-text_white text-xs md:text-sm hover:text-bure_orange hover:border-b-2 hover:border-bure_orange transition-all" to="/serviceandprojects/advertising">النشاط الإعلامي</Link>
              </li>
              <li>
                <Link className="text-text_white text-xs md:text-sm hover:text-bure_orange hover:border-b-2 hover:border-bure_orange transition-all" to="/contactus">تواصل معنا</Link>
              </li>
              <li>
                <Link className="text-text_white text-xs md:text-sm hover:text-bure_orange hover:border-b-2 hover:border-bure_orange transition-all" to="/request">طلب خدمة</Link>
              </li>
            </ul>  
          </div>
          <div className='flex flex-col justify-between items-start mt-5 md:mr-3 h-60 md:w-[40%] lg:w-fit'>
            <h1 className="text-2xl text-bage mb-2"> للتواصل :</h1> 
            {
              info.map((item,index)=><div className='flex items-center' key={index}>
                <i className={`text-xl text-text_white ${item.icon}`}></i>
                <p className="text-sm font-bold text-text_white mr-2">{item.data}</p>
              </div>)
            }
            <ul className="flex justify-between items-center w-44 mb-2">
              <li>
                <a href="https://www.facebook.com/profile.php?id=61563302099789&mibextid=ZbWKwL" target="_blank">
                  <i className="fa-brands fa-square-facebook text-text_white hover:text-bure_orange text-3xl transition-all" />
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/bafana_company?igsh=YzljYTk1ODg3Zg==" target="_blank">
                  <i className="fa-brands fa-square-instagram text-text_white hover:text-bure_orange text-3xl transition-all" />
                </a>
              </li>
              <li>
                <a href="https://wa.me/201028217602" target="_blank">
                  <i className="fa-brands fa-square-whatsapp text-text_white hover:text-bure_orange text-3xl transition-all" />
                </a>
              </li>
              <li>
                <a href="">
                  <i className="fa-solid fa-envelope text-text_white hover:text-bure_orange text-3xl transition-all" />
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col justify-between items-start mt-5 h-60 md:w-[40%] lg:w-fit">
            <h1 className="text-2xl text-bage mb-2">للتواصل السريع :</h1>
            <input type="email" className='mb-3 h-10 p-2 w-72 bg-transparent rounded-lg border-r-4 border-b-4 border-text_white placeholder-text_white text-sm focus:outline-none'
            placeholder='البريد الإلكتروني' name='email' required />
            <textarea className='mb-3 h-20 p-2 w-72  bg-transparent rounded-lg border-r-4 border-b-4 border-text_white placeholder-text_white text-sm focus:outline-none'
              placeholder='الرسالة' name='message' required></textarea>
            <button className="btn text-main_brown font-bold bg-bage border-2 border-main_brown py-1 px-3 w-72 rounded-lg">إرسال</button>
          </div>
          
        </div>
        <div className="bg-black bg-opacity-50 py-3 px-[2%] md:px-[8%] flex flex-col justify-between items-center md:flex-row h-16">
          <h6 className="text-sm text-text_white ">Made with ❤ for our Clients .</h6>
          <h6 className="text-sm text-text_white ">Copyright <span className="text-bure_orange font-bold">BAFANA</span> 2024.All right reserved &copy; </h6>
        </div>
      </footer>
    </>
  )
}
