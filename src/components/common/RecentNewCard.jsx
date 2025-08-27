import React from 'react'
import Heading from '../utils/Heading'
import { Link } from 'react-router'

const RecentNewCard = ({title, url="#", publishedDate}) => {
  return (
    <div className='border-b border-white/25 pb-4'>
       <Link to={url} className='text-[#FFF] font-montserrat text-base font-bold leading-6 tracking-[0.533px]'>{title}</Link>
       
        <div className='mt-[13px] flex gap-2'>
            <span className='inline-block text-gray_1/75 font-lato text-sm font-bold'>Published on:</span>
            <span className='inline-block text-gray_1 font-lato text-sm font-bold'>{publishedDate}</span>
        </div>
    </div>
  )
}

export default RecentNewCard