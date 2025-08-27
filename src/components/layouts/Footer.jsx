import React from 'react'
import logo from '../../assets/images/logo.png'
import { Link } from 'react-router'
import Image from '../utils/Image'
import { FaEnvelope } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import Heading from '../utils/Heading';
import { FaAngleRight } from "react-icons/fa";
import { footerUrl, recentNews } from '../../dummyData/footerUrl';
import RecentNewCard from '../common/RecentNewCard';
import doubleUpArrow from '../../assets/svg/double-up-arrow.svg'

const Footer = () => {
  const scrollTop =()=>{
    window.scrollTo({
      top:0,
      behavior:'smooth'

    })
  }
  return (
    <footer className='py-[110px] bg-linear-(--footer-linearbg) relative'>
      <div className='container'>
        <div className='flex justify-between'>
          <div className='w-[285px]'>
             <Link to="/">
              <Image source={logo} alt='logo'/>
             </Link>
             <p className='mt-7 text-[#FFF] font-lato text-base font-normal leading-7'>Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin commodo</p>
             <div className='mt-4 grid grid-cols-1 gap-y-4'>
              <div className='grid grid-cols-[16px_auto] gap-x-4'>
                <FaEnvelope className='text-secondary mt-1' />
                <Link to="mailto:help.assistant@gmail.com" className='text-[#FFF] font-lato text-base font-bold leading-sung tracking-[0.7px]inline-block'>monnersupport@email.com</Link>
              </div>
              <div className='grid grid-cols-[16px_auto] gap-x-4'>
                <FaPhone className='text-secondary mt-1' />
                <Link to="tel:123-123-123" className='text-[#FFF] font-lato text-base font-bold leading-sung tracking-[0.7px]inline-block'>(+1) 123-123-123</Link>
              </div>
              <div className='grid grid-cols-[16px_auto] gap-x-4'>
                <IoLocationSharp className='text-secondary mt-1' />
                <Link to="#" className='text-[#FFF] font-lato text-base font-bold leading-sung tracking-[0.7px]inline-block'>275 Jimmy Way
                Copperopolis, California(CA), 95228</Link>
              </div>
             </div>
          </div>
          <div>
            <Heading variant='h3' text='Company' className='mt-2 text-[#FFF] font-montserrat text-2xl font-bold leading-normal tracking-[0.08px]' />
            <div className='mt-[33px] grid grid-cols-1 gap-y-[15px]'>
              {
                footerUrl.map((item)=>(
                  <div key={item.id} className='flex items-center gap-x-[19px]'>
                    <div className='flex items-center gap-x-2'>
                      <FaAngleRight className='text-white text-xs'/>
                      <Link to="#" className='text-[#FFF] text-base font-lato font-bold leading-6 tracking-[0.7px] capitalize'>{item.text}</Link>
                    </div>
                    {
                      item.isNew && <span className='text-white inline-block bg-orange px-3 py-1 rounded-md text-xs font-bold font-lato leading-normal tracking-[0.857px] uppercase'>HOT!</span>
                    }
                  </div>

                ))
              }
              
          </div>
          </div>
          <div className='w-[440px]'>
            <Heading variant='h3' text='Recent News' className='mt-2 text-[#FFF] font-montserrat text-2xl font-bold leading-normal tracking-[0.08px]' />
            <div className='mt-[22px] grid grid-cols-1 gap-y-[14px]'>
              {
                recentNews.map((item)=>(
                  <RecentNewCard key={item.id} title={item.title} url={item.url} publishedDate={item.publishedDate}/>
                ))
              }

            </div>
          </div>
          
        </div>
      </div>
      <div className='inline-block absolute left-1/2 -translate-x-1/2 bottom-3'>
         <Image onClick={scrollTop} source={doubleUpArrow} alt='arrow-icon'/>
      </div>
     
    </footer>
  )
}

export default Footer