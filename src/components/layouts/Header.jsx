import React from 'react'
import logo from '../../assets/images/logo.png'
import Image from '../utils/Image'
import { FaUser } from "react-icons/fa";
import { Link } from 'react-router';
import { menuData } from '../../dummyData/menuData';

const Header = () => {
  return (
    <header className='bg-primary py-4'>
      <div className='container'>
        <div className='flex justify-between items-center'>
          <div>
           <Link to="/">
             <Image source={logo} alt='logo'/>
           </Link>
          </div>
          <div className='flex gap-x-9 items-center'>
            <ul className='flex gap-x-14'>
              {
                menuData.map((item)=>(
                  <li key={item.id}>
                   <Link to="/" className='text-[#FFF] font-lato text-base font-black capitalize tracking-[0.8px] relative after:absolute after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-[2px] after:bottom-[-5px] after:content[""] hover:after:w-full transition-all duration-300 after:bg-linear-(--nav-hover-linear) after:rounded-[3px]'>{item.text}</Link>
                  </li>
                ))
              }              
            </ul>
            <FaUser className='text-white cursor-pointer' />
          </div>

        </div>
      </div>
      

    </header>
  )
}

export default Header