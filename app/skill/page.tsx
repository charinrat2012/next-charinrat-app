import MyProfile from "../component/MyProfile";
import MySidebar from "../component/MySidebar";
import SkillGrid from "../component/SkillGrid";



export default function Skill() {
  return (
    <div className="flex flex-row w-full min-h-screen px-8 py-16 text-white gap-16">
      <div className="w-full max-w-sm px-8"><MyProfile /></div>

      <main className="flex-1 py-10 px-8">
        <h1 className="text-3xl font-bold">My <span className="text-orange-600">Skills</span></h1>
        <SkillGrid />
      </main>

      <div className="pr-8"><MySidebar /></div>
    </div>
  );
}
