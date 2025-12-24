import { Helmet } from "react-helmet";


export default function Contactus() {
    
  return (
    <>
      <div className='py-32 bg-gradient-to-br from-grad_brown via-white to-bage'>
        <div className='mx-[2%] md:mx-[8%] pb-8'>
          <h1 className='text-main_brown text-4xl md:text-5xl font-bold'>تواصل معنا  </h1>
        </div>
        <div className='mt-16 mx-[2%] md:mx-[8%] rounded-lg bg-bage lg:flex lg:justify-between lg:items-center p-2 lg:p-5'>
          <div className=' py-4 lg:w-[40%]'>
            <h1 className='text-main_brown font-bold'>ارسل لنا إيميل فوري</h1>
            <form action="" className='flex flex-col mt-4'>
              <input type="text" className='mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4' 
              placeholder='الإسم' name='username' required />
              <input type="email" className='mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
               placeholder='البريد الإلكتروني' name='email' required />
              <input type="text" className='mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
               placeholder='العنوان' name='subject' required/>
              <textarea className='mb-3 h-20 p-2  bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm focus:outline-none focus:border-b-4'
               placeholder='الرسالة' name='message' required></textarea>
              <button className="btn text-main_brown font-bold bg-bage border-2 border-main_brown py-1 px-3 rounded-lg">إرسال</button>
            </form>
          </div>
          <div className='lg:w-[55%] lg:h-80'>
            <iframe className='w-[100%] h-[100%] rounded-lg' src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3426.797404836967!2d30.994586975583317!3d30.808315274547873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDQ4JzI5LjkiTiAzMMKwNTknNDkuOCJF!5e0!3m2!1sen!2seg!4v1730747112738!5m2!1sen!2seg" allowfullscreen="" loading="lazy" ></iframe>
          </div>
        </div>
      </div>
      <Helmet>
        <title> تواصل معنا</title>
      </Helmet>
    </>
  )
}
