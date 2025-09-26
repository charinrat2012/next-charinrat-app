import MyProfile from "../component/MyProfile";
import MySidebar from "../component/MySidebar";

export default function ContactMe() {
  return (
    <div className="flex flex-row w-full min-h-screen px-8 py-16 text-white gap-16">
      <div className="w-full max-w-sm px-8">
        <MyProfile />
      </div>

      <main className="flex-1 py-10 px-8">
        <h1 className="text-4xl font-bold">
          Contact <span className="text-orange-600">Me</span>
        </h1>
        <p className="mt-2 text-xl text-gray-400">Let’s get in touch!</p>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white mt-8">
          <input
            type="email"
            placeholder="Email"
            className="bg-transparent border-b  focus:border-[#FF5C00] outline-none py-2 placeholder-[#FF5C00] text-[16px]"
          />

          <input
            type="text"
            placeholder="Phone"
            className="bg-transparent border-b  focus:border-[#FF5C00] outline-none py-2 placeholder-[#FF5C00] text-[16px]"
          />

          <input
            type="text"
            placeholder="Name"
            className="bg-transparent border-b  focus:border-[#FF5C00] outline-none py-2 placeholder-[#FF5C00] text-[16px]"
          />

          <input
            type="text"
            placeholder="Address"
            className="bg-transparent border-b  focus:border-[#FF5C00] outline-none py-2 placeholder-[#FF5C00] text-[16px]"
          />

          <textarea
            rows={3}
            placeholder="Content"
            className="bg-transparent border-b focus:border-[#FF5C00] outline-none py-2 placeholder-[#FF5C00] text-[16px] resize-none"
          ></textarea>

          <div className="hidden md:block"></div>

          <div className="flex items-center md:col-span-2">
            <input type="checkbox" className="mr-2 accent-[#FF5C00]" />
            <span className="text-[12px] text-white">
              I would like to receive the newsletter.
            </span>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-[340px] bg-[#FF5C00] text-white font-medium py-3 rounded-md transition-all text-[20px]"
            >
              Submit
            </button>
          </div>
        </form>
      </main>

      <div className="pr-8">
        <MySidebar />
      </div>
    </div>
  );
}
