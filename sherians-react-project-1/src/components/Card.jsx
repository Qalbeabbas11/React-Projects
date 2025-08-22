import React from 'react'
import { FaFileAlt } from "react-icons/fa";
import { IoMdDownload } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import { motion } from "motion/react"





const Card = ({data, reference}) => {
  return (
    
     <>
         < motion.div drag dragConstraints={reference} className='w-60 h-72 rounded-[45px] bg-zinc-900/90 text-zinc-200 py-10 px-8 overflow-hidden relative flex-shrink-0'>
         <FaFileAlt/>
         <p className='mt-5 text-sm leading-tight font-semibold'>{data.description}</p>
         <div className="footer absolute bottom-0 w-full h-15 left-0   ">
            <div className="flex items-center justify-between  px-8 mb-5">
                <h4>{data.filesize}</h4>
               <span className='w-7 h-7 rounded-full bg-zinc-200 text-zinc-700 flex items-center justify-center'>
                {data.close ? <IoCloseSharp/> : <IoMdDownload/>}
               </span>
            </div>
            {data.tag.isopen && (
                   <div className={`tag w-full h-10 ${data.tag.tagcolor} flex items-center justify-center`}>
                          <h3 className='text-sm font-semibold'>{data.tag.tagtitle}</h3>
                    </div>
            ) }
           
         </div>
         </motion.div>
         
    </>

    
  )
}

export default Card
