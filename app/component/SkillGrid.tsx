import Image from "next/image";
import reactImg from "../images/react.png";
import figmaImg from "../images/figma.png";
import cssImg from "../images/css.png";
import nextImg from "../images/nextjs.png";
import jsImg from "../images/java.png";
import gitImg from "../images/github.png";

const skills = [
  { icon: reactImg, name: "React", percent: 60 },
  { icon: figmaImg, name: "Figma", percent: 85 },
  { icon: cssImg, name: "HTML/CSS", percent: 80 },
  { icon: nextImg, name: "Next.js", percent: 80 },
  { icon: jsImg, name: "JavaScript", percent: 60 },
  { icon: gitImg, name: "GitHub", percent: 90 },
];

export default function SkillGrid() {
  return (
   
    <div className="grid grid-cols-4 gap-x-2 gap-y-4 mt-8"> 
      {skills.map((skill, i) => (
      
        <div 
          key={i} 
          className="flex flex-col items-center" 
        >
       
            <div
                className="
                    flex flex-col items-center justify-center 
                    w-32 h-48   
                    mb-3         
                    rounded-full 
                    border border-white/20 hover:border-orange-600 transition
                "
            >
            
                <Image src={skill.icon} alt={skill.name} width={80} height={80}/> 
                <p className="text-orange-600 mt-1 font-bold">{skill.percent}%</p>
            </div>

         
            <p className="text-white text-base mt-1">{skill.name}</p> 
        </div>
      ))}
    </div>
  );
}