import profile from "../assets/profile.jpg";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate()
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Side */}
        <div>
          <h1 className="text-5xl font-bold mb-4">
            Hi, I'm Rajalakshmi 👋
          </h1>

          <h2 className="text-2xl text-gray-700 mb-6">
            MERN Stack Developer
          </h2>

          <p className="text-gray-600 mb-8">
            I build modern, responsive and scalable web applications 
            using MongoDB, Express, React and Node.js.
          </p>

          <button onClick={()=> navigate("/projects")} className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
            View My Work
          </button>
  


        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Profile Image"
            className="w-80 h-80 object-cover rounded-full shadow-lg"
          />
        </div>

      </div>

    </div>
  );
}

export default Home;