import MyProfile from "../component/MyProfile";
import MySidebar from "../component/MySidebar";


export default function AboutMe() {
  return (
    <div className="flex flex-row items-start w-full min-h-screen px-8 py-16 text-white gap-16">
      <div className="w-full max-w-sm px-8"><MyProfile /></div>

      <main className="flex-1 py-10 px-8">
        <h1 className="text-4xl ">About <span className="text-orange-600">Me</span></h1>
        <p className="mt-6 text-3xl font-bold tracking-wider  text-[55px]">
          I find fulfillment in blending visual design with the power of coding
          to create meaningful experiences.
        </p>
        <p className="mt-4 text-xl text-[#7D7373] text-[18px]">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime
          tempora at neque a adipisci nulla voluptatem? Mollitia, officiis,
          architecto earum voluptates obcaecati corrupti voluptatem . Lorem
          ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime
          tempora at neque a adipisci nulla voluptatem? Mollitia, officiis,
          architecto earum voluptates obcaecati corrupti voluptatem .
        </p>
      </main>

      <div className="pr-8"><MySidebar /></div>
    </div>
  );
}
