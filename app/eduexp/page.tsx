import MyProfile from "../component/MyProfile";
import MySidebar from "../component/MySidebar";


export default function EduExp() {
  return (
    <div className="flex flex-row w-full min-h-screen px-8 py-16 text-white gap-16">
      <div className="w-full max-w-sm px-8"><MyProfile /></div>

      <main className="flex-1 py-10 px-8">
        <h1 className="text-5xl font-bold">Education & <span className="text-orange-600">Experience</span></h1>
        <div className="flex flex-col gap-6 mt-6">
          <div >
            <p className="text-orange-600 text-[19px] ">2022-Present</p>
            <p className="text-white font-bold text-[16px]">UI/UX Designer</p>
            <p className="text-[#7D7373]  text-[18px]">Freelance</p>
             <p className="text-white text-[19px] ">Fullstack Wed Developer</p>

            <p className="text-[#7D7373]  text-[18px]">Freelance</p>
          </div>
     
          <div >
            <p className=" text-[#7D7373]  font-bold text-[19px]">2022-2025</p>
            <p className="text-white font-bold text-[19px]">Bachelor Degree in Technology Digital and Innovation</p>
            <p className="text-[#7D7373]  text-[18px]">Southeast Asia University</p>
          </div>
          <div >
            <p className="text-[#7D7373]  font-bold text-[19px]">2016-2021</p>
            <p className="text-white font-bold text-[19px]">High School</p>
            <p className="text-[#7D7373]  text-[18px]">Taweethapiseck School</p>
          </div>
        </div>
      </main>

      <div className="pr-8"><MySidebar /></div>
    </div>
  );
}
