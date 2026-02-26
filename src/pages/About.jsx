import profile from "../assets/aboutprofile.jpg";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";

function About() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-500 w-10 h-10 mx-auto" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500 w-10 h-10 mx-auto" /> },
    { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400 w-10 h-10 mx-auto" /> },
    { name: "React", icon: <FaReact className="text-blue-400 w-10 h-10 mx-auto" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-600 w-10 h-10 mx-auto" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-500 w-10 h-10 mx-auto" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-6xl mx-auto bg-white p-10 rounded-xl shadow-lg grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side: Profile Image */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Profile"
            className="w-80 h-80 object-cover rounded-full shadow-lg"
          />
        </div>

        {/* Right Side: Bio & Skills */}
        <div>
          <h1 className="text-4xl font-bold mb-6">About Me</h1>

          <p className="text-gray-700 mb-6 leading-relaxed">
            Hi! I am Rajalakshmi, a passionate Full Stack Web Developer specializing in the MERN stack.
            I love building scalable, responsive, and user-friendly web applications. I constantly
            challenge myself to learn new technologies and improve my problem-solving skills.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Skills</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gray-200 p-4 rounded-lg flex flex-col items-center hover:scale-105 transform transition"
              >
                {skill.icon}
                <p className="mt-2 font-medium">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;