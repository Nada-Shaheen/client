import { useState } from "react";
import { Link } from "react-router-dom";
// import Logo from "../../assets/images/COLOR-logo.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-main_brown bg-opacity-95 fixed w-[100%] z-50">
      <div className="mx-[2%] md:mx-[8%] flex flex-row-reverse lg:flex-row justify-between items-center py-3">

        <button
          className="text-bage lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className="fa-solid fa-bars text-xl"></i>
        </button>

        {/* Sidebar */}
        <div className={`fixed top-0 ${isOpen ? 'left-0' : '-left-full'} w-2/3 h-full bg-white transition-all duration-300 z-50`}>
          <button
            className="absolute top-4 left-4 text-main_brown"
            onClick={() => setIsOpen(false)}
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
          <ul className="flex flex-col items-start py-10 px-2 space-y-4">
            <li className="w-[100%] pb-5 border-b-2 border-text_white"><Link className="text-main_brown font-bold" to="/" onClick={() => setIsOpen(false)}>الرئيسية</Link></li>
            <li className="w-[100%] pb-5 border-b-2 border-text_white"><Link className="text-main_brown font-bold" to="/aboutus" onClick={() => setIsOpen(false)}>من نكون</Link></li>
            <li className="w-[100%] pb-5 border-b-2 border-text_white"><Link className="text-main_brown font-bold" to="/serviceandprojects/engineering" onClick={() => setIsOpen(false)}>الإستشارات الهندسية</Link></li>
            <li className="w-[100%] pb-5 border-b-2 border-text_white"><Link className="text-main_brown font-bold" to="/serviceandprojects/programming" onClick={() => setIsOpen(false)}> البرمجيات</Link></li>
            <li className="w-[100%] pb-5 border-b-2 border-text_white"><Link className="text-main_brown font-bold" to="/serviceandprojects/advertising" onClick={() => setIsOpen(false)}> النشاط اللإعلامي</Link></li>
            <li className="w-[100%] pb-5 border-b-2 border-text_white"><Link className="text-main_brown font-bold" to="/contactus" onClick={() => setIsOpen(false)}>تواصل معنا</Link></li>
            <li><a className="btn text-bage font-bold bg-bure_orange border-2 border-transparent py-1 px-10 rounded-lg transition-all 
          hover:text-main_brown hover:border-2 hover:border-bure_orange hover:bg-transparent " href="https://wa.me/201028217602" target="_blank" onClick={() => setIsOpen(false)}>طلب خدمة</a></li>
          </ul>
        </div>

        {/* Navbar for larger screens */}
        <ul className="hidden lg:flex lg:space-x-4 lg:items-center">
          <li><Link className="text-bage font-bold pb-2 transition ease-linear duration-200 hover:text-bure_orange ml-4 relative before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:bg-bure_orange 
            before:transition-all before:duration-300 hover:before:w-full" to="/">الرئيسية</Link></li>
          <li><Link className="text-bage font-bold pb-2 transition ease-linear duration-200 hover:text-bure_orange ml-4 relative before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:bg-bure_orange 
            before:transition-all before:duration-300 hover:before:w-full" to="/aboutus">من نكون</Link></li>
          <li><Link className="text-bage font-bold pb-2 transition ease-linear duration-200 hover:text-bure_orange ml-4 relative before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:bg-bure_orange 
            before:transition-all before:duration-300 hover:before:w-full" to="/serviceandprojects/engineering">الإستشارات الهندسية</Link></li>
          <li><Link className="text-bage font-bold pb-2 transition ease-linear duration-200 hover:text-bure_orange ml-4 relative before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:bg-bure_orange 
            before:transition-all before:duration-300 hover:before:w-full" to="/serviceandprojects/programming">البرمجيات</Link></li>
          <li><Link className="text-bage font-bold pb-2 transition ease-linear duration-200 hover:text-bure_orange ml-4 relative before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:bg-bure_orange 
            before:transition-all before:duration-300 hover:before:w-full" to="/serviceandprojects/advertising">النشاط الإعلامي</Link></li>
          <li><Link className="text-bage font-bold pb-2 transition ease-linear duration-200 hover:text-bure_orange ml-4 relative before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:bg-bure_orange 
            before:transition-all before:duration-300 hover:before:w-full" to="/contactus">تواصل معنا</Link></li>
        </ul>
        <a className="text-bage font-bold bg-bure_orange border-2 border-transparent py-4 px-10 rounded-lg  
        hover:border-2 hover:border-bure_orange hover:bg-opacity-80 transform transition-all " href="https://wa.me/201028217602" target="_blank">طلب خدمة</a>
      </div>
    </nav>
  );
}
