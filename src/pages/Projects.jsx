import project1Img from "../assets/project1.png";
import project2Img from "../assets/project2.jpg";
import project3Img from "../assets/project3.png";

function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "Full-stack MERN application with authentication, shopping cart, and payment integration.",
      tech: "MongoDB, Express, React, Node.js",
      image: project1Img,
      github: "",
      live: "",
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio built using the Mern stack.",
      tech: "React, Tailwind CSS, Node.js, MongoDB Atlas",
      image: project2Img,
      github: "https://github.com/",
      live: "#",
    },
    {
      title: "Task Manager App",
      description: "CRUD application with user authentication.",
      tech: "React, Node.js, MongoDB",
      image: project3Img,
      github: "https://github.com/",
      live: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">My Projects</h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform transform hover:scale-105"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            {/* Project Details */}
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-3">{project.title}</h2>
              <p className="text-gray-600 mb-3">{project.description}</p>
              <p className="text-sm text-gray-500 mb-4">Tech: {project.tech}</p>

              <div className="flex space-x-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
                >
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;