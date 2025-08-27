import React from 'react'
import bg from '../../assets/images/error-bg.png'
import bg2 from '../../assets/images/error-bg-2.png'
import Image from '../utils/Image'
import { Link } from 'react-router'



const Error = () => {
  return (
    <section className='h-screen w-full flex justify-center items-center py-11 relative'>
        {/* <img src={bg} alt='img' className=''/> */}
        <Image source={bg} alt='img' className="w-[96%] xl:w-[86%] 2xl:w-[80%] max-lg:hidden"/>
        <div className='lg:absolute left-[49.5%] lg:top-[30%] 2xl:top-[35%]  '>
           <Image source={bg2} alt='img' className="max-lg:hidden"/>
           <div className=' flex flex-col items-center lg:absolute lg:top-10 lg:left-1/2 lg:-translate-x-1/2'>
            <span className='text-[#5F5FFF] font-montserrat font-bold text-[120px] block leading-none'>404</span>
            <p className='text-[#000619] font-montserrat text-base font-bold'>Sorry, Page not Found</p>
            <Link to="/" className='bg-linear-(--error-btn-linearbg) text-white mt-[18px] font-montserrat text-sm font-semibold px-[30px]
            py-4 rounded-3xl inline-block'>Back to Home Page</Link>
           </div>
        </div>
       

       
       
    </section>
  )
}

export default Error