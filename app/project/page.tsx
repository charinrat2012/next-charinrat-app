import Image from "next/image";
import React from "react";
import projectImg from "../images/im.png";
import MyProfile from "../component/MyProfile";
import MySidebar from "../component/MySidebar";

export default function Project() {
  return (
    <div className="flex flex-row w-full min-h-screen px-8 py-16 text-white gap-16">
    
      <div className="w-full max-w-sm px-8">
        <MyProfile />
      </div>

   
      <main className="flex-1 py-10 px-8">
        <h1 className="text-4xl font-bold">
          Featured <span className="text-orange-600">Projects</span>
        </h1>

        <div className="mt-6">
          <p className="font-bold text-xl mb-2">
            Manage Task App - fullstack web development
          </p>
          <p className=" text-[#7D7373] text-[20px]">
        {"Heres' my latest project built with Next.js and Laravel, using TailwindCSS on the front-end. Watch the video to see the responsive landing page in action!"}
        </p>

     
          <div className="flex flex-col items-center mt-8">
            <div className="relative w-full max-w-xl h-64 rounded-lg overflow-hidden">
              <Image
                src={projectImg}
                alt="Project"
                layout="fill"
                objectFit="cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
               
              </div>
            </div>

          
            <div className="flex flex-row gap-2 mt-4">
              <div className="w-[30px] h-[8px] rounded-full bg-orange-600"></div>
              <div className="w-[8px] h-[8px] rounded-full bg-white"></div>
              <div className="w-[8px] h-[8px] rounded-full bg-white"></div>
              <div className="w-[8px] h-[8px] rounded-full bg-white"></div>
            </div>
          </div>
        </div>
      </main>

     
      <div className="pr-8">
        <MySidebar />
      </div>
    </div>
  );
}
