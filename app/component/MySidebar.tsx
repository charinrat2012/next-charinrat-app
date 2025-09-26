"use client";
import Link from "next/link";
import { usePathname } from 'next/navigation';

export default function Sidebar() {
     const pathname = usePathname();
     const getIconColor = (path: string) => {
    return pathname === path ? 'text-[#FF5C00]' : 'text-[#7D7373]';
  };
  return (
    <div className="flex flex-col items-center p-4 space-y-8  rounded-full shadow-lg h-[500px] w-[60px] my-8 border border-white">
      <Link href="/">
    <i className={`fas fa-home  text-[32px] ${getIconColor("/")}    cursor-pointer`}></i>
      </Link>

      <Link href="/aboutme">
        <i className={`fas fa-user text-[32px] ${getIconColor("/aboutme")}   cursor-pointer`}></i>
      </Link>

      <Link href="/eduexp">
        <i className={`fas fa-door-open text-[32px] ${getIconColor("/eduexp")}   cursor-pointer`}></i>
      </Link>

      <Link href="/spec">
        <i className={`fa-solid fa-list-ul text-[32px] ${getIconColor("/spec")}   cursor-pointer`}></i>
      </Link>

      <Link href="/project">
        <i className={`fa-solid fa-bag-shopping text-[32px] ${getIconColor("/project")}   cursor-pointer`}></i>
      </Link>

      <Link href="/skill">
        <i className={`fas fa-terminal text-[32px] ${getIconColor("/skill")}   cursor-pointer`}></i>
      </Link>

      <Link href="/contactme">
        <i className={`fa-regular fa-message text-[32px] ${getIconColor("/contactme")}   cursor-pointer`}></i>
      </Link>
    </div>
  );
}
