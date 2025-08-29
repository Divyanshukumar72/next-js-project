import React from 'react'
import ImageCursorTrail from "@/components/ui/image-cursortrail"
import "tailwindcss";
const page = () => {

  
const images = [
    "/card1.png",
    "/card2.png",
    "/card3.png",
    "/card4 (1).png",
    "/card4.png",
    "/ChatGPT Image Aug 29, 2025, 04_05_42 PM.png",
]


  return (
    <div className='grid justify-self-center  w-screen h-screen ' >
      <ImageCursorTrail
        items={images}
        maxNumberOfImages={5}
        distance={25}
        imgClass="sm:w-40 w-28 sm:h-48 h-36  "
        className=" max-w-4xl rounded-3xl bg-black-400 text-white  bg-sky-950  justify-self-center  mt-3rem  "
        >
          <article className="relative z-50 flex flex-col items-center justify-center ">
            <h1 className="max-w-2xl text-center text-5xl font-semibold tracking-tight ">
              I Love bolne ki zarurat nahi, feelings khud bolti.   
            </h1>
          </article>
    </ImageCursorTrail>
    </div>
  )
}

export default page
