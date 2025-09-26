import ProfileCard from "./component/MyProfile";
import Sidebar from "./component/MySidebar";



export default function Page() {
  return (
    <div className="flex flex-row items-start w-full min-h-screen  text-white px-8 py-16 gap-16">
      <div className="w-full max-w-sm  px-8">
        <ProfileCard />
      </div>
      <main className="flex-1 py-10 px-8 ">
        <span className="text-[40px] ">Lets Work</span>
        <span className="text-[#FF5C00] text-[40px] "> Together !</span>
        <br />
        <span className="text-[48px] font-bold ">Hi Form</span>
        <span className=" text-[#FF5C00] text-[48px] font-bold ml-2">
          Charinrat
        </span>
        <span className="text-[48px] font-bold"> ,</span>
        <br />
        <p className="text-[48px] font-bold tracking-wider">
          Interactive Designer & Fullstack Web Developer
        </p>
        <br />
        <p className=" text-[#7D7373] text-[24px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime
          tempora at neque a adipisci nulla voluptatem? Mollitia, officiis,
          architecto earum voluptates obcaecati corrupti voluptatem .
        </p>
        <div className="flex flex-row mt-8 gap-10  ">
          <div className="flex flex-col">
            <p className="text-[#FF5C00] text-[64px] font-extralight">3+</p>
            <p className="text-[#7D7373] ">
              Years of<br></br> Experience
            </p>
          </div>
          <div className="flex flex-col">
            <p className="text-[#FF5C00] text-[64px] font-extralight">10+</p>
            <p className="text-[#7D7373] w-50">
              Projects <br></br> Completed
            </p>
          </div>
        </div>
      </main>

      <div className="pr-8">
        <Sidebar />
      </div>
    </div>
  );
}
