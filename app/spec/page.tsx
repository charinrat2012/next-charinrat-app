import MyProfile from "../component/MyProfile";
import MySidebar from "../component/MySidebar";


export default function Spec() {
  const specs = [
    { title: "Front-end Developer", icon: "fas fa-code", desc: 
      "Front-end is where I weave code and creativity to shape captivating and user-centric digital experiences." },
    { title: "UI/UX Designer", icon: "fas fa-globe", desc:
       "UI/UX design is my palette for blending art and user psychology into seamless and delightful interactions." },
    { title: "Graphic Designer", icon: "fas fa-pen-nib", desc: 
      "As a graphic designer, I transform ideas into visually striking and impactful designs." },
  ];

  return (
    <div className="flex flex-row w-full min-h-screen px-8 py-16 text-white gap-16">
      <div className="w-full max-w-sm px-8"><MyProfile /></div>

      <main className="flex-1 py-10 px-8">
        <h1 className="text-4xl font-bold">My <span className="text-orange-600">Specializations</span></h1>
        <div className="flex flex-col gap-6 mt-6">
          {specs.map((s,i)=>(
            <div key={i} className="p-4 border border-orange-600 rounded-lg">
              <div className="flex justify-between mb-2">
                <p className="text-white font-bold">{s.title}</p>
                <i className={`${s.icon} text-orange-600 text-2xl`}></i>
              </div>
              <p className="text-[#7D7373] ">{s.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <div className="pr-8"><MySidebar /></div>
    </div>
  );
}
