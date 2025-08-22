import React, { useRef } from 'react'
import Card from './Card'

const Forground = () => {

    

const data = [
  {
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus, aut",
    filesize: "9.24mb",
    close: false,
    tag: { isopen: true, tagtitle: "Download Now", tagcolor: "bg-sky-700" }
  },
  {
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus, aut",
    filesize: "9.24mb",
    close: true,
    tag: { isopen: true, tagtitle: "upload", tagcolor: "bg-green-700" }
  },
  {
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus, aut",
    filesize: "9.24mb",
    close: true,
    tag: { isopen: false, tagtitle: "Download Now", tagcolor: "bg-green-700" }
  },
    {
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus, aut",
    filesize: "9.24mb",
    close: false,
    tag: { isopen: false, tagtitle: "Download Now", tagcolor: "bg-sky-700" }
  },
];

const ref = useRef(null);

  return (
    <>
       <div ref={ref} className="fixed w-full h-screen z-[3] flex gap-5 flex-wrap p-5 ">
      {data.map((item, index) =>(
          <Card data={item} reference={ref} />
      ))}
       </div>
      
    </>
  )
}

export default Forground
