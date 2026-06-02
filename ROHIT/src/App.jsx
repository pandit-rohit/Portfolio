
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
  FaCode,
  FaLaptopCode,
  FaDatabase,
} from "react-icons/fa";

export default function App() {
  return (
    <div className="bg-[#0f172a] text-white min-h-screen font-sans">
      
      {/* HERO SECTION */}
      <section className="w-full min-h-screen flex items-center justify-center px-6 py-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT */}
          <div>
            <p className="text-cyan-400 text-lg mb-3 tracking-widest">
              FULL STACK DEVELOPER
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              ROHIT <span className="text-cyan-400">SHARMA</span>
            </h1>

            <p className="mt-6 text-gray-300 text-lg leading-8">
              Passionate MERN Stack & GenAI Developer skilled in building
              scalable and responsive web applications using React.js,
              Node.js, Express.js, MongoDB, REST APIs, and AI integrations.
              Currently learning Generative AI and Gemini API integration
              to develop intelligent real-world solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://github.com/pandit-rohit"
                target="_blank"
                className="bg-cyan-500 hover:bg-cyan-400 px-6 py-3 rounded-xl font-semibold transition duration-300 flex items-center gap-2"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/rohit-sharma-83b32a293/"
                target="_blank"
                className="border border-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-xl font-semibold transition duration-300 flex items-center gap-2"
              >
                <FaLinkedin />
                LinkedIn
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-10 flex gap-6 text-3xl">
              <a
                href="mailto:rs7673046@gmail.com"
                className="hover:text-cyan-400 transition"
              >
                <FaEnvelope />
              </a>

              <a
                href="https://wa.me/917078711753"
                target="_blank"
                className="hover:text-green-400 transition"
              >
                <FaWhatsapp />
              </a>

              <a
                href="https://github.com/pandit-rohit"
                target="_blank"
                className="hover:text-cyan-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/rohit-sharma-83b32a293/"
                target="_blank"
                className="hover:text-blue-400 transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-20 rounded-full"></div>

              <img
                src="https://github.com/pandit-rohit.png"
                alt="Rohit Sharma"
                className="relative z-10 w-[350px] h-[350px] object-cover rounded-full border-4 border-cyan-400 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="px-6 py-20 bg-[#111827]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-[#1e293b] p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
                Personal Information
              </h3>

              <div className="space-y-4 text-gray-300">
                <p>
                  <span className="font-bold text-white">Name:</span> ROHIT SHARMA
                </p>

                <p>
                  <span className="font-bold text-white">Address:</span>{" "}
                  CHURIYALA, MODINAGAR GHAZIABAD UP 201201
                </p>

                <p>
                  <span className="font-bold text-white">Email:</span>{" "}
                  rs7673046@gmail.com
                </p>

                <p>
                  <span className="font-bold text-white">WhatsApp:</span>{" "}
                  +91-7078711753
                </p>

                <p>
                  <span className="font-bold text-white">Education:</span>{" "}
                  B.Tech Information Technology
                </p>

                <p>
                  <span className="font-bold text-white">College:</span>{" "}
                  RD Engineering College
                </p>

                <p>
                  <span className="font-bold text-white">CGPA:</span> 8.22
                </p>
              </div>
            </div>

            <div className="bg-[#1e293b] p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
                Professional Summary
              </h3>

              <p className="text-gray-300 leading-8">
                Passionate Full Stack Developer with expertise in MERN Stack,
                REST APIs, and AI-powered applications. Experienced in
                building scalable and responsive applications using React.js,
                Node.js, Express.js, and MongoDB. Currently exploring
                Generative AI and Gemini API integration to create
                intelligent applications and modern digital solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#1e293b] p-8 rounded-3xl hover:scale-105 transition duration-300">
              <FaCode className="text-5xl text-cyan-400 mb-5" />

              <h3 className="text-2xl font-bold mb-4">Frontend</h3>

              <p className="text-gray-300">
                React.js, Tailwind CSS, HTML, CSS, JavaScript
              </p>
            </div>

            <div className="bg-[#1e293b] p-8 rounded-3xl hover:scale-105 transition duration-300">
              <FaDatabase className="text-5xl text-cyan-400 mb-5" />

              <h3 className="text-2xl font-bold mb-4">Backend</h3>

              <p className="text-gray-300">
                Node.js, Express.js, MongoDB, SQL, REST APIs
              </p>
            </div>

            <div className="bg-[#1e293b] p-8 rounded-3xl hover:scale-105 transition duration-300">
              <FaLaptopCode className="text-5xl text-cyan-400 mb-5" />

              <h3 className="text-2xl font-bold mb-4">Technologies</h3>

              <p className="text-gray-300">
                MERN Stack, Gemini API, Generative AI, GitHub, VS Code
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 py-20 bg-[#111827]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {[
              {
                title: "AI Chatbot Application",
                desc:
                  "Built a full-stack AI chatbot using MERN Stack and Gemini API with real-time intelligent responses and scalable backend.",
              },
              {
                title: "Crop Disease Detection System",
                desc:
                  "Developed AI-powered crop disease detection platform using Machine Learning API and responsive MERN frontend.",
              },
              {
                title: "Task Manager Application",
                desc:
                  "Created task management system with authentication, CRUD operations, REST APIs, and user-friendly UI.",
              },
              {
                title: "Book Store Web Application",
                desc:
                  "Designed a complete bookstore platform with user management, books, orders, and responsive UI.",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="bg-[#1e293b] p-8 rounded-3xl hover:border-cyan-400 border border-transparent transition duration-300"
              >
                <h3 className="text-2xl font-bold mb-4 text-cyan-400">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-7">
                  {project.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Internship <span className="text-cyan-400">Experience</span>
          </h2>

          <div className="bg-[#1e293b] p-10 rounded-3xl">
            <h3 className="text-3xl font-bold text-cyan-400">
              Web Development Intern
            </h3>

            <p className="text-gray-400 mt-2">
              Cognifyz Technologies | June 2025 – July 2025
            </p>

            <ul className="mt-6 space-y-4 text-gray-300 list-disc pl-6 leading-8">
              <li>
                Developed responsive web applications using React.js,
                JavaScript, HTML, and CSS.
              </li>

              <li>
                Built Weather App, Calculator, Login Page, and To-Do List
                applications.
              </li>

              <li>
                Worked with APIs, frontend debugging, and responsive UI
                development.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-8 text-center">
        <h2 className="text-2xl font-bold text-cyan-400">
          ROHIT SHARMA
        </h2>

        <p className="text-gray-400 mt-3">
          Full Stack Developer || GenAI Enthusiast
        </p>

        <div className="flex justify-center gap-6 mt-6 text-2xl">
          <a
            href="mailto:rs7673046@gmail.com"
            className="hover:text-cyan-400"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://github.com/pandit-rohit"
            target="_blank"
            className="hover:text-cyan-400"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/rohit-sharma-83b32a293/"
            target="_blank"
            className="hover:text-blue-400"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://wa.me/917078711753"
            target="_blank"
            className="hover:text-green-400"
          >
            <FaWhatsapp />
          </a>
        </div>

        <p className="text-gray-500 mt-6">
          © 2026 ROHIT SHARMA. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}