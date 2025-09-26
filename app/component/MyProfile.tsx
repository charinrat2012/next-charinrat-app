import Image from "next/image";
import profilePic from "../images/po.jpg";

export default function MyProfile() {
  return (
    <div className="flex flex-col items-center p-6 bg-[#1E1E1E] rounded-3xl w-[350px] border border-white/20">
      <div className="text-3xl mb-4">
        <span className="text-orange-600">C</span>harinrat
      </div>
      <div className="relative w-64 h-64 rounded-2xl overflow-hidden border border-white">
        <Image src={profilePic} alt="Profile" layout="fill" objectFit="cover"/>
      </div>
      <h2 className="text-xl font-bold mt-4">STU ID: 6552410014</h2>
      <p className="text-gray-400">Fullstack Web Developer</p>
      <div className="flex space-x-4 mt-6">
        <i className="fab fa-facebook text-white text-2xl"></i>
        <i className="fab fa-twitter text-white text-2xl"></i>
        <i className="fab fa-instagram text-white text-2xl"></i>
        <i className="fab fa-linkedin text-white text-2xl"></i>
        <i className="fab fa-google text-white text-2xl"></i>
      </div>
      <button className="mt-6 w-64 py-2 rounded-xl bg-orange-600 text-black text-lg hover:scale-105 transition-transform">
        HIRE ME!
      </button>
    </div>
  );
}
